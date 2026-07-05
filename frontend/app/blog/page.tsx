import type { Metadata } from "next";
import Link from "next/link";
import { BLOG_POSTS } from "@/lib/blog";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://reelscript.ai";

export const metadata: Metadata = {
  title: "Instagram Reels Tips & Tricks — Blog",
  description:
    "Learn how to grow on Instagram with reel scripts, caption tips, hashtag strategies, and content ideas for Indian creators.",
  alternates: { canonical: `${SITE_URL}/blog` },
};

export default function BlogPage() {
  return (
    <main>
      <header>
        <h1>Instagram Reels Tips for Creators</h1>
        <p>Guides on reel scripts, captions, hashtags, and growing on Instagram in India.</p>
      </header>

      <section>
        {BLOG_POSTS.map((post) => (
          <article key={post.slug}>
            <h2>
              <Link href={`/blog/${post.slug}`}>{post.title}</Link>
            </h2>
            <p>{post.excerpt}</p>
            <time dateTime={post.date}>{post.date}</time>
            <Link href={`/blog/${post.slug}`}>Read More →</Link>
          </article>
        ))}
      </section>
    </main>
  );
}
