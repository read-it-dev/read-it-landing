import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Readit - 내게 꼭 맞는 AI 영어 원서 학습",
    short_name: "Readit",
    description: "내 수준과 단어장에 맞춘 영어 원서를 AI가 생성해주는 학습 앱.",
    start_url: "/",
    display: "standalone",
    background_color: "#fdfdfd",
    theme_color: "#0D2636",
    lang: "ko",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
