import Link from "next/link";

const faqs = [
  {
    q: "리드잇은 어떤 앱인가요?",
    a: "리드잇(Readit)은 내 영어 수준과 단어장에 맞춰 AI가 영어 원서(짧은 이야기)를 만들어주는 학습 앱입니다. 외우고 싶은 단어가 이야기 속에 등장하고, 망각곡선에 맞춰 다음 이야기에 다시 나와 단어를 오래 기억할 수 있습니다.",
  },
  {
    q: "리드잇은 무료인가요?",
    a: "네. 현재 리드잇은 App Store와 Google Play에서 무료로 이용할 수 있습니다.",
  },
  {
    q: "어떤 시험을 준비할 수 있나요?",
    a: "수능, 토익, 오픽 등 시험 대비용 단어장을 제공합니다. 준비하는 시험의 단어장을 선택하면 그 단어들로 원서가 만들어집니다.",
  },
  {
    q: "오픽(OPIc) 준비에도 도움이 되나요?",
    a: "오픽은 말하기 시험이지만, 답변에 쓸 표현을 알고 있어야 말할 수 있습니다. 리드잇은 오픽 단어장의 표현을 이야기 속 문장으로 반복해서 보여주기 때문에, 표현이 어떤 상황에서 쓰이는지 익히는 데 도움이 됩니다. 실제 말하기 연습과 함께 활용하는 것을 추천합니다.",
  },
  {
    q: "복습은 어떻게 이루어지나요?",
    a: "망각곡선 연구를 바탕으로 복습 주기를 설정했습니다. 단어를 잊어버릴 때쯤 다음 이야기에 다시 등장하도록 해, 따로 복습하지 않아도 읽는 동안 장기 기억으로 이어지도록 돕습니다.",
  },
  {
    q: "영어 실력이 부족해도 읽을 수 있나요?",
    a: "네. 시작할 때 현재 영어 실력을 선택하면, AI가 그 수준에 맞는 문장으로 원서를 만듭니다. 너무 어렵지도 쉽지도 않은 난이도로 읽을 수 있습니다.",
  },
  {
    q: "어떤 기기에서 사용할 수 있나요?",
    a: "iPhone(App Store)과 Android(Google Play)에서 모두 사용할 수 있습니다.",
  },
];

export function FAQList() {
  return (
    <div className="divide-y divide-foreground/10 border-y border-foreground/10">
      {faqs.map(({ q, a }) => (
        <details key={q} className="group py-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-foreground">
            <h3>{q}</h3>
            <span className="text-2xl text-foreground/40 transition-transform group-open:rotate-45" aria-hidden="true">+</span>
          </summary>
          <p className="mt-4 text-foreground/75 leading-relaxed">{a}</p>
        </details>
      ))}
    </div>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="py-24 md:py-28 bg-secondary/60">
      <div className="container mx-auto px-6 max-w-6xl grid md:grid-cols-[1fr_2fr] gap-10 md:gap-16">
        <div>
          <p className="text-sm font-semibold text-primary mb-3">FAQ</p>
          <h2 className="text-3xl md:text-[2.6rem] font-bold leading-tight tracking-tight mb-5 text-foreground">
            자주 묻는 질문
          </h2>
          <p className="text-foreground/70 leading-relaxed">
            더 궁금한 점은{" "}
            <Link href="/support" className="text-primary font-semibold underline underline-offset-4">고객 지원</Link>
            으로 문의해주세요.
          </p>
        </div>
        <FAQList />
      </div>
    </section>
  );
}
