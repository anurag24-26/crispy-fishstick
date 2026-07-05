import type { Metadata } from "next";
import ScriptGenerator from "@/components/ScriptGenerator";
import { webAppSchema, faqSchema, breadcrumbSchema } from "@/lib/structured-data";
import Link from "next/link";

const SITE_URL  = process.env.NEXT_PUBLIC_SITE_URL  || "https://reelscript.ai";

export const metadata: Metadata = {
  title: "Free Reel Script Generator — AI Scripts for Instagram Reels",
  description:
    "Generate 3 viral reel scripts instantly with AI. Enter your topic, choose your niche and tone, get hooks, body content, and CTAs. Free. No signup. Works for all niches.",
  keywords: [
    "reel script generator",
    "reel script generator free",
    "instagram reel script",
    "ai reel script",
    "reel script generator online",
    "free reel script",
    "instagram reels script ideas",
    "reel script generator india",
  ],
  alternates: { canonical: `${SITE_URL}/reel-script-generator` },
  openGraph: {
    title: "Free Reel Script Generator — AI Scripts for Instagram Reels",
    description: "Generate viral reel scripts in seconds. Free AI tool for Instagram creators.",
    url: `${SITE_URL}/reel-script-generator`,
  },
};

const FAQS = [
  {
    question: "How do I write a good reel script?",
    answer:
      "A good reel script has three parts: a strong hook in the first 3 seconds to stop scrolling, a clear body that delivers value, and a CTA (call to action) asking viewers to follow, comment, or save.",
  },
  {
    question: "What makes a good Instagram reel hook?",
    answer:
      "A good hook creates curiosity, makes a bold claim, or asks a question. Examples: 'Nobody tells you this about money', 'I wasted 2 years doing this', 'Stop doing this if you want to grow on Instagram'.",
  },
  {
    question: "How long should a reel script be?",
    answer:
      "For best performance, aim for 30-60 second reels. That's roughly 75-150 words when spoken at a natural pace. Our generator targets this range by default.",
  },
  {
    question: "Can I use these scripts in Hindi?",
    answer:
      "Select Hinglish as the language and get naturally mixed Hindi-English scripts that resonate with Indian audiences.",
  },
];

export default function ReelScriptGeneratorPage() {
  const schemas = [
    webAppSchema(
      "Reel Script Generator",
      "Free AI reel script generator. Generate viral hooks, body content, and CTAs for Instagram Reels.",
      `${SITE_URL}/reel-script-generator`,
    ),
    faqSchema(FAQS),
    breadcrumbSchema([
      { name: "Home", url: SITE_URL },
      { name: "Reel Script Generator", url: `${SITE_URL}/reel-script-generator` },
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
            <li>Reel Script Generator</li>
          </ol>
        </nav>

        <header>
          <h1>Free Reel Script Generator</h1>
          <p>
            Generate 3 AI-powered reel scripts with viral hooks, structured body content, and
            strong CTAs. Free. No signup required.
          </p>
        </header>

        {/* The interactive tool — client component */}
        <ScriptGenerator />

        {/* SEO content below the tool */}
        <section>
          <h2>How to Use the Reel Script Generator</h2>
          <ol>
            <li><strong>Enter your topic</strong> — be specific, e.g. "5 money mistakes students make"</li>
            <li><strong>Choose your niche</strong> — finance, fitness, tech, food, and 8 more</li>
            <li><strong>Select a tone</strong> — educational, entertaining, motivational, how-to, or controversial</li>
            <li><strong>Pick your language</strong> — English or Hinglish</li>
            <li><strong>Generate</strong> — get 3 full scripts in under 10 seconds</li>
          </ol>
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
          <Link href="/instagram-caption-generator">Instagram Caption Generator →</Link>
        </section>
      </main>
    </>
  );
}
