import { NextRequest, NextResponse } from "next/server";
import { LLMClient, Config, HeaderUtils } from "coze-coding-dev-sdk";
import { LIN_YICHEN } from "@/lib/character";

// 对话历史记录（内存存储，生产环境应使用数据库）
const conversationHistories: Map<string, Array<{ role: "user" | "assistant" | "system"; content: string }>> = new Map();

export async function POST(request: NextRequest) {
  try {
    const { userId, characterId, userMessage, conversationHistory: clientHistory } = await request.json();

    // 验证角色
    if (characterId !== LIN_YICHEN.id) {
      return NextResponse.json({ error: "角色不存在" }, { status: 404 });
    }

    // 构建消息历史
    let history = conversationHistories.get(userId) || [];
    
    // 如果有客户端传来的历史记录（用于同步）
    if (clientHistory && Array.isArray(clientHistory)) {
      // 保留最近10条记录，并确保类型正确
      history = clientHistory.slice(-10).map(m => ({
        role: m.role as "user" | "assistant" | "system",
        content: m.content
      }));
    }

    // 添加用户消息到历史
    history.push({ role: "user", content: userMessage });

    // 构建消息列表
    const messages: Array<{ role: "system" | "user" | "assistant"; content: string }> = [
      { role: "system", content: LIN_YICHEN.systemPrompt },
      ...history
    ];

    // 调用LLM
    const config = new Config();
    const client = new LLMClient(config, HeaderUtils.extractForwardHeaders(request.headers));
    
    // 使用流式输出
    const stream = client.stream(messages, {
      model: "doubao-seed-2-0-pro-260215",
      temperature: 0.8
    });

    // 收集完整响应
    let fullResponse = "";
    for await (const chunk of stream) {
      if (chunk.content) {
        fullResponse += chunk.content.toString();
      }
    }

    // 将AI回复添加到历史
    history.push({ role: "assistant", content: fullResponse });
    
    // 保存更新后的历史（保留最近20条）
    conversationHistories.set(userId, history.slice(-20));

    return NextResponse.json({
      success: true,
      message: fullResponse,
      history: history.slice(-10)
    });

  } catch (error) {
    console.error("Chat API Error:", error);
    return NextResponse.json(
      { error: "服务器错误，请稍后重试" },
      { status: 500 }
    );
  }
}

// 获取对话历史
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get("userId");

  if (!userId) {
    return NextResponse.json({ error: "缺少userId" }, { status: 400 });
  }

  const history = conversationHistories.get(userId) || [];
  
  return NextResponse.json({
    success: true,
    history: history.slice(-20)
  });
}
