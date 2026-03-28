// ============================================================
// ホームページ (/)
// ============================================================
// サイトのトップページ。以下の2セクションを表示する:
//   1. Qiita記事一覧 (最新4件) → もっと見るで Qiita へ外部リンク
//   2. ブログ記事一覧 (最新4件) → もっと見るで /blogs へ遷移
//
// データ取得:
//   - "use client" を使いブラウザ側で API Route を fetch する
//   - /api/qiita → Qiita API からデータを取得 (4件)
//   - /api/blogs?limit=4 → microCMS からデータを取得 (4件)
//   - どちらも環境変数が未設定の場合はサンプルデータが返る
// ============================================================

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import QiitaCard from "@/app/components/QiitaCard";
import BlogCard from "@/app/components/BlogCard";
import { QiitaItem, Blog } from "@/app/lib/types";

export default function Home() {
  // 取得した Qiita 記事を保持するステート
  const [qiitaItems, setQiitaItems] = useState<QiitaItem[]>([]);
  // 取得したブログ記事を保持するステート
  const [blogs, setBlogs] = useState<Blog[]>([]);

  useEffect(() => {
    // --- Qiita 記事を取得 ---
    // /api/qiita は API Route (app/api/qiita/route.ts) で処理される
    // トークンが設定されていれば実際の Qiita API を叩く
    fetch("/api/qiita")
      .then((res) => res.json())
      .then((data: QiitaItem[]) => setQiitaItems(data))
      .catch(() => {}); // エラー時は何も表示しない（空配列のまま）

    // --- ブログ記事を取得 (4件) ---
    // /api/blogs は API Route (app/api/blogs/route.ts) で処理される
    // ?limit=4 でトップページ用に4件だけ取得する
    fetch("/api/blogs?limit=4")
      .then((res) => res.json())
      .then((data: { contents: Blog[] }) => setBlogs(data.contents))
      .catch(() => {}); // エラー時は何も表示しない（空配列のまま）
  }, []); // マウント時に1度だけ実行

  return (
    <div className="min-h-screen bg-white">
      {/* ヘッダー: サイト名を表示 */}
      <header className="border-b border-gray-200 px-6 py-4">
        <h1 className="text-base font-bold text-gray-800">My Tech Blog</h1>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8 space-y-12">
        {/* ===== Qiita記事一覧セクション ===== */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-800">Qiita記事一覧</h2>
            {/* 「もっと見る」は Qiita のプロフィールページへ外部リンク */}
            <a
              href="https://qiita.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gray-500 hover:text-gray-700"
            >
              もっと見る →
            </a>
          </div>
          {/* 2列 (モバイル) / 4列 (sm以上) のグリッドレイアウト */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {qiitaItems.map((item) => (
              <QiitaCard key={item.id} item={item} />
            ))}
          </div>
        </section>

        {/* ===== ブログ記事一覧セクション ===== */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-800">ブログ記事一覧</h2>
            {/* 「もっと見る」は /blogs (全記事一覧) へ SPA ナビゲーション */}
            <Link
              href="/blogs"
              className="text-sm text-gray-500 hover:text-gray-700"
            >
              もっと見る →
            </Link>
          </div>
          {/* 2列 (モバイル) / 4列 (sm以上) のグリッドレイアウト */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {blogs.map((blog) => (
              <BlogCard key={blog.id} blog={blog} />
            ))}
          </div>
        </section>
      </main>

      {/* フッター */}
      <footer className="border-t border-gray-200 mt-12 py-6 text-center text-sm text-gray-500">
        Copyright © 2025 - All right reserved by ACME Industries Ltd
      </footer>
    </div>
  );
}
