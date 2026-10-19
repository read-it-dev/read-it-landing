"use client";

import { useState } from "react";

type Word = { en: string; ko: string; review: number };

// 예시 지면. 본문의 [단어]는 학습 단어로 형광펜 표시된다.
const exams: { id: string; label: string; note: string; title: string; passage: string; words: Word[] }[] = [
  {
    id: "suneung",
    label: "수능 영어",
    note: "수능 단어장의 어휘로 지문 같은 이야기를 만들어, 어휘력과 독해 속도를 함께 키웁니다.",
    title: "The Quiet Habit",
    passage:
      "Mina had always believed failure was [inevitable] for someone like her. But as she read a little more each night, she began to [perceive] small changes: sentences that once felt heavy now moved quickly. The hardest part was to [sustain] the habit. Her old belief, she realized, would [contradict] everything she had already proven to herself.",
    words: [
      { en: "inevitable", ko: "피할 수 없는", review: 1 },
      { en: "perceive", ko: "인지하다", review: 3 },
      { en: "sustain", ko: "유지하다", review: 2 },
      { en: "contradict", ko: "모순되다", review: 1 },
    ],
  },
  {
    id: "toeic",
    label: "토익",
    note: "토익 단어장의 어휘가 업무 상황의 문장으로 등장해, 리딩 파트에서 만날 단어를 문장째로 익힙니다.",
    title: "Before Friday",
    passage:
      "The client asked us to [postpone] the meeting until Friday, so the schedule is still [tentative]. Before then, Daniel needs to check the latest [invoice] and confirm that the company will [reimburse] his travel costs. If everything is in order, the contract can be signed next week.",
    words: [
      { en: "postpone", ko: "연기하다", review: 2 },
      { en: "tentative", ko: "잠정적인", review: 1 },
      { en: "invoice", ko: "청구서", review: 4 },
      { en: "reimburse", ko: "환급하다", review: 1 },
    ],
  },
  {
    id: "opic",
    label: "오픽",
    note: "오픽 답변처럼 일상을 묘사하는 이야기로, 말할 때 꺼내 쓸 표현을 문맥 속에서 익힙니다.",
    title: "My Neighborhood",
    passage:
      "My [commute] takes about thirty minutes, but I don't mind it. I live in a quiet [neighborhood] with a small café on the corner. It's a [cozy] place where I often stop on weekends. Last month, I made a [spontaneous] decision to take a pottery class there, and it became my favorite hobby.",
    words: [
      { en: "commute", ko: "통근, 출퇴근", review: 3 },
      { en: "neighborhood", ko: "동네", review: 1 },
      { en: "cozy", ko: "아늑한", review: 2 },
      { en: "spontaneous", ko: "즉흥적인", review: 1 },
    ],
  },
];

function Passage({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\[[^\]]+\])/).map((part, i) =>
        part.startsWith("[") ? (
          <mark key={i} className="mark-word text-inherit">{part.slice(1, -1)}</mark>
        ) : (
          part
        )
      )}
    </>
  );
}

export default function Exams() {
  const [active, setActive] = useState(exams[1].id);

  return (
    <section id="exams" className="py-24 md:py-28 bg-secondary/60">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-primary mb-3">시험별 예시</p>
          <h2 className="text-3xl md:text-[2.6rem] font-bold leading-tight tracking-tight mb-5 text-foreground">
            단어장을 고르면, 이런 원서가 만들어져요
          </h2>
          <p className="text-lg text-foreground/75 leading-relaxed">
            수능·토익·오픽 단어장 속 단어가 내 수준에 맞는 영어 이야기에 들어갑니다.
            잊어버릴 때쯤에는 다음 이야기에 다시 등장해 복습됩니다.
          </p>
        </div>

        <div className="flex gap-2 mb-6" aria-label="시험 선택">
          {exams.map((exam) => (
            <button
              key={exam.id}
              type="button"
              aria-pressed={active === exam.id}
              aria-controls={`exam-${exam.id}`}
              onClick={() => setActive(exam.id)}
              className={`min-h-11 px-5 rounded-full text-sm font-semibold transition-colors ${
                active === exam.id
                  ? "bg-foreground text-background"
                  : "bg-background text-foreground/70 hover:text-foreground border border-foreground/10"
              }`}
            >
              {exam.label}
            </button>
          ))}
        </div>

        {exams.map((exam) => (
          <div key={exam.id} id={`exam-${exam.id}`} hidden={active !== exam.id}>
            <h3 className="sr-only">{exam.label} 단어장으로 만든 영어 원서 예시</h3>
            <p className="text-foreground/75 mb-6">{exam.note}</p>

            <div className="grid md:grid-cols-[1fr_300px] gap-6">
              <article className="bg-paper rounded-3xl border border-foreground/10 shadow-sm px-7 py-9 md:px-14 md:py-14">
                <p className="text-xs font-semibold tracking-wide text-foreground/50 mb-4">
                  {exam.label} 단어장 · 오늘의 이야기
                </p>
                <p className="font-serif text-2xl md:text-3xl font-semibold mb-6 text-foreground" lang="en">
                  {exam.title}
                </p>
                <p className="font-serif text-lg md:text-xl leading-[1.85] text-foreground/90" lang="en">
                  <Passage text={exam.passage} />
                </p>
              </article>

              <aside className="bg-background rounded-3xl border border-foreground/10 p-7">
                <div className="flex items-baseline justify-between mb-5">
                  <p className="text-sm font-bold text-foreground">이 이야기의 단어</p>
                  <p className="text-xs text-foreground/55">복습 회차</p>
                </div>
                <ul className="space-y-4">
                  {exam.words.map((w) => (
                    <li key={w.en} className="flex items-baseline justify-between gap-3">
                      <span>
                        <span className="font-serif font-semibold text-foreground" lang="en">{w.en}</span>
                        <span className="block text-sm text-foreground/65">{w.ko}</span>
                      </span>
                      <span className="shrink-0 text-xs font-semibold text-amber-700 dark:text-amber-300 bg-highlight rounded-full px-2.5 py-1">
                        {w.review}회차
                      </span>
                    </li>
                  ))}
                </ul>
              </aside>
            </div>
          </div>
        ))}

        <p className="mt-6 text-sm text-foreground/55">
          예시 화면입니다. 실제 이야기는 선택한 단어장과 난이도에 따라 AI가 새로 만듭니다.
        </p>
      </div>
    </section>
  );
}
