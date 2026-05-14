import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { notFound } from "next/navigation";
import { getAllPosts, getPostById } from "@/lib/blog-db";

interface BlogPostPageProps {
  params: Promise<{ id: string }>;
}

export const dynamicParams = true;

export async function generateStaticParams() {
  try {
    const posts = await getAllPosts();
    return posts.map((post) => ({ id: String(post.id) }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: BlogPostPageProps) {
  const { id } = await params;
  const postId = parseInt(id, 10);
  if (isNaN(postId)) return { title: "文章未找到" };

  try {
    const post = await getPostById(postId);
    if (!post) return { title: "文章未找到" };
    return {
      title: `${post.title} - 恋爱攻略`,
      description: post.summary,
    };
  } catch {
    return { title: "文章未找到" };
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { id } = await params;
  const postId = parseInt(id, 10);

  if (isNaN(postId)) {
    notFound();
  }

  let post;
  try {
    post = await getPostById(postId);
  } catch (error) {
    console.error("获取文章详情失败:", error);
    notFound();
  }

  if (!post) {
    notFound();
  }

  const paragraphs = post.content.split("\n\n").filter(Boolean);

  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50 to-pink-50">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-2xl items-center gap-3 px-4">
          <Link href="/blog">
            <Button variant="ghost" size="icon" className="shrink-0">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="truncate text-sm font-medium text-gray-600">
            恋爱攻略
          </h1>
        </div>
      </header>

      {/* Content */}
      <main className="mx-auto max-w-2xl px-4 py-8">
        <article>
          {/* Title */}
          <h1 className="mb-4 text-2xl font-bold text-gray-900">
            {post.title}
          </h1>

          {/* Meta */}
          <div className="mb-8 flex items-center gap-3 text-sm text-gray-500">
            <span>
              {new Date(post.created_at).toLocaleDateString("zh-CN", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
            <span className="text-rose-300">|</span>
            <span>恋爱攻略</span>
          </div>

          {/* Summary */}
          <div className="mb-8 rounded-xl bg-rose-50 p-5 text-base text-gray-700 italic leading-relaxed border border-rose-100">
            {post.summary}
          </div>

          {/* Body */}
          <div className="space-y-5 text-base leading-relaxed text-gray-800">
            {paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </article>

        {/* Back button */}
        <div className="mt-12 border-t pt-8 text-center">
          <Link href="/blog">
            <Button variant="outline" className="gap-2 rounded-full border-rose-200 text-rose-600 hover:bg-rose-50">
              <ArrowLeft className="h-4 w-4" />
              返回恋爱攻略
            </Button>
          </Link>
        </div>
      </main>
    </div>
  );
}
