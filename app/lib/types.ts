// ============================================================
// 型定義ファイル
// アプリ全体で使う TypeScript の型をまとめて定義している
// ============================================================

// Qiita API v2 のレスポンスで返ってくる記事1件分の型
// 参考: https://qiita.com/api/v2/docs#get-apiv2authenticated_useritems
export type QiitaItem = {
  id: string;           // 記事のユニークID
  title: string;        // 記事タイトル
  url: string;          // Qiita上の記事URL
  created_at: string;   // 作成日時 (ISO 8601形式)
  tags: { name: string }[]; // タグの配列
  user: {
    id: string;              // Qiitaユーザーのログインid (@xxx の xxx 部分)
    name: string;            // 表示名
    profile_image_url: string; // アイコン画像URL
  };
};

// microCMS の画像フィールドの型
// 画像をアップロードすると url / width / height が返ってくる
export type MicroCMSImage = {
  url: string;    // 画像のURL
  width: number;  // 横幅 (px)
  height: number; // 縦幅 (px)
};

// microCMS のブログ記事1件分の型
// microCMS 管理画面のコンテンツ定義と合わせること
export type Blog = {
  id: string;              // microCMS が自動付与するユニークID
  title: string;           // 記事タイトル
  content: string;         // 本文 (HTML文字列)
  thumbnail: MicroCMSImage; // サムネイル画像
  createdAt: string;       // 作成日時 (ISO 8601形式)
  updatedAt: string;       // 更新日時
  publishedAt: string;     // 公開日時
};

// microCMS のリスト取得APIが返すレスポンスの共通ラッパー型
// contents にコンテンツ配列が入り、ページネーション情報も含む
export type MicroCMSListResponse<T> = {
  contents: T[];    // コンテンツの配列
  totalCount: number; // 全件数（ページネーションに使う）
  offset: number;   // 取得開始位置
  limit: number;    // 1回で取得する上限件数
};
