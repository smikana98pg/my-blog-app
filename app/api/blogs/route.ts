// ============================================================
// API Route: GET /api/blogs
// ============================================================
// microCMS からブログ記事の一覧を取得して返す。
//
// クエリパラメータ:
//   - limit: 取得件数の上限 (例: /api/blogs?limit=4)
//     省略した場合は microCMS のデフォルト件数（通常10件）が返る
//
// ポイント:
//   - MICROCMS_API_KEY は「NEXT_PUBLIC_」を付けない → サーバー専用環境変数
//     (NEXT_PUBLIC_ を付けるとブラウザに露出してしまうため絶対NG)
//   - 環境変数が未設定の場合はサンプルデータを返す
//   - API 呼び出し失敗時も同様にサンプルデータへフォールバック
// ============================================================

import { sampleBlogs } from "@/app/lib/sampleData";
import { MicroCMSListResponse, Blog } from "@/app/lib/types";

export async function GET(request: Request) {
  // URL からクエリパラメータ ?limit=N を取得する
  const { searchParams } = new URL(request.url);
  const limit = searchParams.get("limit");

  // サーバーサイドの環境変数から microCMS の設定を取得
  // .env.local に以下を書いておく:
  //   MICROCMS_SERVICE_DOMAIN=xxx  (xxx.microcms.io の xxx 部分)
  //   MICROCMS_API_KEY=your_key
  const serviceDomain = process.env.MICROCMS_SERVICE_DOMAIN;
  const apiKey = process.env.MICROCMS_API_KEY;

  // 環境変数が未設定の場合はサンプルデータを返す
  if (!serviceDomain || !apiKey) {
    const blogs = limit ? sampleBlogs.slice(0, parseInt(limit)) : sampleBlogs;
    return Response.json({ contents: blogs, totalCount: sampleBlogs.length });
  }

  try {
    // limit が指定されていればクエリ文字列に追加する
    const query = limit ? `?limit=${limit}` : "";

    // microCMS REST API でブログ一覧を取得
    const res = await fetch(
      `https://${serviceDomain}.microcms.io/api/v1/blogs${query}`,
      {
        headers: {
          // microCMS は独自ヘッダー X-MICROCMS-API-KEY で認証する
          "X-MICROCMS-API-KEY": apiKey,
        },
      }
    );

    // ステータスコードが 200 以外のときはフォールバック
    if (!res.ok) {
      const blogs = limit ? sampleBlogs.slice(0, parseInt(limit)) : sampleBlogs;
      return Response.json({ contents: blogs, totalCount: sampleBlogs.length });
    }

    // microCMS のレスポンスをそのまま返す (contents / totalCount などを含む)
    const data: MicroCMSListResponse<Blog> = await res.json();
    return Response.json(data);
  } catch {
    // ネットワークエラー等の予期しない例外もサンプルデータで対応
    const blogs = limit ? sampleBlogs.slice(0, parseInt(limit)) : sampleBlogs;
    return Response.json({ contents: blogs, totalCount: sampleBlogs.length });
  }
}
