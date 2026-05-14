"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { LIN_YICHEN } from "@/lib/character";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Heart, BookOpen, MessageCircle, Star, Sparkles } from "lucide-react";

interface User {
  id: number;
  username: string;
  createdAt: string;
}

// 关系等级
const RELATIONSHIP_LEVELS = [
  { level: 1, name: "陌生人", minIntimacy: 0, color: "bg-gray-100 text-gray-600" },
  { level: 2, name: "初识", minIntimacy: 20, color: "bg-blue-100 text-blue-600" },
  { level: 3, name: "好感", minIntimacy: 50, color: "bg-green-100 text-green-600" },
  { level: 4, name: "心动", minIntimacy: 100, color: "bg-pink-100 text-pink-600" },
  { level: 5, name: "暧昧", minIntimacy: 200, color: "bg-purple-100 text-purple-600" },
  { level: 6, name: "恋人", minIntimacy: 500, color: "bg-red-100 text-red-600" }
];

export default function HomePage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [intimacy, setIntimacy] = useState(0);
  const [currentChapter, setCurrentChapter] = useState(1);
  const [showDemoMode, setShowDemoMode] = useState(false);

  useEffect(() => {
    // 检查登录状态
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
        // 加载亲密度
        const storedIntimacy = localStorage.getItem("intimacy");
        if (storedIntimacy) {
          setIntimacy(parseInt(storedIntimacy));
        }
        // 加载章节进度
        const storedChapter = localStorage.getItem("currentChapter");
        if (storedChapter) {
          setCurrentChapter(parseInt(storedChapter));
        }
      } catch {
        console.error("解析用户数据失败");
      }
    } else {
      // 如果没有用户，显示演示模式
      setShowDemoMode(true);
    }
    setIsLoading(false);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("intimacy");
    localStorage.removeItem("favorites");
    localStorage.removeItem("currentChapter");
    setUser(null);
    setShowDemoMode(true);
  };

  // 演示模式登录（使用测试账号）
  const handleDemoLogin = () => {
    const demoUser: User = {
      id: 1,
      username: "demo",
      createdAt: new Date().toISOString(),
    };
    localStorage.setItem("user", JSON.stringify(demoUser));
    localStorage.setItem("intimacy", "25");
    localStorage.setItem("currentChapter", "1");
    setUser(demoUser);
    setIntimacy(25);
    setCurrentChapter(1);
    setShowDemoMode(false);
  };

  // 获取当前关系等级
  const getCurrentLevel = () => {
    const levels = [...RELATIONSHIP_LEVELS].reverse();
    for (const level of levels) {
      if (intimacy >= level.minIntimacy) {
        return level;
      }
    }
    return RELATIONSHIP_LEVELS[0];
  };

  // 获取下一等级
  const getNextLevel = () => {
    const current = getCurrentLevel();
    const currentIndex = RELATIONSHIP_LEVELS.findIndex(l => l.level === current.level);
    if (currentIndex < RELATIONSHIP_LEVELS.length - 1) {
      return RELATIONSHIP_LEVELS[currentIndex + 1];
    }
    return null;
  };

  const currentLevel = getCurrentLevel();
  const nextLevel = getNextLevel();
  const progressToNext = nextLevel 
    ? ((intimacy - currentLevel.minIntimacy) / (nextLevel.minIntimacy - currentLevel.minIntimacy)) * 100 
    : 100;

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 to-purple-50">
        <div className="text-gray-500">加载中...</div>
      </div>
    );
  }

  // 演示模式界面
  if (showDemoMode) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 to-purple-50 p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="space-y-1 text-center">
            <div className="mx-auto mb-2 text-4xl">💕</div>
            <CardTitle className="text-2xl font-bold text-purple-600">
              心动时刻
            </CardTitle>
            <CardDescription>
              你的专属虚拟男友 - 林逸辰
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-2">
                👤 测试账号：test
              </p>
              <p className="text-sm text-gray-600">
                🔑 密码：123456
              </p>
            </div>
            
            <div className="space-y-3">
              <Button 
                onClick={handleDemoLogin}
                className="w-full bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white"
              >
                快速体验（无需登录）
              </Button>
              
              <Link href="/login" className="block">
                <Button variant="outline" className="w-full">
                  登录账号
                </Button>
              </Link>
              
              <Link href="/register" className="block">
                <Button variant="ghost" className="w-full text-pink-500">
                  注册新账号
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50">
      {/* 顶部导航 */}
      <header className="bg-white/80 backdrop-blur-sm border-b sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-purple-600">心动时刻</h1>
            <p className="text-sm text-gray-500">你的专属虚拟男友</p>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={() => router.push("/profile")}>
              {user.username}
            </Button>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              退出
            </Button>
          </div>
        </div>
      </header>

      {/* 主内容 */}
      <main className="max-w-4xl mx-auto px-4 py-8 space-y-6">
        {/* 角色卡片 */}
        <Card className="overflow-hidden border-0 shadow-xl">
          {/* 角色头部区域 */}
          <div className="bg-gradient-to-r from-pink-400 to-purple-500 p-6">
            <div className="flex items-center gap-6">
              {/* 角色头像 */}
              <div className="relative">
                <Avatar className="w-24 h-24 border-4 border-white shadow-lg">
                  <AvatarImage src={LIN_YICHEN.avatar} alt={LIN_YICHEN.name} />
                  <AvatarFallback className="bg-white text-2xl font-bold text-pink-500">
                    {LIN_YICHEN.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                {/* 在线状态 */}
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-400 rounded-full border-4 border-white"></div>
              </div>
              
              {/* 角色信息 */}
              <div className="flex-1 text-white">
                <h2 className="text-2xl font-bold mb-1">{LIN_YICHEN.name}</h2>
                <p className="text-white/80 text-sm mb-2">{LIN_YICHEN.occupation} · {LIN_YICHEN.age}岁</p>
                <div className="flex gap-2 flex-wrap">
                  <span className="px-2 py-1 bg-white/20 rounded-full text-xs">
                    {LIN_YICHEN.personality}
                  </span>
                  <Badge className="bg-white/20 text-white border-0 text-xs">
                    <Heart className="w-3 h-3 mr-1" />
                    {currentLevel.name}
                  </Badge>
                </div>
              </div>
            </div>
          </div>

          {/* 角色详情 */}
          <CardContent className="p-6 space-y-6">
            {/* 关系进度 */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">关系进度</span>
                <span className="text-pink-500 font-medium">
                  {intimacy} / {nextLevel ? nextLevel.minIntimacy : intimacy}
                </span>
              </div>
              <Progress value={progressToNext} className="h-2" />
              {nextLevel && (
                <p className="text-xs text-gray-400">
                  再获得 {nextLevel.minIntimacy - intimacy} 亲密度即可升级为 {nextLevel.name}
                </p>
              )}
            </div>

            {/* 章节进度 */}
            <div className="flex gap-2">
              {[1, 2, 3].map((chapter) => (
                <div 
                  key={chapter}
                  className={`flex-1 p-3 rounded-lg text-center transition ${
                    currentChapter >= chapter 
                      ? "bg-pink-100 text-pink-600" 
                      : "bg-gray-50 text-gray-400"
                  }`}
                >
                  <BookOpen className="w-5 h-5 mx-auto mb-1" />
                  <p className="text-sm font-medium">第{chapter}章</p>
                  <p className="text-xs">
                    {chapter === 1 ? "书店偶遇" : chapter === 2 ? "再次相遇" : "心动瞬间"}
                  </p>
                </div>
              ))}
            </div>

            {/* 角色描述 */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">关于他</h3>
              <p className="text-gray-600 leading-relaxed">
                {LIN_YICHEN.backstory}
              </p>
            </div>

            {/* 外貌特征 */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">外貌特征</h3>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="bg-pink-50 rounded-lg p-3">
                  <span className="text-gray-500">面容：</span>
                  <span className="text-gray-700">{LIN_YICHEN.appearance.face}</span>
                </div>
                <div className="bg-purple-50 rounded-lg p-3">
                  <span className="text-gray-500">发型：</span>
                  <span className="text-gray-700">{LIN_YICHEN.appearance.hair}</span>
                </div>
                <div className="bg-indigo-50 rounded-lg p-3">
                  <span className="text-gray-500">身形：</span>
                  <span className="text-gray-700">{LIN_YICHEN.appearance.body}</span>
                </div>
                <div className="bg-blue-50 rounded-lg p-3">
                  <span className="text-gray-500">风格：</span>
                  <span className="text-gray-700">{LIN_YICHEN.appearance.style}</span>
                </div>
              </div>
            </div>

            {/* 说话风格 */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">说话风格</h3>
              <p className="text-gray-600 bg-gray-50 rounded-lg p-3 text-sm">
                &quot;{LIN_YICHEN.speakingStyle}&quot;
              </p>
            </div>

            {/* 功能入口 */}
            <div className="grid grid-cols-2 gap-3">
              <Link href="/chat" className="block">
                <Button className="w-full bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white h-12 text-lg font-medium">
                  <BookOpen className="w-5 h-5 mr-2" />
                  主线剧情
                </Button>
              </Link>
              <Link href="/chat?mode=free" className="block">
                <Button variant="outline" className="w-full h-12">
                  <MessageCircle className="w-5 h-5 mr-2" />
                  自由聊天
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* 功能卡片 */}
        <div className="grid grid-cols-2 gap-4">
          <Link href="/blog" className="block">
            <Card className="text-center p-4 hover:shadow-lg transition cursor-pointer h-full">
              <BookOpen className="w-8 h-8 mx-auto mb-2 text-rose-500" />
              <h3 className="font-semibold text-sm">恋爱攻略</h3>
              <p className="text-xs text-gray-500">实用沟通技巧</p>
            </Card>
          </Link>
          <Card className="text-center p-4 hover:shadow-lg transition cursor-pointer">
            <Star className="w-8 h-8 mx-auto mb-2 text-yellow-500" />
            <h3 className="font-semibold text-sm">收藏对话</h3>
            <p className="text-xs text-gray-500">珍藏甜蜜时刻</p>
          </Card>
          <Card className="text-center p-4 hover:shadow-lg transition cursor-pointer">
            <Sparkles className="w-8 h-8 mx-auto mb-2 text-pink-500" />
            <h3 className="font-semibold text-sm">照片墙</h3>
            <p className="text-xs text-gray-500">他的日常照片</p>
          </Card>
          <Card className="text-center p-4 hover:shadow-lg transition cursor-pointer">
            <Heart className="w-8 h-8 mx-auto mb-2 text-red-500" />
            <h3 className="font-semibold text-sm">关系成就</h3>
            <p className="text-xs text-gray-500">解锁甜蜜成就</p>
          </Card>
        </div>

        {/* 底部提示 */}
        <div className="text-center">
          <p className="text-sm text-gray-500">
            💡 完成主线剧情可以提升关系等级，解锁更多互动
          </p>
        </div>
      </main>
    </div>
  );
}
