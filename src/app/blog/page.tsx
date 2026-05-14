import Link from "next/link";
import { ArrowLeft, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getAllPosts } from "@/lib/blog-db";
import { GenerateBlogButton } from "@/components/blog/generate-button";

export const metadata = {
  title: "恋爱攻略 - 心动日记",
  description: "实用的恋爱沟通技巧，让你的感情生活更甜蜜",
};

export const revalidate = 0; // 动态渲染，确保新文章实时可见

export default async function BlogPage() {
  const posts = await getAllPosts();

  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50 to-pink-50">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-2xl items-center gap-3 px-4">
          <Link href="/">
            <Button variant="ghost" size="icon" className="shrink-0">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-rose-500" />
            <h1 className="text-lg font-semibold text-gray-900">恋爱攻略</h1>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="mx-auto max-w-2xl px-4 py-6">
        <p className="mb-6 text-sm text-gray-500">
          实用的恋爱沟通技巧，让你的感情生活更甜蜜
        </p>

        {/* AI生成按钮 */}
        <div className="mb-6">
          <GenerateBlogButton />
        </div>

        <div className="space-y-4">
          {posts.map((post) => (
            <Link key={post.id} href={`/blog/${post.id}`}>
              <article className="group cursor-pointer rounded-2xl border border-rose-100 bg-white p-5 shadow-sm transition-all hover:border-rose-200 hover:shadow-md">
                <div className="mb-3 flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-xl">
                    💕
                  </span>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-base font-semibold text-gray-900 group-hover:text-rose-600">
                      {post.title}
                    </h2>
                  </div>
                </div>
                <p className="line-clamp-2 text-sm leading-relaxed text-gray-500">
                  {post.summary}
                </p>
                <div className="mt-3 flex items-center justify-between">
                  <div className="flex items-center text-xs text-rose-400">
                    <span>阅读全文</span>
                    <svg
                      className="ml-1 h-3 w-3 transition-transform group-hover:translate-x-1"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                  <span className="text-xs text-gray-300">
                    {new Date(post.created_at).toLocaleDateString("zh-CN")}
                  </span>
                </div>
              </article>
            </Link>
          ))}
        </div>

        {posts.length === 0 && (
          <div className="py-20 text-center text-gray-400">
            <BookOpen className="mx-auto mb-3 h-12 w-12" />
            <p>暂无文章，点击上方按钮AI生成一篇吧</p>
          </div>
        )}
      </main>
    </div>
  );
}
