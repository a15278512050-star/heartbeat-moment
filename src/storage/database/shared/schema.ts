import { pgTable, timestamp, varchar, jsonb, index, integer, text, boolean } from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"

// 用户档案表 - 存储用户的基本信息和偏好
export const userProfiles = pgTable(
  "user_profiles",
  {
    id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
    userName: varchar("user_name", { length: 50 }),
    gender: varchar("gender", { length: 10 }),
    age: integer("age"),
    preferences: jsonb("preferences"),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }),
  },
  (table) => [
    index("user_profiles_id_idx").on(table.id)
  ]
);

// 角色表 - 存储虚拟角色的信息
export const characters = pgTable(
  "characters",
  {
    id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
    name: varchar("name", { length: 50 }).notNull(),
    role: varchar("role", { length: 50 }).notNull(),
    age: integer("age").notNull(),
    occupation: varchar("occupation", { length: 100 }).notNull(),
    personality: varchar("personality", { length: 100 }).notNull(),
    speakingStyle: text("speaking_style").notNull(),
    appearance: jsonb("appearance"),
    backstory: text("backstory"),
    systemPrompt: text("system_prompt").notNull(),
    avatar: varchar("avatar", { length: 500 }),
    isActive: boolean("is_active").default(true).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index("characters_id_idx").on(table.id),
    index("characters_role_idx").on(table.role)
  ]
);

// 关系进度表 - 存储用户与角色的关系等级
export const relationshipProgress = pgTable(
  "relationship_progress",
  {
    id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
    userId: varchar("user_id", { length: 36 }).notNull().references(() => userProfiles.id),
    characterId: varchar("character_id", { length: 36 }).notNull().references(() => characters.id),
    level: integer("level").default(1).notNull(),
    intimacy: integer("intimacy").default(0).notNull(),
    memories: jsonb("memories"),
    lastInteraction: timestamp("last_interaction", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }),
  },
  (table) => [
    index("relationship_user_idx").on(table.userId),
    index("relationship_character_idx").on(table.characterId),
    index("relationship_user_character_idx").on(table.userId, table.characterId)
  ]
);

// 剧情进度表 - 存储用户在主线剧情中的进度
export const storyProgress = pgTable(
  "story_progress",
  {
    id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
    userId: varchar("user_id", { length: 36 }).notNull().references(() => userProfiles.id),
    characterId: varchar("character_id", { length: 36 }).notNull().references(() => characters.id),
    chapter: integer("chapter").default(1).notNull(),
    scene: integer("scene").default(1).notNull(),
    choices: jsonb("choices"),
    status: varchar("status", { length: 20 }).default("in_progress").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }),
  },
  (table) => [
    index("story_user_idx").on(table.userId),
    index("story_character_idx").on(table.characterId),
    index("story_user_character_idx").on(table.userId, table.characterId)
  ]
);

// 对话历史表 - 存储与角色的对话记录
export const conversationHistory = pgTable(
  "conversation_history",
  {
    id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
    userId: varchar("user_id", { length: 36 }).notNull().references(() => userProfiles.id),
    characterId: varchar("character_id", { length: 36 }).notNull().references(() => characters.id),
    role: varchar("role", { length: 20 }).notNull(),
    content: text("content").notNull(),
    messageType: varchar("message_type", { length: 20 }).default("text").notNull(),
    metadata: jsonb("metadata"),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index("conversation_user_idx").on(table.userId),
    index("conversation_character_idx").on(table.characterId),
    index("conversation_created_idx").on(table.createdAt),
    index("conversation_user_character_idx").on(table.userId, table.characterId)
  ]
);

// 博客文章表 - 存储恋爱攻略文章
export const blogPosts = pgTable(
  "blog_posts",
  {
    id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
    title: varchar("title", { length: 200 }).notNull(),
    summary: text("summary").notNull(),
    content: text("content").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index("blog_posts_created_idx").on(table.createdAt)
  ]
);
