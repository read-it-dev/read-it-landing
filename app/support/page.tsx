import type { Metadata } from "next";
import Link from "next/link";
import { FAQList } from "@/components/FAQ";

export const metadata: Metadata = {
  title: "고객 지원",
  description: "Readit 서비스 이용 중 궁금한 점이나 문의 사항을 남겨주세요. 빠르게 답변드립니다.",
  alternates: { canonical: "/support" },
  openGraph: { url: "/support", title: "고객 지원 | Readit" },
};

export default function SupportPage() {
  return (
    <div className="container mx-auto px-6 py-32 max-w-2xl">
      <h1 className="text-3xl font-bold mb-4 text-foreground">고객 지원 및 문의</h1>
      <p className="text-foreground/70 mb-12">
        Readit 서비스 이용 중 불편한 점이나 궁금한 사항이 있으신가요?<br />
        언제든지 문의 남겨주시면 빠르게 답변해 드리겠습니다.
      </p>

      <h2 className="text-xl font-bold mb-6">자주 묻는 질문</h2>
      <FAQList />
      <p className="mt-6 mb-16 text-sm text-foreground/60">
        계정 삭제를 원하시면 <Link href="/account-deletion" className="text-primary hover:underline">회원탈퇴 / 계정삭제 안내</Link>를 확인해주세요.
      </p>

      <h2 className="text-xl font-bold mb-6">1:1 문의하기</h2>
      <form className="bg-secondary border border-foreground/10 rounded-xl p-6">
        <div className="mb-4">
          <label htmlFor="support-name" className="block text-sm font-medium mb-2">이름</label>
          <input
            id="support-name"
            name="name"
            type="text"
            autoComplete="name"
            className="w-full px-4 py-2 rounded-lg border border-foreground/20 focus:outline-none focus:border-primary bg-background/50"
            placeholder="홍길동"
          />
        </div>
        <div className="mb-4">
          <label htmlFor="support-email" className="block text-sm font-medium mb-2">답변 받을 이메일</label>
          <input
            id="support-email"
            name="email"
            type="email"
            autoComplete="email"
            className="w-full px-4 py-2 rounded-lg border border-foreground/20 focus:outline-none focus:border-primary bg-background/50"
            placeholder="example@email.com"
          />
        </div>
        <div className="mb-6">
          <label htmlFor="support-message" className="block text-sm font-medium mb-2">문의 내용</label>
          <textarea
            id="support-message"
            name="message"
            className="w-full px-4 py-2 rounded-lg border border-foreground/20 focus:outline-none focus:border-primary resize-none h-32 bg-background/50"
            placeholder="문의하실 내용을 상세히 적어주세요."
          />
        </div>
        <button type="submit" className="w-full py-3 bg-foreground text-background font-bold rounded-lg hover:bg-foreground/90 transition-colors">
          문의 보내기
        </button>
      </form>

      <div className="mt-8 text-sm text-foreground/60 p-4 bg-background rounded-lg border border-foreground/5">
        <strong>이메일 직접 문의:</strong> <a href="mailto:readit.dev@gmail.com" className="text-primary hover:underline">readit.dev@gmail.com</a><br />
        * 운영시간: 평일 10:00 - 18:00 (주말 및 공휴일 휴무)
      </div>
    </div>
  );
}
