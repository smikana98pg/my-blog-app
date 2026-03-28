// ============================================================
// ブログ記事詳細ページ (/blogs/[id])
// ============================================================
// URL の [id] に対応するブログ記事を1件表示する。
// BlogCard をクリックするとこのページへ遷移してくる。
//
// 表示内容:
//   - サムネイル画像
//   - 記事タイトル
//   - 作成日時
//   - 本文 (microCMS が返す HTML をそのまま描画)
//
// データ取得:
//   - "use client" でブラウザ側から /api/blogs を fetch する
//   - 全件取得してから id で絞り込む
//     (microCMS の個別記事取得エンドポイントは別途 API Route を作れば
//      より効率的だが、ここでは一覧 API の流用で実装している)
//
// 状態管理:
//   - blog: 取得成功時に記事データをセット
//   - notFound: IDに合致する記事がない場合に true にして 404 画面を表示
// ============================================================

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Blog } from "@/app/lib/types";

type Props = {
  // Next.js App Router では動的ルートの params が Promise で渡される
  params: Promise<{ id: string }>;
};

export default function BlogDetailPage({ params }: Props) {
  // 取得した記事データ。取得前は null
  const [blog, setBlog] = useState<Blog | null>(null);
  // 記事が見つからなかった場合のフラグ
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    // params は Promise なので .then() で id を取り出す
    params.then(({ id }) => {
      // /api/blogs から全件取得してから id で絞り込む
      fetch("/api/blogs")
        .then((res) => res.json())
        .then((data: { contents: Blog[] }) => {
          const found = data.contents.find((b) => b.id === id);
          if (found) {
            setBlog(found); // 記事が見つかった → 表示する
          } else {
            setNotFound(true); // 記事が見つからなかった → 404 表示
          }
        })
        .catch(() => setNotFound(true)); // fetch 失敗時も 404 表示
    });
  }, [params]); // params が変わったとき（ページ遷移）も再取得する

  // 記事が見つからなかった場合の 404 画面
  if (notFound) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 mb-4">記事が見つかりませんでした</p>
          <Link href="/blogs" className="text-blue-500 hover:underline">
            ブログ一覧に戻る
          </Link>
        </div>
      </div>
    );
  }

  // データ取得中のローディング画面
  if (!blog) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <p className="text-gray-400">読み込み中...</p>
      </div>
    );
  }

  // 記事取得成功時の詳細表示
  return (
    <div className="min-h-screen bg-white">
      {/* ヘッダー: サイト名をクリックするとトップへ戻る */}
      <header className="border-b border-gray-200 px-6 py-4">
        <Link href="/" className="text-base font-bold text-gray-800 hover:text-gray-600">
          My Tech Blog
        </Link>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-8">
        {/* パンくずリスト: ブログ一覧へ戻るリンク */}
        <div className="mb-4">
          <Link href="/blogs" className="text-sm text-gray-500 hover:text-gray-700">
            ← ブログ記事一覧
          </Link>
        </div>

        {/* 記事タイトルと作成日時 */}
        <h1 className="text-2xl font-bold text-gray-800 mb-2">{blog.title}</h1>
        <p className="text-sm text-gray-500 mb-6">{blog.createdAt}</p>

        {/* サムネイル画像 */}
        <div className="relative w-full h-64 mb-8 rounded-lg overflow-hidden">
          {/* next/image ではなく <img> を使用（外部ドメインの動的URLのため）*/}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={blog.thumbnail.url}
            alt={blog.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* 本文: microCMS が返す HTML 文字列をそのまま描画する */}
        {/* XSS リスク: microCMS の管理画面から入力された信頼できる HTML のみ */}
        <div
          className="prose prose-gray max-w-none"
          dangerouslySetInnerHTML={{ __html: blog.content }}
        />
      </main>

      {/* フッター */}
      <footer className="border-t border-gray-200 mt-12 py-6 text-center text-sm text-gray-500">
        Copyright © 2025 - All right reserved by ACME Industries Ltd
      </footer>
    </div>
  );
}
