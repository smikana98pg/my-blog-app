// ============================================================
// Jest 設定ファイル
// ============================================================
// Next.js 用の jest 設定。next/jest を使うことで以下が自動設定される:
//   - SWC (Next.js コンパイラ) での TypeScript / JSX 変換
//   - CSS / 画像 / next/font の自動モック
//   - .env.local の環境変数の読み込み
// ============================================================

import type { Config } from "jest";
import nextJest from "next/jest.js";

// next/jest に Next.js プロジェクトのルートを教える
const createJestConfig = nextJest({
  dir: "./",
});

const config: Config = {
  coverageProvider: "v8",
  // ブラウザの DOM 環境でコンポーネントをテストするために jsdom を使う
  testEnvironment: "jsdom",
  // 各テストファイルの実行前に jest.setup.ts を読み込む
  // → @testing-library/jest-dom のカスタムマッチャーを有効にする
  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
};

// createJestConfig でラップして export する
// (Next.js の非同期設定を正しく読み込むために必要)
export default createJestConfig(config);
