# My Tech Blog

Next.js で作成した個人テックブログアプリ。
**Qiita** に投稿した記事と **microCMS** で管理するブログ記事を一覧表示・詳細表示する。

---

## 完成イメージ

| ページ | URL | 内容 |
|---|---|---|
| ホーム | `/` | Qiita記事4件 + ブログ記事4件を表示 |
| ブログ一覧 | `/blogs` | ブログ記事を全件表示 |
| ブログ詳細 | `/blogs/[id]` | 記事のサムネイル・タイトル・本文・日付を表示 |

---

## 技術スタック

| カテゴリ | 技術 |
|---|---|
| フレームワーク | Next.js 16 (App Router) |
| 言語 | TypeScript |
| スタイル | Tailwind CSS v4 |
| CMS | microCMS |
| 外部API | Qiita API v2 |
| テスト | Jest + React Testing Library |

---

## ファイル構成

```
my-blog-app/
├── app/                          # Next.js App Router のルートディレクトリ
│   ├── api/                      # API Routes (サーバーサイドのみで動作)
│   │   ├── qiita/
│   │   │   └── route.ts          # GET /api/qiita  → Qiita記事を4件返す
│   │   └── blogs/
│   │       └── route.ts          # GET /api/blogs  → microCMSのブログ記事を返す
│   │
│   ├── blogs/                    # ブログ関連ページ
│   │   ├── page.tsx              # /blogs  ブログ記事一覧（全件）
│   │   └── [id]/
│   │       └── page.tsx          # /blogs/[id]  ブログ記事詳細
│   │
│   ├── components/               # 再利用可能なUIコンポーネント
│   │   ├── QiitaCard.tsx         # Qiita記事カード（外部リンク）
│   │   └── BlogCard.tsx          # ブログ記事カード（/blogs/[id]へ遷移）
│   │
│   ├── lib/                      # ユーティリティ・共通ロジック
│   │   ├── types.ts              # 型定義 (QiitaItem / Blog など)
│   │   └── sampleData.ts         # サンプルデータ（環境変数未設定時のフォールバック）
│   │
│   ├── globals.css               # グローバルCSS (Tailwind のインポート)
│   ├── layout.tsx                # 全ページ共通レイアウト
│   └── page.tsx                  # / ホームページ
│
├── __tests__/                    # コンポーネントのユニットテスト
│   ├── QiitaCard.test.tsx        # QiitaCard のテスト (5件)
│   └── BlogCard.test.tsx         # BlogCard のテスト (4件)
│
├── .env.local.example            # 環境変数のサンプルファイル
├── jest.config.ts                # Jest 設定
├── jest.setup.ts                 # Jest セットアップ (@testing-library/jest-dom)
├── next.config.ts                # Next.js 設定 (外部画像ドメインの許可など)
├── tailwind.config.ts            # Tailwind CSS 設定
├── tsconfig.json                 # TypeScript 設定
└── package.json                  # 依存パッケージ・スクリプト
```

---

## セットアップ

### 1. 依存パッケージのインストール

```bash
npm install
```

### 2. 環境変数の設定

`.env.local.example` をコピーして `.env.local` を作成する。

```bash
cp .env.local.example .env.local
```

`.env.local` を開いて各値を設定する。

```env
# Qiita API トークン
# 取得方法: https://qiita.com/settings/tokens/new
# 必要なスコープ: read_qiita
QIITA_TOKEN=your_qiita_token_here

# microCMS の設定
# サービスドメイン: xxx.microcms.io の xxx 部分
MICROCMS_SERVICE_DOMAIN=your_service_domain
# APIキー: microCMS 管理画面 > API設定 > APIキー
MICROCMS_API_KEY=your_api_key_here
```

> **注意**: `NEXT_PUBLIC_` プレフィックスは絶対に付けないこと。
> `NEXT_PUBLIC_` を付けるとブラウザのソースコードにトークンが露出してしまう。
> API Route (サーバーサイド) 経由でのみアクセスすることでセキュアに保つ。

### 3. 開発サーバーの起動

```bash
npm run dev
```

[http://localhost:3000](http://localhost:3000) をブラウザで開く。

---

## 環境変数が未設定の場合

`QIITA_TOKEN` や `MICROCMS_*` を設定しなくても動作する。
その場合は `app/lib/sampleData.ts` に定義されたサンプルデータが自動的に表示される。
UIの確認や開発初期の動作確認に使える。

---

## API Route の仕様

### `GET /api/qiita`

Qiita API v2 を使って、認証済みユーザー（自分）の最新4件の記事を返す。

| 条件 | 返却データ |
|---|---|
| `QIITA_TOKEN` が設定されている | Qiita API から取得した実データ |
| `QIITA_TOKEN` が未設定 / API エラー | `sampleData.ts` のサンプルデータ |

**レスポンス例:**

```json
[
  {
    "id": "abc123",
    "title": "記事タイトル",
    "url": "https://qiita.com/user/items/abc123",
    "created_at": "2025-01-10T10:00:00+09:00",
    "tags": [{ "name": "Next.js" }],
    "user": {
      "id": "username",
      "name": "表示名",
      "profile_image_url": "https://..."
    }
  }
]
```

---

### `GET /api/blogs?limit=N`

microCMS からブログ記事一覧を取得して返す。

| パラメータ | 説明 | 例 |
|---|---|---|
| `limit` | 取得件数の上限 (省略可) | `?limit=4` |

| 条件 | 返却データ |
|---|---|
| `MICROCMS_*` が設定されている | microCMS から取得した実データ |
| `MICROCMS_*` が未設定 / API エラー | `sampleData.ts` のサンプルデータ |

**レスポンス例:**

```json
{
  "contents": [
    {
      "id": "blog-1",
      "title": "記事タイトル",
      "content": "<p>本文のHTML</p>",
      "thumbnail": {
        "url": "https://images.microcms-assets.io/...",
        "width": 1200,
        "height": 630
      },
      "createdAt": "2025-07-19T01:59:27.634Z",
      "updatedAt": "2025-07-19T01:59:27.634Z",
      "publishedAt": "2025-07-19T01:59:27.634Z"
    }
  ],
  "totalCount": 5
}
```

---

## microCMS のコンテンツ定義

microCMS 管理画面でブログAPIを作成する際、以下のフィールドを定義する。

| フィールドID | フィールド名 | 種類 |
|---|---|---|
| `title` | タイトル | テキストフィールド |
| `content` | 本文 | リッチエディタ |
| `thumbnail` | サムネイル | 画像 |

---

## スクリプト

```bash
npm run dev        # 開発サーバーを起動 (http://localhost:3000)
npm run build      # 本番用ビルドを生成
npm run start      # 本番用サーバーを起動
npm run lint       # ESLint でコードをチェック
npm test           # Jest でユニットテストを実行
npm run test:watch # ファイル変更を監視しながらテストを実行
```

---

## テスト

```bash
npm test
```

| テストファイル | テスト対象 | テスト数 |
|---|---|---|
| `__tests__/QiitaCard.test.tsx` | QiitaCard コンポーネント | 5件 |
| `__tests__/BlogCard.test.tsx` | BlogCard コンポーネント | 4件 |

**テスト内容:**

- タイトルが正しく表示されるか
- バッジ・日付・画像が正しく表示されるか
- リンクの `href` が正しいか
- 外部リンクが `target="_blank"` で開くか
