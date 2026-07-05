import { MetadataRoute } from "next";
import { NICHES } from "@/lib/niches";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://scriptgeneratorinstant.vercel.app/";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    { url: SITE_URL,                                    priority: 1.0,  changeFrequency: "weekly"  as const },
    { url: `${SITE_URL}/reel-script-generator`,         priority: 0.9,  changeFrequency: "weekly"  as const },
    { url: `${SITE_URL}/instagram-caption-generator`,   priority: 0.9,  changeFrequency: "weekly"  as const },
    { url: `${SITE_URL}/blog`,                          priority: 0.7,  changeFrequency: "daily"   as const },
  ];

  const nichePages = NICHES.map((n) => ({
    url: `${SITE_URL}/tools/${n.id}`,
    priority: 0.8,
    changeFrequency: "monthly" as const,
  }));

  return [
    ...staticPages.map((p) => ({ ...p, lastModified: new Date() })),
    ...nichePages.map((p) => ({ ...p, lastModified: new Date() })),
  ];
}
