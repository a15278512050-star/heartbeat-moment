import { getSupabaseClient } from "@/storage/database/supabase-client";

// 游戏记录类型
export interface GameRecord {
  id: number;
  user_id: number;
  scenario: string;
  final_score: number;
  result: string;
  played_at: string;
}

// 获取Supabase客户端
function getClient() {
  return getSupabaseClient();
}

// 保存游戏记录
export async function createGameRecord(record: {
  user_id: number;
  scenario: string;
  final_score: number;
  result: string;
}): Promise<GameRecord | null> {
  const client = getClient();
  const { data, error } = await client
    .from("game_records")
    .insert(record)
    .select()
    .single();

  if (error) {
    console.error("保存游戏记录失败:", error.message);
    return null;
  }

  return data as GameRecord;
}

// 获取用户的游戏记录
export async function getGameRecordsByUserId(userId: number): Promise<GameRecord[]> {
  const client = getClient();
  const { data, error } = await client
    .from("game_records")
    .select("*")
    .eq("user_id", userId)
    .order("played_at", { ascending: false });

  if (error) {
    console.error("获取游戏记录失败:", error.message);
    return [];
  }

  return (data as GameRecord[]) || [];
}

// 获取用户游戏记录统计
export async function getUserGameStats(userId: number): Promise<{
  totalGames: number;
  wins: number;
  losses: number;
  avgScore: number;
  bestScore: number;
}> {
  const records = await getGameRecordsByUserId(userId);

  if (records.length === 0) {
    return { totalGames: 0, wins: 0, losses: 0, avgScore: 0, bestScore: 0 };
  }

  const wins = records.filter((r) => r.result === "通关").length;
  const losses = records.filter((r) => r.result === "失败").length;
  const totalScore = records.reduce((sum, r) => sum + r.final_score, 0);
  const bestScore = Math.max(...records.map((r) => r.final_score));

  return {
    totalGames: records.length,
    wins,
    losses,
    avgScore: Math.round(totalScore / records.length),
    bestScore,
  };
}
