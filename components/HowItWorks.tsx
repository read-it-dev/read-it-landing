const steps = [
  {
    title: "시험 단어장과 난이도 선택",
    description: "수능·토익·오픽 등 준비하는 시험의 단어장과 현재 나의 영어 실력을 고릅니다.",
  },
  {
    title: "AI가 나만의 원서 생성",
    description: "고른 단어가 들어간 이야기를, 너무 어렵지도 쉽지도 않은 내 수준의 문장으로 바로 만듭니다.",
  },
  {
    title: "문맥 속에서 읽기",
    description: "사전을 찾는 대신 문맥으로 뜻을 짐작하며 읽고, 모르는 단어는 눌러서 바로 확인합니다.",
  },
  {
    title: "망각곡선 기반 복습",
    description: "망각곡선 연구를 바탕으로 한 주기에 맞춰, 잊어버릴 때쯤 단어가 다음 이야기에 다시 등장합니다.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 md:py-28 bg-background">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="max-w-2xl mb-14">
          <p className="text-sm font-semibold text-primary mb-3">이용 방법</p>
          <h2 className="text-3xl md:text-[2.6rem] font-bold leading-tight tracking-tight text-foreground">
            리드잇 사용법, 4단계
          </h2>
        </div>

        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
          {steps.map((step, index) => (
            <li key={step.title} className="border-t-2 border-foreground/10 pt-6">
              <span className="block text-sm font-bold text-primary tabular-nums mb-4">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="text-xl font-bold mb-3 text-foreground tracking-tight">{step.title}</h3>
              <p className="text-foreground/70 leading-relaxed">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
