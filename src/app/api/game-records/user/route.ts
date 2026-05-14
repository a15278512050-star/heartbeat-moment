import { NextRequest, NextResponse } from "next/server";
import { getGameRecordsByUserId, getUserGameStats } from "@/lib/game-record-db";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId");

    if (!userId) {
      return NextResponse.json(
        { error: "缺少 userId 参数" },
        { status: 400 }
      );
    }

    const [records, stats] = await Promise.all([
      getGameRecordsByUserId(Number(userId)),
      getUserGameStats(Number(userId)),
    ]);

    return NextResponse.json({
      success: true,
      records: records.map((r) => ({
        id: r.id,
        scenario: r.scenario,
        finalScore: r.final_score,
        result: r.result,
        playedAt: r.played_at,
      })),
      stats,
    });
  } catch (error) {
    console.error("获取游戏记录错误:", error);
    return NextResponse.json(
      { error: "服务器错误，请稍后重试" },
      { status: 500 }
    );
  }
}
