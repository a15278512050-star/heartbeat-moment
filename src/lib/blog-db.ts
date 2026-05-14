import { getSupabaseClient } from "@/storage/database/supabase-client";

// 博客文章类型
export interface BlogPost {
  id: number;
  title: string;
  summary: string;
  content: string;
  created_at: string;
}

// 获取Supabase客户端（懒加载）
function getClient() {
  return getSupabaseClient();
}

// 获取所有文章（列表页用）
export async function getAllPosts(): Promise<BlogPost[]> {
  const client = getClient();
  const { data, error } = await client
    .from("blog_posts")
    .select("id, title, summary, content, created_at")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("获取文章列表失败:", error.message);
    return [];
  }

  return (data as BlogPost[]) ?? [];
}

// 获取单篇文章（详情页用）
export async function getPostById(id: number): Promise<BlogPost | null> {
  const client = getClient();
  const { data, error } = await client
    .from("blog_posts")
    .select("id, title, summary, content, created_at")
    .eq("id", id)
    .single();

  if (error) {
    console.error("获取文章详情失败:", error.message, "id:", id);
    return null;
  }

  return data as BlogPost;
}

// 创建新文章
export async function createPost(post: {
  title: string;
  summary: string;
  content: string;
}): Promise<BlogPost | null> {
  const client = getClient();
  const { data, error } = await client
    .from("blog_posts")
    .insert(post)
    .select("id, title, summary, content, created_at")
    .single();

  if (error) {
    console.error("创建文章失败:", error.message);
    return null;
  }

  return data as BlogPost;
}
