import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#050b14] text-white/90 py-12">
      <div className="container mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <p className="text-2xl font-bold mb-4 text-white">리드잇 Readit</p>
            <p className="text-white/70 mb-4 max-w-sm">
              수능·토익·오픽 단어로 만드는 AI 영어 원서.<br />
              매일 꾸준히 읽고, 최적의 타이밍에 복습하세요.
            </p>
          </div>
          <div>
            <p className="font-semibold mb-4 text-white/90">법적 고지</p>
            <ul className="space-y-3 text-sm text-white/60">
              <li>
                <Link href="/terms" className="hover:text-white transition-colors">이용약관</Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-white transition-colors">개인정보처리방침</Link>
              </li>
              <li>
                <Link href="/account-deletion" className="hover:text-white transition-colors">회원탈퇴 / 계정삭제</Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="font-semibold mb-4 text-white/90">지원</p>
            <ul className="space-y-3 text-sm text-white/60">
              <li>
                <Link href="/support" className="hover:text-white transition-colors">고객 지원 및 문의</Link>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 text-xs text-white/60 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} Finale. All rights reserved.</p>
          <div className="flex gap-4">
            <span>문의: readit.dev@gmail.com</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
