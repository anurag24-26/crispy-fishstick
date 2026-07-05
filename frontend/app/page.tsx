import type { Metadata } from "next";
import Link from "next/link";
import { NICHES } from "@/lib/niches";
import { webAppSchema, faqSchema } from "@/lib/structured-data";

const SITE_URL  = process.env.NEXT_PUBLIC_SITE_URL  || "https://reelscript.ai";
const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME || "ReelScript AI";

export const metadata: Metadata = {
  title: `${SITE_NAME} — Free Reel Script & Instagram Caption Generator`,
  description:
    "Free AI-powered reel script generator and Instagram caption generator for Indian creators. Generate viral hooks, scripts, and captions for any niche instantly.",
  alternates: { canonical: SITE_URL },
};

const FAQS = [
  {
    question: "What is a reel script generator?",
    answer:
      "A reel script generator is an AI tool that creates ready-to-use scripts for Instagram Reels. It generates hooks, body content, and call-to-action for your video topic.",
  },
  {
    question: "Is this reel script generator free?",
    answer:
      "Yes! ReelScript AI is free to use. Generate up to 10 scripts per hour without signing up.",
  },
  {
    question: "Can I generate Hindi or Hinglish reel scripts?",
    answer:
      "Yes. Select Hinglish (Hindi + English) in the language option to get naturally mixed Hindi-English scripts popular among Indian creators.",
  },
  {
    question: "How do I use the Instagram caption generator?",
    answer:
      "Enter your topic, select your niche and tone, then click Generate Captions. You'll get 5 caption variations with hashtags ready to copy-paste.",
  },
  {
    question: "Which niches are supported?",
    answer:
      "We support 12 niches including Fitness, Finance, Tech, Education, Food, Travel, Fashion, Motivation, Business, Beauty, Gaming, and Relationship content.",
  },
];

export default function HomePage() {
  const appSchema  = webAppSchema(
    `${SITE_NAME} — Reel Script Generator`,
    "Free AI reel script and Instagram caption generator for Indian creators.",
    SITE_URL,
  );
  const faqSchemaData = faqSchema(FAQS);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchemaData) }}
      />

      <main>
        {/* Hero */}
        <section>
          <h1>Free Reel Script Generator &amp; Instagram Caption Generator</h1>
          <p>
            Generate viral reel scripts, hooks, and Instagram captions for any niche in seconds.
            Powered by AI. Built for Indian creators.
          </p>
          <div>
            <Link href="/reel-script-generator">Generate Reel Script →</Link>
            <Link href="/instagram-caption-generator">Generate Caption →</Link>
          </div>
        </section>

        {/* Quick stats for trust */}
        <section>
          <div>
            <strong>12+</strong>
            <span>Niches Supported</span>
          </div>
          <div>
            <strong>3</strong>
            <span>Script Variations per Generate</span>
          </div>
          <div>
            <strong>5</strong>
            <span>Caption Options per Generate</span>
          </div>
          <div>
            <strong>Free</strong>
            <span>No signup needed</span>
          </div>
        </section>

        {/* Main tools */}
        <section>
          <h2>AI Tools for Instagram Creators</h2>
          <div>
            <article>
              <h3>
                <Link href="/reel-script-generator">Reel Script Generator</Link>
              </h3>
              <p>
                Generate 3 ready-to-use reel scripts with viral hooks, structured body content, and
                strong CTAs. Supports English and Hinglish.
              </p>
              <ul>
                <li>3 script variations per topic</li>
                <li>Hook + Body + CTA structure</li>
                <li>12 niches · 6 tone options</li>
                <li>English &amp; Hinglish support</li>
              </ul>
              <Link href="/reel-script-generator">Try Reel Script Generator →</Link>
            </article>

            <article>
              <h3>
                <Link href="/instagram-caption-generator">Instagram Caption Generator</Link>
              </h3>
              <p>
                Get 5 Instagram captions with attention-grabbing first lines, body copy, engagement
                questions, emojis, and 15-20 relevant hashtags.
              </p>
              <ul>
                <li>5 caption variations per topic</li>
                <li>15-20 hashtags per caption</li>
                <li>Optimised first line for preview</li>
                <li>Engagement questions included</li>
              </ul>
              <Link href="/instagram-caption-generator">Try Caption Generator →</Link>
            </article>
          </div>
        </section>

        {/* Niche pages — internal links boost SEO */}
        <section>
          <h2>Reel Script Generator by Niche</h2>
          <p>Find scripts tailored to your content category</p>
          <ul>
            {NICHES.map((n) => (
              <li key={n.id}>
                <Link href={`/tools/${n.id}`}>
                  {n.icon} {n.label} Reel Scripts
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* How it works */}
        <section>
          <h2>How to Generate a Reel Script</h2>
          <ol>
            <li>
              <strong>Enter your topic</strong> — type what your reel is about (e.g. "5 tips to save money in college")
            </li>
            <li>
              <strong>Select your niche and tone</strong> — choose from 12 niches and 6 tone styles
            </li>
            <li>
              <strong>Choose language</strong> — English or Hinglish for Indian audiences
            </li>
            <li>
              <strong>Generate</strong> — get 3 script variations with hooks and CTAs instantly
            </li>
            <li>
              <strong>Copy and film</strong> — pick your favourite, film the reel, post it
            </li>
          </ol>
        </section>

        {/* FAQ — structured data already injected above */}
        <section>
          <h2>Frequently Asked Questions</h2>
          {FAQS.map((f, i) => (
            <div key={i}>
              <h3>{f.question}</h3>
              <p>{f.answer}</p>
            </div>
          ))}
        </section>

        {/* SEO content block */}
        <section>
          <h2>Why Indian Creators Need a Reel Script Generator</h2>
          <p>
            Creating consistent Instagram Reels is hard. Coming up with fresh ideas, writing
            engaging hooks, and structuring content that holds attention — all while posting
            multiple times a week — is exhausting. That&apos;s where an AI reel script generator
            changes everything.
          </p>
          <p>
            ReelScript AI is built specifically for Indian creators. Whether you make content in
            English or Hinglish, whether your niche is fitness, finance, tech, or food — you get
            scripts that match your audience and your style.
          </p>
          <p>
            Stop staring at a blank page. Enter your topic, hit generate, and have your script
            ready in under 10 seconds.
          </p>
        </section>
      </main>

      <footer>
        <nav>
          <Link href="/reel-script-generator">Reel Script Generator</Link>
          <Link href="/instagram-caption-generator">Caption Generator</Link>
          <Link href="/blog">Blog</Link>
        </nav>
        <p>© {new Date().getFullYear()} {SITE_NAME}. Free AI tools for Indian creators.</p>
      </footer>
    </>
  );
}
