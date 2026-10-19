import type { MetadataRoute } from "next";

const SITE_URL = "https://readit-english.com";

// lastModified는 해당 페이지 내용을 실제로 바꿨을 때만 갱신
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, lastModified: "2026-10-19" },
    { url: `${SITE_URL}/support`, lastModified: "2026-10-19" },
    { url: `${SITE_URL}/terms`, lastModified: "2026-05-03" },
    { url: `${SITE_URL}/privacy`, lastModified: "2026-05-03" },
  ];
}
