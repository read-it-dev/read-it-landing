import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL("https://readit-english.com"),
  title: {
    default: "Readit - 내게 꼭 맞는 AI 영어 원서 학습",
    template: "%s | Readit",
  },
  description: "내 수준과 단어장에 맞춘 영어 원서를 AI가 생성해줍니다. 매일 꾸준히 읽고, 최적의 타이밍에 복습하세요.",
  keywords: ["영어학습", "원서읽기", "AI영어", "단어장", "망각곡선", "리드잇", "Readit"],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Readit (리드잇) - 내게 꼭 맞는 AI 영어 원서 학습",
    description: "내 영어 난이도에 맞춘 원서로 학습하세요. 내 단어장 기반 생성 및 자동 복습 시스템 제공.",
    url: "/",
    siteName: "Readit",
    // TODO: 1200×630 전용 OG 이미지로 교체. 현재는 hero.png 임시 사용.
    images: [
      {
        url: "/img/hero.png",
        width: 616,
        height: 672,
        alt: "Readit App Preview",
      },
    ],
    locale: "ko_KR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fdfdfd" },
    { media: "(prefers-color-scheme: dark)", color: "#050e14" },
  ],
};

import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="scroll-smooth">
      <body className={`${inter.variable} antialiased min-h-screen flex flex-col`}>
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
