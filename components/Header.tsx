import Link from "next/link";
import Image from "next/image";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/70 backdrop-blur-xl border-b border-foreground/5">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-8 h-8 rounded-lg overflow-hidden shadow-sm group-hover:scale-105 transition-transform duration-300">
            <Image 
              src="/img/app-icon.png" 
              alt="Readit Logo" 
              fill 
              className="object-cover"
            />
          </div>
          <span className="font-bold text-xl tracking-tight text-foreground">Readit</span>
        </Link>
        <nav className="hidden md:flex gap-8 text-sm font-medium text-foreground/70">
          <Link href="#features" className="hover:text-foreground transition-colors">기능 소개</Link>
          <Link href="#how-it-works" className="hover:text-foreground transition-colors">이용 방법</Link>
        </nav>
        <div className="flex gap-4">
          <Link 
            href="#download" 
            className="bg-primary text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-primary/90 hover:scale-105 transition-all duration-300 shadow-sm shadow-primary/20"
          >
            앱 다운로드
          </Link>
        </div>
      </div>
    </header>
  );
}
