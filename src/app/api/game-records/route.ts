import { NextRequest, NextResponse } from "next/server";
import { createGameRecord } from "@/lib/game-record-db";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, scenario, finalScore, result } = body;

    if (!userId || !scenario || finalScore === undefined || !result) {
      return NextResponse.json(
        { error: "缺少必要参数" },
        { status: 400 }
      );
    }

    if (!["通关", "失败"].includes(result)) {
      return NextResponse.json(
        { error: "result 只能是 通关 或 失败" },
        { status: 400 }
      );
    }

    const record = await createGameRecord({
      user_id: Number(userId),
      scenario,
      final_score: Number(finalScore),
      result,
    });

    if (!record) {
      return NextResponse.json(
        { error: "保存游戏记录失败，请稍后重试" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      record: {
        id: record.id,
        scenario: record.scenario,
        finalScore: record.final_score,
        result: record.result,
        playedAt: record.played_at,
      },
    });
  } catch (error) {
    console.error("保存游戏记录错误:", error);
    return NextResponse.json(
      { error: "服务器错误，请稍后重试" },
      { status: 500 }
    );
  }
}
