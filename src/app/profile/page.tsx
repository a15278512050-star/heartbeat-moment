"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, Trophy, Heart, Clock, TrendingUp } from "lucide-react";

interface User {
  id: number;
  username: string;
  createdAt: string;
}

interface GameRecordItem {
  id: number;
  scenario: string;
  finalScore: number;
  result: string;
  playedAt: string;
}

interface GameStats {
  totalGames: number;
  wins: number;
  losses: number;
  avgScore: number;
  bestScore: number;
}

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [records, setRecords] = useState<GameRecordItem[]>([]);
  const [stats, setStats] = useState<GameStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      router.push("/login");
      return;
    }
    try {
      const parsed = JSON.parse(storedUser);
      setUser(parsed);
      fetchGameRecords(parsed.id);
    } catch {
      router.push("/login");
    }
  }, [router]);

  const fetchGameRecords = async (userId: number) => {
    try {
      const res = await fetch(`/api/game-records/user?userId=${userId}`);
      const data = await res.json();
      if (data.success) {
        setRecords(data.records);
        setStats(data.stats);
      }
    } catch (error) {
      console.error("获取游戏记录失败:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("zh-CN", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getResultBadge = (result: string) => {
    if (result === "通关") {
      return (
        <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
          通关
        </Badge>
      );
    }
    return (
      <Badge className="bg-red-100 text-red-700 hover:bg-red-100">失败</Badge>
    );
  };

  const getScoreColor = (score: number) => {
    if (score >= 100) return "text-pink-600";
    if (score >= 50) return "text-purple-600";
    if (score >= 20) return "text-blue-600";
    return "text-gray-600";
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 to-purple-50">
        <div className="text-gray-500">加载中...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50">
      {/* 顶部导航 */}
      <header className="bg-white/80 backdrop-blur-sm border-b sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.push("/")}
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-lg font-bold text-gray-900">个人中心</h1>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-6 space-y-6">
        {/* 用户信息卡片 */}
        <Card className="p-6 border-0 shadow-lg">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-pink-400 to-purple-500 flex items-center justify-center text-white text-2xl font-bold">
              {user?.username?.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold text-gray-900">
                {user?.username}
              </h2>
              <p className="text-sm text-gray-500">
                加入于{" "}
                {user?.createdAt
                  ? new Date(user.createdAt).toLocaleDateString("zh-CN")
                  : "未知"}
              </p>
            </div>
          </div>
        </Card>

        {/* 统计卡片 */}
        {stats && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <Card className="p-4 border-0 shadow-md text-center">
              <Trophy className="h-5 w-5 mx-auto mb-1 text-amber-500" />
              <div className="text-2xl font-bold text-gray-900">
                {stats.totalGames}
              </div>
              <div className="text-xs text-gray-500">总场次</div>
            </Card>
            <Card className="p-4 border-0 shadow-md text-center">
              <Heart className="h-5 w-5 mx-auto mb-1 text-green-500" />
              <div className="text-2xl font-bold text-green-600">
                {stats.wins}
              </div>
              <div className="text-xs text-gray-500">通关</div>
            </Card>
            <Card className="p-4 border-0 shadow-md text-center">
              <TrendingUp className="h-5 w-5 mx-auto mb-1 text-purple-500" />
              <div className="text-2xl font-bold text-purple-600">
                {stats.bestScore}
              </div>
              <div className="text-xs text-gray-500">最高好感度</div>
            </Card>
            <Card className="p-4 border-0 shadow-md text-center">
              <Clock className="h-5 w-5 mx-auto mb-1 text-blue-500" />
              <div className="text-2xl font-bold text-blue-600">
                {stats.avgScore}
              </div>
              <div className="text-xs text-gray-500">平均好感度</div>
            </Card>
          </div>
        )}

        {/* 游戏记录列表 */}
        <Card className="border-0 shadow-lg">
          <div className="p-4 border-b">
            <h3 className="font-bold text-gray-900">游戏记录</h3>
          </div>
          {records.length === 0 ? (
            <div className="p-8 text-center text-gray-400">
              <Trophy className="h-12 w-12 mx-auto mb-3 opacity-30" />
              <p>还没有游戏记录</p>
              <p className="text-sm mt-1">去和林逸辰开始一段邂逅吧</p>
              <Button
                className="mt-4 bg-gradient-to-r from-pink-500 to-purple-500 text-white"
                onClick={() => router.push("/chat?mode=story")}
              >
                开始游戏
              </Button>
            </div>
          ) : (
            <div className="divide-y">
              {records.map((record) => (
                <div
                  key={record.id}
                  className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">
                        {record.scenario}
                      </span>
                      {getResultBadge(record.result)}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      {formatDate(record.playedAt)}
                    </div>
                  </div>
                  <div className="text-right">
                    <div
                      className={`text-lg font-bold ${getScoreColor(record.finalScore)}`}
                    >
                      {record.finalScore}
                    </div>
                    <div className="text-xs text-gray-400">好感度</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </main>
    </div>
  );
}
