import Image from "next/image";

export const APP_STORE_URL =
  "https://apps.apple.com/kr/app/%EB%A6%AC%EB%93%9C%EC%9E%87-ai-%EB%A7%9E%EC%B6%A4%ED%98%95-%EC%98%81%EC%96%B4-%ED%95%99%EC%8A%B5/id6754702442";
export const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.finale.readit";

const linkClass = "inline-block hover:scale-105 transition-transform duration-300";

export default function StoreBadges({ variant, eager = false, className = "justify-center" }: { variant: "dark" | "light"; eager?: boolean; className?: string }) {
  return (
    <div className={`flex flex-col sm:flex-row items-center gap-3 ${className}`}>
      <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
        <Image
          src={variant === "dark" ? "/img/badges/app-store-black.svg" : "/img/badges/app-store-white.svg"}
          alt="App Store에서 리드잇 다운로드"
          width={169}
          height={52}
          className="h-[52px] w-auto"
          loading={eager ? "eager" : "lazy"}
        />
      </a>
      <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
        <Image
          src="/img/badges/google-play.png"
          alt="Google Play에서 리드잇 다운로드"
          width={173}
          height={67}
          // PNG에 투명 여백이 있어 App Store 배지와 시각적 높이를 맞춤
          className="h-[67px] w-auto -my-[7.5px]"
          loading={eager ? "eager" : "lazy"}
        />
      </a>
    </div>
  );
}
