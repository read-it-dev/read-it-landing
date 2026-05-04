"use client";

import { motion } from "framer-motion";
import { BookOpen, Brain, Sparkles, Target, Zap } from "lucide-react";

export default function Features() {
  return (
    <section id="features" className="py-32 bg-background relative">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-foreground">
            완전히 새로운 방식의 <br />
            원서 읽기 경험.
          </h2>
          <p className="text-foreground/60 text-xl font-medium tracking-tight">
            단순히 읽는 것을 넘어, 완전히 내 것으로 만듭니다.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {/* Feature 1 (Large) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="md:col-span-2 bg-secondary rounded-[2.5rem] p-10 md:p-14 overflow-hidden relative group"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/10 transition-colors duration-500" />
            <Sparkles className="w-10 h-10 text-primary mb-6" />
            <h3 className="text-3xl font-bold mb-4 text-foreground tracking-tight">나의 레벨에 맞춘 원서</h3>
            <p className="text-foreground/60 text-lg leading-relaxed max-w-md">
              너무 어렵지도, 너무 쉽지도 않은 딱 내 실력에 맞는 영어 문장으로 구성된 원서를 AI가 실시간으로 생성합니다.
            </p>
          </motion.div>

          {/* Feature 2 (Small) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-secondary rounded-[2.5rem] p-10 flex flex-col justify-between"
          >
            <BookOpen className="w-10 h-10 text-primary mb-6" />
            <div>
              <h3 className="text-2xl font-bold mb-3 text-foreground tracking-tight">내 단어장 기반</h3>
              <p className="text-foreground/60 leading-relaxed">
                내가 외우고 싶은 단어들이 핵심 내용으로 등장하여 몰입도를 높입니다.
              </p>
            </div>
          </motion.div>

          {/* Feature 3 (Small) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-secondary rounded-[2.5rem] p-10 flex flex-col justify-between"
          >
            <Brain className="w-10 h-10 text-primary mb-6" />
            <div>
              <h3 className="text-2xl font-bold mb-3 text-foreground tracking-tight">자동 복습 시스템</h3>
              <p className="text-foreground/60 leading-relaxed">
                망각 주기에 맞춰, 이전 단어가 다음 이야기의 주요 소재로 다시 등장합니다.
              </p>
            </div>
          </motion.div>

          {/* Feature 4 (Large) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="md:col-span-2 bg-primary text-white rounded-[2.5rem] p-10 md:p-14 flex flex-col md:flex-row gap-10 items-center overflow-hidden relative"
          >
            <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-sky-400/20 to-transparent" />
            <div className="flex-1 relative z-10">
              <Zap className="w-10 h-10 text-sky-300 mb-6" />
              <h3 className="text-3xl font-bold mb-4 tracking-tight text-white">매일 10분, 놀라운 변화</h3>
              <p className="text-white/80 text-lg leading-relaxed">
                사전을 찾을 필요 없이 문맥 속에서 단어의 뜻을 자연스럽게 유추하며, 
                진짜 내 실력이 되는 영어를 경험해보세요.
              </p>
            </div>
            <div className="flex-1 w-full md:w-auto flex justify-center relative z-10">
              <div className="w-full max-w-[240px] aspect-square rounded-full border border-white/20 flex items-center justify-center p-8 bg-white/5 backdrop-blur-sm">
                <Target className="w-full h-full text-sky-300/50" strokeWidth={1} />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
