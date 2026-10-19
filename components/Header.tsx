import Link from "next/link";
import Image from "next/image";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/70 backdrop-blur-xl border-b border-foreground/5">
      <div className="container mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-8 h-8 rounded-lg overflow-hidden shadow-sm group-hover:scale-105 transition-transform duration-300">
            <Image 
              src="/img/app-icon.png" 
              alt="" sizes="32px" 
              fill 
              className="object-cover"
            />
          </div>
          <span className="font-bold text-xl tracking-tight text-foreground">Readit</span>
        </Link>
        <nav className="hidden md:flex gap-8 text-sm font-medium text-foreground/70">
          <Link href="/#exams" className="hover:text-foreground transition-colors">시험별 예시</Link>
          <Link href="/#how-it-works" className="hover:text-foreground transition-colors">이용 방법</Link>
          <Link href="/#faq" className="hover:text-foreground transition-colors">자주 묻는 질문</Link>
        </nav>
        <div className="flex gap-4">
          <Link 
            href="/#download" 
            className="inline-flex items-center min-h-12 bg-foreground text-background px-5 rounded-full text-sm font-semibold hover:opacity-85 transition-opacity"
          >
            앱 다운로드
          </Link>
        </div>
      </div>
    </header>
  );
}
