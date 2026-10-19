import type { Metadata, Viewport } from "next";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";
import { Literata } from "next/font/google";

// 원서 예시 지면용 세리프. 첫 화면에 없으므로 preload 하지 않음
const literata = Literata({ subsets: ["latin"], variable: "--font-literata", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL("https://readit-english.com"),
  title: {
    default: "리드잇(Readit) - 수능·토익·오픽 단어로 만드는 AI 영어 원서",
    template: "%s | 리드잇 Readit",
  },
  description: "수능·토익·오픽 단어장과 내 영어 수준에 맞춰 AI가 영어 원서를 만들어주는 무료 앱. 망각곡선 기반 자동 복습으로 시험 단어를 오래 기억하세요.",
  keywords: ["수능 영어 단어", "토익 단어", "오픽", "영어 원서", "AI 영어", "영어 단어장", "망각곡선", "리드잇", "Readit"],
  openGraph: {
    title: "리드잇(Readit) - 수능·토익·오픽 단어로 만드는 AI 영어 원서",
    description: "시험 단어장과 내 영어 수준에 맞춘 AI 영어 원서. 망각곡선 기반 자동 복습 제공. 무료.",
    url: "/",
    siteName: "리드잇 Readit",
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
    <html lang="ko" className={`scroll-smooth ${literata.variable}`}>
      <body className="antialiased min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
