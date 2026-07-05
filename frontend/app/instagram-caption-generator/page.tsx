import type { Metadata } from "next";
import CaptionGenerator from "@/components/CaptionGenerator";
import { webAppSchema, faqSchema, breadcrumbSchema } from "@/lib/structured-data";
import Link from "next/link";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://reelscript.ai";

export const metadata: Metadata = {
  title: "Free Instagram Caption Generator — AI Captions with Hashtags",
  description:
    "Generate 5 Instagram captions with hashtags instantly. AI-powered caption generator for all niches. Get first line, body, engagement question, emojis, and 15-20 hashtags.",
  keywords: [
    "instagram caption generator",
    "caption generator for instagram",
    "instagram caption generator free",
    "ai caption generator instagram",
    "instagram caption with hashtags",
    "caption generator india",
    "instagram captions hindi",
    "best hashtags for instagram india",
  ],
  alternates: { canonical: `${SITE_URL}/instagram-caption-generator` },
  openGraph: {
    title: "Free Instagram Caption Generator — AI Captions with Hashtags",
    description: "Generate 5 Instagram captions with hashtags instantly. Free AI tool.",
    url: `${SITE_URL}/instagram-caption-generator`,
  },
};

const FAQS = [
  {
    question: "How do I write a good Instagram caption?",
    answer:
      "A good Instagram caption starts with a strong first line (visible before 'more'), followed by value or story, a question to encourage comments, and relevant hashtags.",
  },
  {
    question: "How many hashtags should I use on Instagram?",
    answer:
      "Instagram recommends 3-5 highly relevant hashtags, but many creators use 15-20 mixing high, medium, and niche tags. Our generator provides 15-20 hashtags optimised for reach.",
  },
  {
    question: "What are the best hashtags for Indian creators?",
    answer:
      "Mix niche-specific tags (#fitnessindia, #techindia) with broader tags (#reels, #instagram) and medium tags (100K-1M posts). Our generator handles this automatically based on your niche.",
  },
  {
    question: "Can I generate Hindi Instagram captions?",
    answer:
      "Yes, select Hinglish as the language to get captions that mix Hindi and English — the most natural style for Indian audiences.",
  },
  {
    question: "Is this caption generator free?",
    answer:
      "Yes, completely free. Generate up to 10 caption sets per hour with no signup required.",
  },
];

export default function CaptionGeneratorPage() {
  const schemas = [
    webAppSchema(
      "Instagram Caption Generator",
      "Free AI Instagram caption generator with hashtags. Get 5 caption variations for any niche.",
      `${SITE_URL}/instagram-caption-generator`,
    ),
    faqSchema(FAQS),
    breadcrumbSchema([
      { name: "Home",                     url: SITE_URL },
      { name: "Instagram Caption Generator", url: `${SITE_URL}/instagram-caption-generator` },
    ]),
  ];

  return (
    <>
      {schemas.map((s, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
        />
      ))}

      <main>
        <nav aria-label="Breadcrumb">
          <ol>
            <li><Link href="/">Home</Link></li>
            <li>Instagram Caption Generator</li>
          </ol>
        </nav>

        <header>
          <h1>Free Instagram Caption Generator</h1>
          <p>
            Generate 5 Instagram captions with hashtags instantly. Each caption includes a
            strong first line, body copy, an engagement question, emojis, and 15-20 hashtags.
          </p>
        </header>

        <CaptionGenerator />

        <section>
          <h2>What You Get with Each Caption</h2>
          <ul>
            <li><strong>First line</strong> — hooks readers before the "more" cutoff</li>
            <li><strong>Body copy</strong> — 2-4 lines of value or story</li>
            <li><strong>Engagement question</strong> — drives comments and saves</li>
            <li><strong>Emojis</strong> — relevant, not overdone</li>
            <li><strong>15-20 hashtags</strong> — mixed reach levels for discoverability</li>
          </ul>
        </section>

        <section>
          <h2>Frequently Asked Questions</h2>
          {FAQS.map((f, i) => (
            <div key={i}>
              <h3>{f.question}</h3>
              <p>{f.answer}</p>
            </div>
          ))}
        </section>

        <section>
          <h2>Also Try</h2>
          <Link href="/reel-script-generator">Reel Script Generator →</Link>
        </section>
      </main>
    </>
  );
}
