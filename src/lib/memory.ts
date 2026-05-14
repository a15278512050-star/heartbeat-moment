// 记忆系统 - 管理用户信息和对话记忆

export interface UserMemory {
  userId: string;
  userName?: string;
  userNickname?: string;
  preferences?: string[];
  keyMemories?: string[];
  firstMet?: string;
  relationshipLevel?: number;
  lastInteraction?: Date;
}

export interface ConversationMemory {
  userId: string;
  characterId: string;
  messages: Array<{
    role: "user" | "assistant" | "system";
    content: string;
    timestamp: Date;
  }>;
  lastTopic?: string;
  lastInteraction?: Date;
}

// 记忆存储（内存+localStorage）
class MemoryStore {
  private memories: Map<string, UserMemory> = new Map();
  private conversations: Map<string, ConversationMemory> = new Map();

  constructor() {
    this.loadFromStorage();
  }

  // 从localStorage加载
  private loadFromStorage() {
    if (typeof window === "undefined") return;

    try {
      const storedMemories = localStorage.getItem("userMemories");
      const storedConversations = localStorage.getItem("conversationMemories");

      if (storedMemories) {
        const parsed = JSON.parse(storedMemories);
        Object.entries(parsed).forEach(([key, value]) => {
          this.memories.set(key, value as UserMemory);
        });
      }

      if (storedConversations) {
        const parsed = JSON.parse(storedConversations);
        Object.entries(parsed).forEach(([key, value]) => {
          this.conversations.set(key, value as ConversationMemory);
        });
      }
    } catch (error) {
      console.error("Failed to load memories from storage:", error);
    }
  }

  // 保存到localStorage
  private saveToStorage() {
    if (typeof window === "undefined") return;

    try {
      const memoriesObj: Record<string, UserMemory> = {};
      this.memories.forEach((value, key) => {
        memoriesObj[key] = value;
      });
      localStorage.setItem("userMemories", JSON.stringify(memoriesObj));

      const conversationsObj: Record<string, ConversationMemory> = {};
      this.conversations.forEach((value, key) => {
        conversationsObj[key] = value;
      });
      localStorage.setItem("conversationMemories", JSON.stringify(conversationsObj));
    } catch (error) {
      console.error("Failed to save memories to storage:", error);
    }
  }

  // 获取用户记忆
  getUserMemory(userId: string): UserMemory | undefined {
    return this.memories.get(userId);
  }

  // 更新用户记忆
  updateUserMemory(userId: string, updates: Partial<UserMemory>) {
    const existing = this.memories.get(userId) || { userId };
    this.memories.set(userId, { ...existing, ...updates });
    this.saveToStorage();
  }

  // 添加关键记忆
  addKeyMemory(userId: string, memory: string) {
    const existing = this.memories.get(userId);
    if (!existing) {
      this.memories.set(userId, {
        userId,
        keyMemories: [memory]
      });
    } else {
      const memories = existing.keyMemories || [];
      if (!memories.includes(memory)) {
        memories.push(memory);
        existing.keyMemories = memories;
        this.memories.set(userId, existing);
      }
    }
    this.saveToStorage();
  }

  // 获取对话记忆
  getConversationMemory(userId: string, characterId: string): ConversationMemory | undefined {
    const key = `${userId}:${characterId}`;
    return this.conversations.get(key);
  }

  // 更新对话记忆
  updateConversationMemory(userId: string, characterId: string, messages: Array<{ role: string; content: string }>) {
    const key = `${userId}:${characterId}`;
    const existing = this.conversations.get(key) || { userId, characterId, messages: [] };
    
    this.conversations.set(key, {
      ...existing,
      messages: messages.slice(-50) as ConversationMemory["messages"], // 保留最近50条
      lastInteraction: new Date()
    });
    this.saveToStorage();
  }

  // 从对话中提取用户名字
  extractUserName(userId: string, lastMessage: string): string | null {
    // 常见的中文名字提取模式
    const patterns = [
      /我叫(.+?)[，,。.]/,
      /我是(.+?)[，,。.]/,
      /你可以叫我(.+?)[，,。.]/,
      /我(.+?)[叫喊](.+?)[，,。.]/,
      /^(.+?)不?是.+$/,
    ];

    for (const pattern of patterns) {
      const match = lastMessage.match(pattern);
      if (match && match[1]) {
        const name = match[1].trim();
        if (name.length >= 2 && name.length <= 10) {
          this.updateUserMemory(userId, { userName: name });
          return name;
        }
      }
    }
    return null;
  }

  // 生成记忆上下文
  generateMemoryContext(userId: string, characterId: string): string {
    const userMemory = this.getUserMemory(userId);
    const conversationMemory = this.getConversationMemory(userId, characterId);

    let context = "";

    if (userMemory?.userName) {
      context += `\n用户名字是"${userMemory.userName}"，你可以用这个名字称呼她。`;
    }

    if (userMemory?.userNickname) {
      context += `\n用户喜欢被叫"${userMemory.userNickname}"。`;
    }

    if (userMemory?.keyMemories && userMemory.keyMemories.length > 0) {
      context += "\n关于你们的记忆：";
      userMemory.keyMemories.forEach(m => {
        context += `\n- ${m}`;
      });
    }

    if (conversationMemory?.lastTopic) {
      context += `\n你们最近在聊：${conversationMemory.lastTopic}`;
    }

    return context;
  }
}

// 全局实例
export const memoryStore = new MemoryStore();

// 快速回复选项
export const QUICK_REPLIES = {
  // 日常问候
  greeting: [
    "早上好~",
    "今天怎么样？",
    "在干嘛呢？",
    "想你了"
  ],
  // 撒娇
  affectionate: [
    "抱抱~",
    "你怎么都不理我",
    "哼，不理你了",
    "好想你啊"
  ],
  // 关心
  caring: [
    "今天累不累？",
    "记得按时吃饭",
    "注意休息",
    "工作顺利吗？"
  ],
  // 晚安
  goodnight: [
    "晚安~",
    "好梦",
    "明天见",
    "想你"
  ]
};

// 所有快速回复选项
export const ALL_QUICK_REPLIES = [
  ...QUICK_REPLIES.greeting,
  ...QUICK_REPLIES.affectionate,
  ...QUICK_REPLIES.caring,
  ...QUICK_REPLIES.goodnight
];
