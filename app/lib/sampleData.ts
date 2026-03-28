// ============================================================
// サンプルデータファイル
// 環境変数 (QIITA_TOKEN / MICROCMS_*) が未設定のときに
// API Route がフォールバックとして返すダミーデータ。
// 開発初期の動作確認や UI 確認に使う。
// ============================================================

import { QiitaItem, Blog } from "./types";

// ----- Qiita サンプルデータ -----
// 実際の Qiita API レスポンスと同じ形式で定義している
export const sampleQiitaItems: QiitaItem[] = [
  {
    id: "qiita-1",
    title: "【Firebase App Hosting】Firebase App HostingにシークレットとEnvを設定する",
    url: "https://qiita.com/",
    created_at: "2025-01-10T10:00:00+09:00",
    tags: [{ name: "Firebase" }, { name: "Next.js" }],
    user: {
      id: "asa129",
      name: "asa129",
      profile_image_url: "https://avatars.githubusercontent.com/u/1?v=4",
    },
  },
  {
    id: "qiita-2",
    title: "【LinkPreview API + Cheerio】QiitaのサムネイルをOGPから取得する",
    url: "https://qiita.com/",
    created_at: "2025-01-09T10:00:00+09:00",
    tags: [{ name: "Qiita" }, { name: "Cheerio" }],
    user: {
      id: "asa129",
      name: "asa129",
      profile_image_url: "https://avatars.githubusercontent.com/u/1?v=4",
    },
  },
  {
    id: "qiita-3",
    title: "【Next.js + Firebase App Hosting】Firebase App HostingでNext.jsアプリのCI/CDを構築する",
    url: "https://qiita.com/",
    created_at: "2025-01-08T10:00:00+09:00",
    tags: [{ name: "Firebase" }, { name: "CI/CD" }],
    user: {
      id: "asa129",
      name: "asa129",
      profile_image_url: "https://avatars.githubusercontent.com/u/1?v=4",
    },
  },
  {
    id: "qiita-4",
    title: "【Next.js + Jest】Support for the experimental syntax 'jsx' isn't currently enabled",
    url: "https://qiita.com/",
    created_at: "2025-01-07T10:00:00+09:00",
    tags: [{ name: "Next.js" }, { name: "Jest" }],
    user: {
      id: "asa129",
      name: "asa129",
      profile_image_url: "https://avatars.githubusercontent.com/u/1?v=4",
    },
  },
];

// ----- microCMS ブログ サンプルデータ -----
// microCMS から取得する Blog 型と同じ形式で定義している
export const sampleBlogs: Blog[] = [
  {
    id: "blog-1",
    title: "テスト5",
    content: "<p>テスト5の本文です。microCMSから取得したブログ記事のサンプルです。</p>",
    thumbnail: {
      url: "https://images.microcms-assets.io/assets/1/sample.png",
      width: 1200,
      height: 630,
    },
    createdAt: "2025-07-19T01:59:27.634Z",
    updatedAt: "2025-07-19T01:59:27.634Z",
    publishedAt: "2025-07-19T01:59:27.634Z",
  },
  {
    id: "blog-2",
    title: "テスト4",
    content: "<p>テスト4の本文です。microCMSから取得したブログ記事のサンプルです。</p>",
    thumbnail: {
      url: "https://images.microcms-assets.io/assets/1/sample.png",
      width: 1200,
      height: 630,
    },
    createdAt: "2025-07-19T01:59:06.117Z",
    updatedAt: "2025-07-19T01:59:06.117Z",
    publishedAt: "2025-07-19T01:59:06.117Z",
  },
  {
    id: "blog-3",
    title: "テスト3",
    content: "<p>テスト3の本文です。microCMSから取得したブログ記事のサンプルです。</p>",
    thumbnail: {
      url: "https://images.microcms-assets.io/assets/1/sample.png",
      width: 1200,
      height: 630,
    },
    createdAt: "2025-07-19T01:58:45.798Z",
    updatedAt: "2025-07-19T01:58:45.798Z",
    publishedAt: "2025-07-19T01:58:45.798Z",
  },
  {
    id: "blog-4",
    title: "テスト2",
    content: "<p>テスト2の本文です。microCMSから取得したブログ記事のサンプルです。</p>",
    thumbnail: {
      url: "https://images.microcms-assets.io/assets/1/sample.png",
      width: 1200,
      height: 630,
    },
    createdAt: "2025-07-19T01:58:16.747Z",
    updatedAt: "2025-07-19T01:58:16.747Z",
    publishedAt: "2025-07-19T01:58:16.747Z",
  },
  {
    id: "blog-5",
    title: "テスト1",
    content: "<p>テスト1の本文です。microCMSから取得したブログ記事のサンプルです。</p>",
    thumbnail: {
      url: "https://images.microcms-assets.io/assets/1/sample.png",
      width: 1200,
      height: 630,
    },
    createdAt: "2025-07-19T01:57:50.000Z",
    updatedAt: "2025-07-19T01:57:50.000Z",
    publishedAt: "2025-07-19T01:57:50.000Z",
  },
];
