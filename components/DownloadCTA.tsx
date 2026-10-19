import StoreBadges from "@/components/StoreBadges";

export default function DownloadCTA() {
  return (
    <section id="download" className="py-24 md:py-28 bg-background">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="bg-navy rounded-[2rem] px-8 py-16 md:px-16 md:py-20 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-5 text-white tracking-tight leading-tight">
            오늘 첫 원서를 만들어 보세요
          </h2>
          <p className="text-lg md:text-xl text-white/75 mb-10 max-w-xl mx-auto leading-relaxed">
            수능·토익·오픽 단어장으로 만드는 나만의 영어 원서.
            리드잇은 iPhone과 Android에서 무료로 이용할 수 있습니다.
          </p>
          <StoreBadges variant="light" />
        </div>
      </div>
    </section>
  );
}
