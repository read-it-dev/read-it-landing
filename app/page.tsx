import Hero from "@/components/Hero";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import DownloadCTA from "@/components/DownloadCTA";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MobileApplication",
  name: "Readit",
  alternateName: "리드잇",
  description:
    "내 수준과 단어장에 맞춘 영어 원서를 AI가 생성해주는 학습 앱. 망각곡선 기반 자동 복습 시스템 제공.",
  applicationCategory: "EducationalApplication",
  operatingSystem: "iOS",
  inLanguage: "ko",
  installUrl:
    "https://apps.apple.com/kr/app/%EB%A6%AC%EB%93%9C%EC%9E%87-ai-%EB%A7%9E%EC%B6%A4%ED%98%95-%EC%98%81%EC%96%B4-%ED%95%99%EC%8A%B5/id6754702442",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "KRW",
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <Features />
      <HowItWorks />
      <DownloadCTA />
    </>
  );
}
