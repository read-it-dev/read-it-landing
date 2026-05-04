"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden flex flex-col items-center">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[600px] bg-primary/5 rounded-full blur-[100px] -z-10" />
      
      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-[2.5rem] md:text-6xl lg:text-7xl font-extrabold leading-[1.1] tracking-tighter mb-6 text-foreground">
            세상에 단 하나뿐인 <br />
            <span className="bg-gradient-to-r from-primary to-sky-400 text-gradient">나만의 영어 원서.</span>
          </h1>
          <p className="text-xl md:text-2xl text-foreground/60 mb-10 max-w-2xl mx-auto font-medium tracking-tight">
            내가 외우고 싶은 단어들로 구성된 나만의 이야기.
            망각곡선 기반의 복습으로 읽다 보면 자연스럽게 습득됩니다.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
            <a
              href="https://apps.apple.com/kr/app/%EB%A6%AC%EB%93%9C%EC%9E%87-ai-%EB%A7%9E%EC%B6%A4%ED%98%95-%EC%98%81%EC%96%B4-%ED%95%99%EC%8A%B5/id6754702442"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="App Store에서 Readit 다운로드"
              className="inline-block hover:scale-105 transition-transform duration-300"
            >
              <Image
                src="/img/badges/app-store-black.svg"
                alt="App Store에서 다운로드"
                width={169}
                height={52}
                className="h-[52px] w-auto"
                priority
              />
            </a>

            <div className="relative inline-block" aria-disabled="true">
              <Image
                src="/img/badges/google-play.png"
                alt="Google Play에서 받기"
                width={134}
                height={52}
                className="h-[52px] w-auto opacity-50"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-background/40 backdrop-blur-sm rounded-lg font-bold text-foreground/80 text-sm tracking-tight">
                Coming Soon
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="relative max-w-5xl mx-auto w-full"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Hero Image / Mockup */}
          <div className="flex justify-center mt-12">
            <div className="relative w-full max-w-[616px] rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl border border-foreground/5 bg-secondary/20 p-2 md:p-6 backdrop-blur-sm">
              <Image 
                src="/img/hero.png" 
                alt="Readit App Preview" 
                width={616}
                height={672}
                className="w-full h-auto object-contain rounded-2xl md:rounded-3xl"
                priority
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
