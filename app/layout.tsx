// ============================================================
// ルートレイアウト
// ============================================================
// app/ 配下の全ページに自動的に適用される共通レイアウト。
// Header と Footer をここに置くことで、各ページファイルに
// 繰り返し書く必要がなくなる。
// ============================================================

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "My Tech Blog",
  description: "Qiitaとmicroのブログ記事を紹介するテックブログ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* 全ページ共通ヘッダー */}
        <Header />
        {/* 各ページのコンテンツが展開される */}
        {children}
        {/* 全ページ共通フッター */}
        <Footer />
      </body>
    </html>
  );
}
