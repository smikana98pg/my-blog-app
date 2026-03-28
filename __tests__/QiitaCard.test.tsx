// ============================================================
// QiitaCard コンポーネントのユニットテスト
// ============================================================
// QiitaCard が受け取った props を正しく描画するかを検証する。
// テストライブラリ: Jest + React Testing Library
// ============================================================

import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import QiitaCard from "@/app/components/QiitaCard";
import { QiitaItem } from "@/app/lib/types";

// テスト用のモックデータ (実際の Qiita API レスポンスと同じ形式)
const mockItem: QiitaItem = {
  id: "test-1",
  title: "テスト記事タイトル",
  url: "https://qiita.com/test/items/1",
  created_at: "2025-01-10T10:00:00+09:00",
  tags: [{ name: "React" }, { name: "TypeScript" }],
  user: {
    id: "testuser",
    name: "Test User",
    profile_image_url: "https://avatars.githubusercontent.com/u/1?v=4",
  },
};

describe("QiitaCard", () => {
  it("タイトルが表示される", () => {
    render(<QiitaCard item={mockItem} />);
    // カード上段・下段の両方にタイトルが表示されるため getAllByText を使う
    const titles = screen.getAllByText("テスト記事タイトル");
    expect(titles.length).toBeGreaterThan(0);
  });

  it("Qiitaバッジが表示される", () => {
    render(<QiitaCard item={mockItem} />);
    // プラットフォーム識別用の緑バッジが存在することを確認
    expect(screen.getByText("Qiita")).toBeInTheDocument();
  });

  it("ユーザーIDが表示される", () => {
    render(<QiitaCard item={mockItem} />);
    // "@ユーザーID" 形式で表示されることを確認
    expect(screen.getByText("@testuser")).toBeInTheDocument();
  });

  it("外部リンク (url) に遷移する", () => {
    render(<QiitaCard item={mockItem} />);
    const link = screen.getByRole("link");
    // href に Qiita 記事の URL がセットされていることを確認
    expect(link).toHaveAttribute("href", "https://qiita.com/test/items/1");
  });

  it("target=_blank で外部タブで開く", () => {
    render(<QiitaCard item={mockItem} />);
    const link = screen.getByRole("link");
    // 外部リンクは新しいタブで開くことを確認
    expect(link).toHaveAttribute("target", "_blank");
  });
});
