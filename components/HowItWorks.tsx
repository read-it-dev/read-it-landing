"use client";

import { motion } from "framer-motion";

const steps = [
  {
    num: "01",
    title: "단어장 및 난이도 선택",
    description: "학습하고 싶은 단어장과 현재 나의 영어 실력을 선택합니다.",
  },
  {
    num: "02",
    title: "나만의 원서 생성",
    description: "AI가 선택한 단어들을 활용하여 흥미로운 스토리의 원서를 즉시 만들어냅니다.",
  },
  {
    num: "03",
    title: "몰입해서 읽기",
    description: "사전을 찾을 필요 없이 문맥 속에서 단어의 뜻을 유추하며 읽어 내려갑니다.",
  },
  {
    num: "04",
    title: "자동 복습 시스템",
    description: "잊어버릴 때쯤 다음 스토리에 단어들이 다시 등장하여 장기 기억으로 전환됩니다.",
  }
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-foreground">
            간단하지만 확실한 <br />
            학습 흐름.
          </h2>
        </div>

        <div className="max-w-4xl mx-auto">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              className="flex flex-col md:flex-row gap-8 md:gap-16 items-start md:items-center py-12 border-b border-foreground/5 last:border-0"
            >
              <div className="text-6xl md:text-8xl font-black text-secondary flex-shrink-0">
                {step.num}
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4 text-foreground tracking-tight">{step.title}</h3>
                <p className="text-lg text-foreground/60 leading-relaxed max-w-xl">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
