"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { LIN_YICHEN } from "@/lib/character";
import { getScene, type StoryScene, type StoryChoice } from "@/lib/story";
import { memoryStore } from "@/lib/memory";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Progress } from "@/components/ui/progress";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart, Image, Mic, Bookmark, BookmarkCheck, Send, ChevronLeft, Settings } from "lucide-react";
import { toast } from "sonner";

interface Message {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: Date;
  isPhoto?: boolean;
  photoUrl?: string;
  isVoice?: boolean;
  voiceUrl?: string;
  isFavorite?: boolean;
}

interface User {
  id: number;
  username: string;
  createdAt: string;
}

// 关系等级
const RELATIONSHIP_LEVELS = [
  { level: 1, name: "陌生人", minIntimacy: 0 },
  { level: 2, name: "初识", minIntimacy: 20 },
  { level: 3, name: "好感", minIntimacy: 50 },
  { level: 4, name: "心动", minIntimacy: 100 },
  { level: 5, name: "暧昧", minIntimacy: 200 },
  { level: 6, name: "恋人", minIntimacy: 500 }
];

export default function ChatPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const mode = searchParams.get("mode") || "story";

  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showQuickReplies, setShowQuickReplies] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  
  // 剧情状态
  const [currentScene, setCurrentScene] = useState<StoryScene | null>(null);
  const [showChoices, setShowChoices] = useState(true);
  const [intimacy, setIntimacy] = useState(0);
  const [currentChapter, setCurrentChapter] = useState(1);
  
  // 收藏状态
  const [favorites, setFavorites] = useState<Message[]>([]);
  
  // 用户记忆
  const [userName, setUserName] = useState<string | null>(null);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // 滚动到底部
  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  // 获取当前关系等级
  const getCurrentLevel = useCallback(() => {
    const levels = [...RELATIONSHIP_LEVELS].reverse();
    for (const level of levels) {
      if (intimacy >= level.minIntimacy) {
        return level;
      }
    }
    return RELATIONSHIP_LEVELS[0];
  }, [intimacy]);

  // 检查登录状态
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      router.push("/login");
      return;
    }
    
    try {
      setUser(JSON.parse(storedUser));
      // 加载记忆
      const memory = memoryStore.getUserMemory(JSON.parse(storedUser).id);
      if (memory?.userName) {
        setUserName(memory.userName);
      }
      // 加载亲密度
      const storedIntimacy = localStorage.getItem("intimacy");
      if (storedIntimacy) {
        setIntimacy(parseInt(storedIntimacy));
      }
      // 加载收藏
      const storedFavorites = localStorage.getItem("favorites");
      if (storedFavorites) {
        setFavorites(JSON.parse(storedFavorites));
      }
    } catch {
      router.push("/login");
      return;
    }
    setIsLoading(false);

    // 初始化剧情
    if (mode === "story" && !currentScene) {
      const firstScene = getScene("ch1-scene-1");
      if (firstScene) {
        setCurrentScene(firstScene);
        setCurrentChapter(1);
        addSystemMessage(firstScene.content);
      }
    }
  }, [router, mode, currentScene]);

  // 保存亲密度
  useEffect(() => {
    localStorage.setItem("intimacy", intimacy.toString());
  }, [intimacy]);

  // 保存游戏记录
  const saveGameRecord = async (scenarioName: string, score: number) => {
    const isWin = score >= 50;
    const result = isWin ? "通关" : "失败";

    if (user) {
      try {
        const res = await fetch("/api/game-records", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId: user.id,
            scenario: scenarioName,
            finalScore: score,
            result,
          }),
        });
        const data = await res.json();
        if (data.success) {
          toast.success("您的游戏记录已经保存", {
            description: `${scenarioName} | 好感度: ${score} | ${result}`,
          });
        } else {
          toast.error("保存游戏记录失败");
        }
      } catch {
        toast.error("保存游戏记录失败");
      }
    } else {
      toast("登录后可保存你的游戏记录", {
        description: "注册登录即可保存游戏进度",
        action: {
          label: "去登录",
          onClick: () => router.push("/login"),
        },
      });
    }
  };

  // 添加系统消息
  const addSystemMessage = (content: string, options?: Partial<Message>) => {
    setMessages(prev => [...prev, {
      id: crypto.randomUUID(),
      role: "assistant",
      content,
      timestamp: new Date(),
      ...options
    }]);
  };

  // 发送消息
  const handleSend = async () => {
    if (!inputValue.trim() || isTyping) return;

    const userMessage = inputValue.trim();
    setInputValue("");
    
    // 添加用户消息
    setMessages(prev => [...prev, {
      id: crypto.randomUUID(),
      role: "user",
      content: userMessage,
      timestamp: new Date()
    }]);

    // 尝试提取用户名字
    const extractedName = memoryStore.extractUserName(String(user?.id || "demo"), userMessage);
    if (extractedName) {
      setUserName(extractedName);
    }

    setIsTyping(true);

    try {
      // 获取记忆上下文
      const memoryContext = memoryStore.generateMemoryContext(String(user?.id || "demo"), LIN_YICHEN.id);
      
      // 构建带有记忆的提示
      let enhancedMessage = userMessage;
      if (memoryContext) {
        enhancedMessage = `${userMessage}\n\n[系统提示：${memoryContext}]`;
      }

      // 调用AI对话API
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: String(String(user?.id || "demo")),
          characterId: LIN_YICHEN.id,
          userMessage: enhancedMessage,
          userName: userName
        })
      });

      const data = await response.json();
      
      if (data.success) {
        // 检查是否需要触发特殊动作
        const shouldSendPhoto = Math.random() < 0.15; // 15%概率发照片
        const shouldSendVoice = Math.random() < 0.1; // 10%概率发语音
        
        setMessages(prev => [...prev, {
          id: crypto.randomUUID(),
          role: "assistant",
          content: data.message,
          timestamp: new Date(),
          isPhoto: shouldSendPhoto,
          photoUrl: shouldSendPhoto ? LIN_YICHEN.avatar : undefined,
          isVoice: shouldSendVoice
        }]);

        // 更新对话记忆
        memoryStore.updateConversationMemory(
          String(user?.id || "demo"),
          LIN_YICHEN.id,
          [...messages.map(m => ({ role: m.role, content: m.content })), { role: "user", content: userMessage }, { role: "assistant", content: data.message }]
        );
      } else {
        throw new Error(data.error);
      }
    } catch (error) {
      console.error("Chat error:", error);
      // 降级处理
      const fallbackReplies = [
        "嗯，我听着呢~",
        "乖，慢慢说",
        "怎么啦？",
        "你说的我记住了"
      ];
      const randomReply = fallbackReplies[Math.floor(Math.random() * fallbackReplies.length)];
      
      setMessages(prev => [...prev, {
        id: crypto.randomUUID(),
        role: "assistant",
        content: randomReply,
        timestamp: new Date()
      }]);
    } finally {
      setIsTyping(false);
      inputRef.current?.focus();
    }
  };

  // 处理剧情选择
  const handleChoice = (choice: StoryChoice) => {
    // 添加用户选择
    setMessages(prev => [...prev, {
      id: crypto.randomUUID(),
      role: "user",
      content: choice.text,
      timestamp: new Date()
    }]);

    // 更新亲密度
    if (choice.effect?.intimacy) {
      setIntimacy(prev => prev + choice.effect!.intimacy!);
    }

    // 尝试提取用户名字
    memoryStore.extractUserName(String(user?.id || "demo"), choice.text);

    setShowChoices(false);
    setIsTyping(true);

    // 获取下一个场景
    setTimeout(() => {
      const nextScene = getScene(choice.nextSceneId);
      
      if (nextScene) {
        setCurrentScene(nextScene);
        setCurrentChapter(nextScene.chapter);
        
        // 检查是否需要发送照片或语音
        const shouldSendPhoto = nextScene.specialAction === "send_photo" || Math.random() < 0.1;
        const shouldSendVoice = nextScene.specialAction === "send_voice" || Math.random() < 0.05;
        
        setTimeout(() => {
          addSystemMessage(nextScene.content, {
            isPhoto: shouldSendPhoto,
            photoUrl: shouldSendPhoto ? LIN_YICHEN.avatar : undefined,
            isVoice: shouldSendVoice
          });
          
          if (nextScene.isEnd) {
            setShowChoices(false);
            // 章节完成，保存游戏记录
            const chapterNames: Record<number, string> = {
              1: "第一章：书店偶遇",
              2: "第二章：再次相遇",
              3: "第三章：心动瞬间",
            };
            const currentScore = intimacy + (choice.effect?.intimacy || 0);
            saveGameRecord(
              chapterNames[nextScene.chapter] || `第${nextScene.chapter}章`,
              currentScore
            );
          } else {
            setShowChoices(true);
          }
          setIsTyping(false);
        }, 1000);
      } else if (choice.nextSceneId === "ch2-scene-1") {
        // 第二章开始
        addSystemMessage("\n\n【第二章 再次相遇】\n\n几天后...", {
          isPhoto: true,
          photoUrl: LIN_YICHEN.avatar
        });
        setShowChoices(false);
        setIsTyping(false);
      } else if (choice.nextSceneId === "ch3-scene-1") {
        // 第三章开始
        addSystemMessage("\n\n【第三章 心动瞬间】\n\n又过了几天...", {
          isPhoto: true,
          photoUrl: LIN_YICHEN.avatar
        });
        setShowChoices(false);
        setIsTyping(false);
      } else if (choice.nextSceneId === "free-chat" || choice.nextSceneId === "ch1-free-chat") {
        // 进入自由聊天模式
        addSystemMessage("\n\n💭 日常对话模式\n\n你可以随时和我聊天了~", {
          isPhoto: true,
          photoUrl: LIN_YICHEN.avatar
        });
        setShowChoices(false);
        setIsTyping(false);
      } else if (choice.nextSceneId === "ch1-scene-1") {
        // 重新开始
        const firstScene = getScene("ch1-scene-1");
        if (firstScene) {
          setCurrentScene(firstScene);
          setCurrentChapter(1);
          setIntimacy(0);
          addSystemMessage("\n\n【重新开始】\n\n" + firstScene.content);
          setShowChoices(true);
          setIsTyping(false);
        }
      } else {
        setIsTyping(false);
      }
    }, 500);
  };

  // 收藏消息
  const toggleFavorite = (messageId: string) => {
    const message = messages.find(m => m.id === messageId);
    if (!message) return;

    setFavorites(prev => {
      const isFavorite = prev.some(f => f.id === messageId);
      if (isFavorite) {
        const updated = prev.filter(f => f.id !== messageId);
        localStorage.setItem("favorites", JSON.stringify(updated));
        return updated;
      } else {
        const updated = [...prev, { ...message, isFavorite: true }];
        localStorage.setItem("favorites", JSON.stringify(updated));
        return updated;
      }
    });
  };

  // 快速回复选项
  const quickReplies = [
    "早上好~",
    "今天怎么样？",
    "在干嘛呢？",
    "想你了",
    "抱抱~",
    "你怎么都不理我",
    "今天累不累？",
    "记得按时吃饭",
    "晚安~",
    "好梦"
  ];

  const currentLevel = getCurrentLevel();

  if (isLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-gray-500">加载中...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 flex flex-col">
      {/* 顶部导航 */}
      <header className="bg-white/90 backdrop-blur-sm border-b sticky top-0 z-50">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center gap-3">
          <button onClick={() => router.push("/")} className="p-2 hover:bg-gray-100 rounded-full transition">
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          <Avatar className="w-10 h-10">
            <AvatarImage src={LIN_YICHEN.avatar} alt={LIN_YICHEN.name} />
            <AvatarFallback className="bg-pink-100 text-pink-500 font-bold">
              林
            </AvatarFallback>
          </Avatar>
          
          <div className="flex-1">
            <h1 className="font-semibold text-gray-900">{LIN_YICHEN.name}</h1>
            <p className="text-xs text-gray-500">在线 · 心外科医生</p>
          </div>

          <button 
            onClick={() => setShowSettings(!showSettings)}
            className="p-2 hover:bg-gray-100 rounded-full transition"
          >
            <Settings className="w-5 h-5 text-gray-500" />
          </button>
        </div>
        
        {/* 亲密度进度条 */}
        <div className="px-4 pb-2">
          <div className="flex items-center gap-2">
            <Heart className="w-4 h-4 text-pink-500 fill-pink-500" />
            <span className="text-xs text-gray-600">{currentLevel.name}</span>
            <Progress value={(intimacy % 100)} className="flex-1 h-1" />
            <span className="text-xs text-pink-500 font-medium">{intimacy}</span>
          </div>
        </div>

        {/* 设置面板 */}
        {showSettings && (
          <div className="absolute right-0 top-full bg-white shadow-lg border-t p-4 w-64">
            <div className="space-y-3">
              <div className="text-sm">
                <span className="text-gray-500">当前章节：</span>
                <span className="font-medium ml-1">第{currentChapter}章</span>
              </div>
              <div className="text-sm">
                <span className="text-gray-500">关系等级：</span>
                <Badge className="ml-1 bg-pink-100 text-pink-600">{currentLevel.name}</Badge>
              </div>
              <div className="text-sm">
                <span className="text-gray-500">亲密度：</span>
                <span className="font-medium ml-1">{intimacy}</span>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                className="w-full"
                onClick={() => {
                  if (confirm("确定要重新开始吗？所有进度将被清空。")) {
                    setIntimacy(0);
                    setMessages([]);
                    localStorage.removeItem("favorites");
                    setFavorites([]);
                    const firstScene = getScene("ch1-scene-1");
                    if (firstScene) {
                      setCurrentScene(firstScene);
                      setCurrentChapter(1);
                      addSystemMessage(firstScene.content);
                      setShowChoices(true);
                    }
                    setShowSettings(false);
                  }
                }}
              >
                重新开始
              </Button>
            </div>
          </div>
        )}
      </header>

      {/* 章节提示 */}
      {currentChapter > 1 && messages.length < 5 && (
        <div className="bg-pink-50 text-pink-600 text-center py-2 text-sm">
          第{currentChapter}章 · {currentChapter === 2 ? "再次相遇" : currentChapter === 3 ? "心动瞬间" : ""}
        </div>
      )}

      {/* 消息区域 */}
      <ScrollArea className="flex-1">
        <div className="max-w-2xl mx-auto px-4 py-4 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
            >
              {message.role === "assistant" && (
                <Avatar className="w-8 h-8 mr-2 mt-1 flex-shrink-0">
                  <AvatarImage src={LIN_YICHEN.avatar} alt={LIN_YICHEN.name} />
                  <AvatarFallback className="bg-pink-100 text-pink-500 text-xs">
                    林
                  </AvatarFallback>
                </Avatar>
              )}
              
              <div className="max-w-[75%] space-y-1">
                <div
                  className={`rounded-2xl px-4 py-3 ${
                    message.role === "user"
                      ? "bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-br-md"
                      : "bg-white text-gray-800 rounded-bl-md shadow-sm"
                  }`}
                >
                  <p className="whitespace-pre-wrap text-sm leading-relaxed">
                    {message.content}
                  </p>
                </div>
                
                {/* 照片消息 */}
                {message.isPhoto && message.photoUrl && (
                  <div className={`${message.role === "user" ? "ml-auto" : ""}`}>
                    <Card className="w-48 overflow-hidden">
                      <img 
                        src={message.photoUrl} 
                        alt="照片" 
                        className="w-full h-48 object-cover"
                      />
                    </Card>
                  </div>
                )}

                {/* 语音消息 */}
                {message.isVoice && (
                  <div className={`flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-sm ${message.role === "user" ? "ml-auto" : ""}`}>
                    <Mic className="w-4 h-4 text-pink-500" />
                    <div className="w-24 h-1 bg-gray-200 rounded-full overflow-hidden">
                      <div className="w-1/2 h-full bg-pink-400 animate-pulse" />
                    </div>
                    <span className="text-xs text-gray-500">0:05</span>
                  </div>
                )}
                
                {/* 操作按钮 */}
                {message.role === "assistant" && (
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => toggleFavorite(message.id)}
                      className="p-1 hover:bg-gray-100 rounded-full transition"
                    >
                      {favorites.some(f => f.id === message.id) ? (
                        <BookmarkCheck className="w-4 h-4 text-pink-500 fill-pink-500" />
                      ) : (
                        <Bookmark className="w-4 h-4 text-gray-400" />
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* 正在输入 */}
          {isTyping && (
            <div className="flex justify-start">
              <Avatar className="w-8 h-8 mr-2 mt-1">
                <AvatarFallback className="bg-pink-100 text-pink-500 text-xs">
                  林
                </AvatarFallback>
              </Avatar>
              <div className="bg-white rounded-2xl rounded-bl-md shadow-sm px-4 py-3">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100" />
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200" />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </ScrollArea>

      {/* 剧情选择 */}
      {mode === "story" && showChoices && currentScene?.choices && (
        <div className="bg-white border-t">
          <div className="max-w-2xl mx-auto px-4 py-4 space-y-2">
            <p className="text-sm text-gray-500 text-center mb-3">你会怎么做？</p>
            {currentScene.choices.map((choice) => (
              <Button
                key={choice.id}
                variant="outline"
                className="w-full justify-start text-left h-auto py-3 px-4"
                onClick={() => handleChoice(choice)}
              >
                {choice.text}
              </Button>
            ))}
          </div>
        </div>
      )}

      {/* 自由聊天输入框 */}
      {mode === "free" && (
        <div className="bg-white border-t">
          {/* 快速回复 */}
          <div className="max-w-2xl mx-auto px-4 py-2">
            <button
              onClick={() => setShowQuickReplies(!showQuickReplies)}
              className="text-sm text-pink-500 mb-2 flex items-center gap-1"
            >
              <Heart className="w-4 h-4" />
              快速回复
            </button>
            {showQuickReplies && (
              <div className="flex flex-wrap gap-2 mb-2">
                {quickReplies.map((reply) => (
                  <button
                    key={reply}
                    onClick={() => {
                      setInputValue(reply);
                      setShowQuickReplies(false);
                    }}
                    className="px-3 py-1 bg-pink-50 text-pink-600 rounded-full text-sm hover:bg-pink-100 transition"
                  >
                    {reply}
                  </button>
                ))}
              </div>
            )}
          </div>
          
          {/* 输入框 */}
          <div className="max-w-2xl mx-auto px-4 py-3">
            <div className="flex gap-2">
              <button className="p-2 hover:bg-gray-100 rounded-full transition">
                <Image className="w-5 h-5 text-gray-500" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-full transition">
                <Mic className="w-5 h-5 text-gray-500" />
              </button>
              <Input
                ref={inputRef}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSend()}
                placeholder="输入消息..."
                className="flex-1"
                disabled={isTyping}
              />
              <Button onClick={handleSend} disabled={!inputValue.trim() || isTyping}>
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
