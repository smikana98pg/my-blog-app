// ============================================================
// BlogCard コンポーネントのユニットテスト
// ============================================================
// BlogCard が受け取った props を正しく描画するかを検証する。
// テストライブラリ: Jest + React Testing Library
// ============================================================

import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import BlogCard from "@/app/components/BlogCard";
import { Blog } from "@/app/lib/types";

// テスト用のモックデータ (microCMS のレスポンスと同じ形式)
const mockBlog: Blog = {
  id: "blog-test-1",
  title: "テストブログ記事",
  content: "<p>テスト本文</p>",
  thumbnail: {
    url: "https://images.microcms-assets.io/assets/1/test.png",
    width: 1200,
    height: 630,
  },
  createdAt: "2025-07-19T01:59:27.634Z",
  updatedAt: "2025-07-19T01:59:27.634Z",
  publishedAt: "2025-07-19T01:59:27.634Z",
};

describe("BlogCard", () => {
  it("タイトルが表示される", () => {
    render(<BlogCard blog={mockBlog} />);
    expect(screen.getByText("テストブログ記事")).toBeInTheDocument();
  });

  it("作成日が表示される", () => {
    render(<BlogCard blog={mockBlog} />);
    // microCMS が返す ISO 8601 形式の日時がそのまま表示されることを確認
    expect(screen.getByText("2025-07-19T01:59:27.634Z")).toBeInTheDocument();
  });

  it("サムネイル画像が表示される", () => {
    render(<BlogCard blog={mockBlog} />);
    const img = screen.getByRole("img");
    // src に microCMS の画像 URL がセットされていることを確認
    expect(img).toHaveAttribute("src", "https://images.microcms-assets.io/assets/1/test.png");
    // alt にタイトルがセットされていることを確認（アクセシビリティ）
    expect(img).toHaveAttribute("alt", "テストブログ記事");
  });

  it("/blogs/[id] へのリンクになっている", () => {
    render(<BlogCard blog={mockBlog} />);
    const link = screen.getByRole("link");
    // href が /blogs/{id} になっていることを確認
    expect(link).toHaveAttribute("href", "/blogs/blog-test-1");
  });
});
