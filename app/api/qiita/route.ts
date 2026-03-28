// ============================================================
// API Route: GET /api/qiita
// ============================================================
// Qiita API v2 を使って、ログインユーザー（自分）の投稿記事を
// 最新4件取得して返す。
//
// ポイント:
//   - QIITA_TOKEN は「NEXT_PUBLIC_」を付けない → サーバー専用環境変数
//     (NEXT_PUBLIC_ を付けるとブラウザに露出してしまうため絶対NG)
//   - トークン未設定の場合はサンプルデータを返してフロントが壊れないようにする
//   - API 呼び出し失敗時も同様にサンプルデータへフォールバック
// ============================================================

import { sampleQiitaItems } from "@/app/lib/sampleData";
import { QiitaItem } from "@/app/lib/types";

export async function GET() {
  // サーバーサイドの環境変数からトークンを取得
  // .env.local に QIITA_TOKEN=xxx と書いておく
  const token = process.env.QIITA_TOKEN;

  // トークンが未設定の場合はサンプルデータを返す
  if (!token) {
    return Response.json(sampleQiitaItems.slice(0, 4));
  }

  try {
    // Qiita API v2: 認証済みユーザーの記事一覧を取得
    // per_page=4 で最初の4件だけ取得する
    const res = await fetch(
      "https://qiita.com/api/v2/authenticated_user/items?page=1&per_page=4",
      {
        headers: {
          // Bearer トークンでユーザー認証する
          Authorization: `Bearer ${token}`,
        },
      }
    );

    // ステータスコードが 200 以外（401 / 403 など）のときはフォールバック
    if (!res.ok) {
      return Response.json(sampleQiitaItems.slice(0, 4));
    }

    const items: QiitaItem[] = await res.json();
    // 念のため slice(0, 4) で4件に絞る
    return Response.json(items.slice(0, 4));
  } catch {
    // ネットワークエラー等の予期しない例外もサンプルデータで対応
    return Response.json(sampleQiitaItems.slice(0, 4));
  }
}
