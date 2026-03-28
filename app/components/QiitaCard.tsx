// ============================================================
// QiitaCard コンポーネント
// ============================================================
// Qiita 記事1件をカード形式で表示する。
// クリックすると Qiita の記事ページへ外部リンクで遷移する。
//
// 表示内容:
//   - 上段: 記事タイトル + "Qiita" バッジ（灰色背景エリア）
//   - 下段: 記事タイトル（テキスト） + 投稿者アイコンとユーザーID
// ============================================================

import { QiitaItem } from "@/app/lib/types";

type Props = {
  item: QiitaItem; // 表示する Qiita 記事データ
};

export default function QiitaCard({ item }: Props) {
  return (
    // 外部リンク: target="_blank" で別タブ、rel で セキュリティ対策
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className="block border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow"
    >
      {/* カード上段: サムネイル代わりのグレー背景 + タイトルテキスト */}
      <div className="bg-gray-100 h-32 flex items-center justify-center relative">
        {/* 左上に "Qiita" バッジを表示してプラットフォームを識別しやすくする */}
        <span className="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-0.5 rounded">
          Qiita
        </span>
        {/* 3行を超える場合は ... で省略 */}
        <p className="text-sm font-semibold text-gray-700 px-3 text-center line-clamp-3">
          {item.title}
        </p>
      </div>

      {/* カード下段: タイトル + 投稿者情報 */}
      <div className="p-3">
        {/* 2行を超える場合は ... で省略 */}
        <p className="text-sm font-semibold text-gray-800 line-clamp-2">
          {item.title}
        </p>
        <div className="flex items-center gap-1 mt-2">
          {/* next/image ではなく <img> を使用（外部ドメインの動的URLのため）*/}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={item.user.profile_image_url}
            alt={item.user.name}
            className="w-5 h-5 rounded-full"
          />
          <span className="text-xs text-gray-500">@{item.user.id}</span>
        </div>
      </div>
    </a>
  );
}
