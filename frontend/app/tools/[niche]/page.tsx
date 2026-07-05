import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { NICHES, getNicheById } from "@/lib/niches";
import ScriptGenerator from "@/components/ScriptGenerator";
import { webAppSchema, breadcrumbSchema, faqSchema } from "@/lib/structured-data";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://reelscript.ai";

// Pre-generate all niche pages at build time
export function generateStaticParams() {
  return NICHES.map((n) => ({ niche: n.id }));
}

export function generateMetadata({ params }: { params: { niche: string } }): Metadata {
  const niche = getNicheById(params.niche);
  if (!niche) return {};
  return {
    title: niche.seoTitle,
    description: niche.seoDescription,
    keywords: [
      `reel script generator for ${niche.label.toLowerCase()}`,
      `${niche.label.toLowerCase()} reel script`,
      `${niche.label.toLowerCase()} instagram script`,
      ...niche.keywords.map((k) => `${k} reel script`),
    ],
    alternates: { canonical: `${SITE_URL}/tools/${niche.id}` },
    openGraph: {
      title: niche.seoTitle,
      description: niche.seoDescription,
      url: `${SITE_URL}/tools/${niche.id}`,
    },
  };
}

export default function NichePage({ params }: { params: { niche: string } }) {
  const niche = getNicheById(params.niche);
  if (!niche) notFound();

  const schemas = [
    webAppSchema(
      niche.seoTitle,
      niche.seoDescription,
      `${SITE_URL}/tools/${niche.id}`,
    ),
    breadcrumbSchema([
      { name: "Home",                url: SITE_URL },
      { name: "Tools",               url: `${SITE_URL}/tools` },
      { name: `${niche.label} Scripts`, url: `${SITE_URL}/tools/${niche.id}` },
    ]),
    faqSchema([
      {
        question: `How do I write a reel script for ${niche.label}?`,
        answer: `Enter a specific ${niche.label.toLowerCase()} topic below, select the ${niche.label} niche, choose your tone, and click generate. You'll get 3 ready-to-use scripts with hooks and CTAs.`,
      },
      {
        question: `What ${niche.label.toLowerCase()} topics work best for reels?`,
        answer: `High-performing topics in this niche include: ${niche.keywords.join(", ")}. Be specific — "5 ${niche.keywords[0]} tips for beginners" performs better than just "${niche.keywords[0]}".`,
      },
    ]),
  ];

  const otherNiches = NICHES.filter((n) => n.id !== niche.id).slice(0, 6);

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
            <li>Tools</li>
            <li>{niche.label}</li>
          </ol>
        </nav>

        <header>
          <h1>
            {niche.icon} {niche.label} Reel Script Generator
          </h1>
          <p>{niche.seoDescription}</p>
        </header>

        {/* Keyword ideas for the niche */}
        <section>
          <h2>Popular {niche.label} Topics for Reels</h2>
          <ul>
            {niche.keywords.map((k) => (
              <li key={k}>{k}</li>
            ))}
          </ul>
        </section>

        {/* Tool — pre-filled with this niche */}
        <section>
          <h2>Generate Your {niche.label} Reel Script</h2>
          <ScriptGenerator defaultNiche={niche.id} />
        </section>

        {/* Internal links to other niches */}
        <section>
          <h2>Reel Scripts for Other Niches</h2>
          <ul>
            {otherNiches.map((n) => (
              <li key={n.id}>
                <Link href={`/tools/${n.id}`}>
                  {n.icon} {n.label} Reel Scripts
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/">View All Niches →</Link>
        </section>
      </main>
    </>
  );
}
