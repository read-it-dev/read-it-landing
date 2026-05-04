"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function DownloadCTA() {
  return (
    <section id="download" className="py-32 relative overflow-hidden bg-primary">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-sky-400/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-white/10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/3" />
      
      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-[2.5rem] md:text-6xl font-extrabold mb-6 text-white tracking-tighter leading-tight">
            지금 바로 시작하세요.
          </h2>
          <p className="text-xl md:text-2xl text-white/70 mb-12 max-w-xl mx-auto leading-relaxed tracking-tight">
            나만의 단어장으로 만드는 세상에 단 하나뿐인 영어 원서. 
            Readit과 함께 새로운 영어 학습을 경험해보세요.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://apps.apple.com/kr/app/%EB%A6%AC%EB%93%9C%EC%9E%87-ai-%EB%A7%9E%EC%B6%A4%ED%98%95-%EC%98%81%EC%96%B4-%ED%95%99%EC%8A%B5/id6754702442"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="App Store에서 Readit 다운로드"
              className="inline-block hover:scale-105 transition-transform duration-300"
            >
              <Image
                src="/img/badges/app-store-white.svg"
                alt="App Store에서 다운로드"
                width={169}
                height={52}
                className="h-[52px] w-auto"
              />
            </a>

            <div className="relative inline-block" aria-disabled="true">
              <Image
                src="/img/badges/google-play.png"
                alt="Google Play에서 받기"
                width={134}
                height={52}
                className="h-[52px] w-auto opacity-40"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-primary/70 backdrop-blur-md rounded-lg font-bold text-white text-sm tracking-tight">
                Coming Soon
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
