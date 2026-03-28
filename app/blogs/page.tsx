// ============================================================
// ブログ記事一覧ページ (/blogs)
// ============================================================
// microCMS に登録されているブログ記事を全件表示する。
// ホームページの「もっと見る」から遷移してくる。
//
// データ取得:
//   - "use client" でブラウザ側から /api/blogs を fetch する
//   - limit パラメータなしで全件取得する
// ============================================================

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import BlogCard from "@/app/components/BlogCard";
import { Blog } from "@/app/lib/types";

export default function BlogsPage() {
  // 取得したブログ記事を保持するステート
  const [blogs, setBlogs] = useState<Blog[]>([]);

  useEffect(() => {
    // /api/blogs を limit なしで叩いて全件取得する
    fetch("/api/blogs")
      .then((res) => res.json())
      .then((data: { contents: Blog[] }) => setBlogs(data.contents))
      .catch(() => {}); // エラー時は空配列のまま（何も表示しない）
  }, []); // マウント時に1度だけ実行

  return (
    <div className="min-h-screen bg-white">
      {/* ヘッダー: サイト名をクリックするとトップへ戻る */}
      <header className="border-b border-gray-200 px-6 py-4">
        <Link href="/" className="text-base font-bold text-gray-800 hover:text-gray-600">
          My Tech Blog
        </Link>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">ブログ記事一覧</h1>
        {/* 2列 (モバイル) / 4列 (sm以上) のグリッドレイアウト */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {blogs.map((blog) => (
            // 各カードをクリックすると /blogs/[id] の詳細ページへ遷移する
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </div>
      </main>

      {/* フッター */}
      <footer className="border-t border-gray-200 mt-12 py-6 text-center text-sm text-gray-500">
        Copyright © 2025 - All right reserved by ACME Industries Ltd
      </footer>
    </div>
  );
}
