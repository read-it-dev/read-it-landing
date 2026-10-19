import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Exams from "@/components/Exams";
import HowItWorks from "@/components/HowItWorks";
import FAQ from "@/components/FAQ";
import DownloadCTA from "@/components/DownloadCTA";
import { APP_STORE_URL, PLAY_STORE_URL } from "@/components/StoreBadges";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const SITE_URL = "https://readit-english.com";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Readit",
      alternateName: "리드잇",
      url: SITE_URL,
      logo: `${SITE_URL}/img/app-icon.png`,
      email: "readit.dev@gmail.com",
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "리드잇 Readit",
      inLanguage: "ko",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "MobileApplication",
      "@id": `${SITE_URL}/#app`,
      name: "Readit",
      alternateName: "리드잇",
      description:
        "수능·토익·오픽 단어장과 내 영어 수준에 맞춰 AI가 영어 원서를 생성해주는 학습 앱. 망각곡선 기반 자동 복습 시스템 제공.",
      url: SITE_URL,
      image: `${SITE_URL}/img/hero.png`,
      applicationCategory: "EducationalApplication",
      operatingSystem: "iOS, Android",
      inLanguage: "ko",
      installUrl: [APP_STORE_URL, PLAY_STORE_URL],
      publisher: { "@id": `${SITE_URL}/#organization` },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "KRW",
      },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <Exams />
      <HowItWorks />
      <FAQ />
      <DownloadCTA />
    </>
  );
}
