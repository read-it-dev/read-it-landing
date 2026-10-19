import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "리드잇(Readit) - 수능·토익·오픽 단어로 만드는 AI 영어 원서";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const [font, icon] = await Promise.all([
    readFile(join(process.cwd(), "node_modules/pretendard/dist/public/static/Pretendard-Bold.otf")),
    readFile(join(process.cwd(), "public/img/app-icon.png"), "base64"),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #0D2636 0%, #164a6b 100%)",
          color: "white",
          fontFamily: "Pretendard",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <img src={`data:image/png;base64,${icon}`} alt="" width={96} height={96} style={{ borderRadius: 22 }} />
          <div style={{ fontSize: 52 }}>리드잇 Readit</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", marginTop: 48, fontSize: 68, lineHeight: 1.2 }}>
          <div>수능·토익·오픽 단어로</div>
          <div>AI가 만드는 나만의 영어 원서</div>
        </div>
        <div style={{ marginTop: 40, fontSize: 30, color: "rgba(255,255,255,0.7)" }}>
          망각곡선 자동 복습 · App Store / Google Play 무료
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Pretendard", data: font, weight: 700 }] }
  );
}
