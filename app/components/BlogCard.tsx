// ============================================================
// BlogCard コンポーネント
// ============================================================
// microCMS のブログ記事1件をカード形式で表示する。
// クリックすると /blogs/[id] の記事詳細ページへ遷移する。
//
// 表示内容:
//   - 上段: サムネイル画像
//   - 下段: 記事タイトル + 作成日時
// ============================================================

import Link from "next/link";
import { Blog } from "@/app/lib/types";

type Props = {
  blog: Blog; // 表示するブログ記事データ
};

export default function BlogCard({ blog }: Props) {
  return (
    // Next.js の Link で /blogs/[id] へ SPA ナビゲーション
    <Link
      href={`/blogs/${blog.id}`}
      className="block border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow"
    >
      {/* カード上段: サムネイル画像エリア */}
      <div className="relative h-40 bg-gray-100">
        {/* next/image ではなく <img> を使用（外部ドメインの動的URLのため）*/}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={blog.thumbnail.url}
          alt={blog.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* カード下段: テキスト情報 */}
      <div className="p-3">
        {/* 2行を超える場合は ... で省略 */}
        <p className="text-sm font-semibold text-gray-800 line-clamp-2">
          {blog.title}
        </p>
        {/* microCMS が返す ISO 8601 形式の日時をそのまま表示 */}
        <p className="text-xs text-gray-500 mt-1">{blog.createdAt}</p>
      </div>
    </Link>
  );
}
