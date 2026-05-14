import { NextRequest, NextResponse } from "next/server";
import { LLMClient, Config, HeaderUtils } from "coze-coding-dev-sdk";
import { createPost } from "@/lib/blog-db";

// 恋爱沟通技巧主题池
const BLOG_TOPICS = [
  "如何高情商地表达不满",
  "异地恋的保鲜秘诀",
  "约会冷场了怎么办",
  "怎样让吵架变成深度沟通",
  "如何优雅地表达吃醋",
  "恋爱中的边界感有多重要",
  "如何应对伴侣的冷暴力",
  "什么时候该主动低头",
  "怎么处理前任话题",
  "恋爱中的仪式感到底有多重要",
  "如何在恋爱中保持自我",
  "怎样给对方安全感",
  "热恋期过后的平淡期怎么熬",
  "怎么判断他是不是真的在乎你",
  "恋爱中不该说的十句话",
];

function getRandomTopic(): string {
  return BLOG_TOPICS[Math.floor(Math.random() * BLOG_TOPICS.length)];
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}));
    const topic = body.topic || getRandomTopic();

    // 调用LLM生成文章
    const config = new Config();
    const client = new LLMClient(config, HeaderUtils.extractForwardHeaders(request.headers));

    const prompt = `你是一个恋爱情感博主，风格轻松幽默，像闺蜜聊天一样，会用emoji。

请写一篇关于「${topic}」的短文，要求：
1. 标题要吸引人，有悬念或反差感
2. 开头要抓人，像一个在跟你聊天的闺蜜
3. 正文300-500字
4. 适当使用emoji增强趣味
5. 要有具体的例子和可操作的建议
6. 结尾要有金句总结

请严格按照以下JSON格式返回，不要添加任何其他文字：
{
  "title": "文章标题",
  "summary": "一句话摘要，30字以内",
  "content": "文章正文，段落之间用\\n\\n分隔"
}`;

    const messages: Array<{ role: "system" | "user" | "assistant"; content: string }> = [
      { role: "user", content: prompt },
    ];

    // 使用流式输出收集完整响应
    const stream = client.stream(messages, {
      model: "doubao-seed-2-0-lite-260215",
      temperature: 0.9,
    });

    let fullResponse = "";
    for await (const chunk of stream) {
      if (chunk.content) {
        fullResponse += chunk.content.toString();
      }
    }

    // 解析LLM返回的JSON
    let articleData: { title: string; summary: string; content: string };
    try {
      // 尝试提取JSON部分（LLM可能返回带markdown代码块的JSON）
      const jsonMatch = fullResponse.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error("无法解析LLM返回的JSON");
      }
      articleData = JSON.parse(jsonMatch[0]);
    } catch {
      // JSON解析失败，用原始内容构建
      articleData = {
        title: topic,
        summary: topic,
        content: fullResponse,
      };
    }

    // 保存到数据库
    const savedPost = await createPost({
      title: articleData.title,
      summary: articleData.summary,
      content: articleData.content,
    });

    if (!savedPost) {
      return NextResponse.json(
        { error: "文章保存失败" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      post: savedPost,
    });
  } catch (error) {
    console.error("生成文章失败:", error);
    return NextResponse.json(
      { error: "生成文章失败，请稍后重试" },
      { status: 500 }
    );
  }
}
