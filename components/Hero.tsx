import Image from "next/image";
import StoreBadges from "@/components/StoreBadges";

export default function Hero() {
  return (
    <section className="pt-28 pb-20 md:pt-36 md:pb-28">
      <div className="container mx-auto px-6 max-w-6xl grid md:grid-cols-[1.15fr_1fr] gap-14 md:gap-10 items-center">
        <div className="animate-rise text-center md:text-left">
          <p className="inline-block mb-6 px-3.5 py-1.5 rounded-full bg-secondary text-sm font-semibold text-foreground/75">
            수능 · 토익 · 오픽 시험 단어장 지원
          </p>
          <h1 className="text-[2.4rem] md:text-5xl lg:text-[3.6rem] font-extrabold leading-[1.15] tracking-tight mb-6 text-foreground">
            시험 단어로 <br className="sm:hidden" />
            AI가 만드는 <br />
            <span className="bg-gradient-to-r from-primary to-sky-500 text-gradient">나만의 영어 원서</span>
          </h1>
          <p className="text-lg md:text-xl text-foreground/75 leading-relaxed mb-10 max-w-xl mx-auto md:mx-0">
            리드잇(Readit)은 내 영어 수준과 시험 단어장에 맞춰 AI가 영어 원서를 만들어주는 무료 앱입니다.
            망각곡선 기반의 복습으로 읽다 보면 단어가 자연스럽게 기억됩니다.
          </p>
          <StoreBadges variant="dark" eager className="justify-center md:justify-start" />
          <p className="mt-5 text-sm text-foreground/55">무료 · iPhone · Android</p>
        </div>

        <div className="animate-rise flex justify-center md:justify-end">
          <Image
            src="/img/hero.png"
            alt="리드잇 앱 화면: AI가 생성한 영어 원서를 읽으며 단어 뜻을 확인하는 모습"
            width={616}
            height={672}
            sizes="(min-width: 768px) 480px, 100vw"
            className="w-full max-w-[480px] h-auto rounded-[2rem] shadow-2xl shadow-navy/15"
            loading="eager"
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  );
}
