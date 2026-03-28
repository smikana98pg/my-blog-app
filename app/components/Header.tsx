// ============================================================
// Header コンポーネント
// ============================================================
// 全ページ共通のヘッダー。app/layout.tsx から呼ばれる。
// サイト名をクリックするとトップページへ遷移する。
// ============================================================

import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b border-gray-200 px-6 py-4">
      <Link href="/" className="text-base font-bold text-gray-800 hover:text-gray-600">
        My Tech Blog
      </Link>
    </header>
  );
}
