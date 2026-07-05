export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  keywords: string[];
  content: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "how-to-write-viral-reel-script",
    title: "How to Write a Viral Reel Script (Step-by-Step Guide for Indian Creators)",
    excerpt:
      "Learn the exact framework used to write reel scripts that stop the scroll, hold attention, and drive follows. With examples for Indian niches.",
    date: "2024-07-01",
    keywords: [
      "how to write reel script",
      "viral reel script",
      "reel script format",
      "instagram reels script india",
    ],
    content: `
      <h2>Why Most Reels Fail in the First 3 Seconds</h2>
      <p>The average viewer decides whether to keep watching within 3 seconds. If your opening line does not create curiosity, shock, or immediate value, they scroll away. This is why the hook is the most important part of any reel script.</p>

      <h2>The 3-Part Reel Script Framework</h2>
      <h3>1. The Hook (0–3 seconds)</h3>
      <p>Your hook must do one of three things: create curiosity, make a bold claim, or ask a question the viewer cares about. Examples:</p>
      <ul>
        <li>"Nobody tells you this about saving money in your 20s"</li>
        <li>"I wasted 6 months learning the wrong programming language"</li>
        <li>"This one change tripled my Instagram reach in 30 days"</li>
      </ul>

      <h3>2. The Body (3–45 seconds)</h3>
      <p>Deliver the promised value. Use numbered lists, short sentences, and visual cues. Each point should take 5–10 seconds to say out loud. Do not pad — every second must earn its place.</p>

      <h3>3. The CTA (last 5 seconds)</h3>
      <p>Tell viewers exactly what to do: follow for more, save this for later, comment your answer below. Be specific. "Follow" performs better than "follow for more content like this" — keep it short.</p>

      <h2>Use a Reel Script Generator to Speed Up the Process</h2>
      <p>Manually writing scripts for every reel takes hours. A free <a href="/reel-script-generator">reel script generator</a> can give you 3 ready-to-use scripts in under 10 seconds. You still bring your personality and delivery — the AI handles the structure.</p>
    `,
  },
  {
    slug: "best-instagram-captions-india",
    title: "Best Instagram Captions for Indian Creators (With Hashtag Strategy)",
    excerpt:
      "A complete guide to writing Instagram captions that drive engagement, plus the right hashtag strategy for growing an Indian audience.",
    date: "2024-07-05",
    keywords: [
      "instagram captions india",
      "best instagram captions",
      "instagram hashtags india",
      "caption for instagram post",
    ],
    content: `
      <h2>Why Your Caption Matters More Than You Think</h2>
      <p>Instagram shows the first 1–2 lines of your caption before cutting off with "more". These lines determine whether someone reads the rest, and reading time signals to the algorithm that your content is engaging.</p>

      <h2>Caption Structure That Works</h2>
      <ol>
        <li><strong>First line</strong> — bold statement, question, or hook that makes them tap "more"</li>
        <li><strong>Body</strong> — 2–4 lines of value, story, or opinion</li>
        <li><strong>Question</strong> — one direct question to get comments ("What's your take?")</li>
        <li><strong>Hashtags</strong> — 15–20 tags after a few line breaks</li>
      </ol>

      <h2>Hashtag Strategy for India</h2>
      <p>Mix three types of hashtags:</p>
      <ul>
        <li><strong>High volume</strong> (1M+ posts): #reels #instagram #india — broad reach</li>
        <li><strong>Medium volume</strong> (100K–1M): #reelsindia #contentcreatorindia — targeted</li>
        <li><strong>Niche tags</strong> (under 100K): #techindia #mernstack — less competition, easier ranking</li>
      </ul>

      <h2>Generate Captions Instantly</h2>
      <p>Use the free <a href="/instagram-caption-generator">Instagram caption generator</a> to get 5 caption variations with hashtags for any topic in seconds.</p>
    `,
  },
  {
    slug: "reel-ideas-for-tech-creators",
    title: "50 Reel Ideas for Tech and Coding Creators on Instagram",
    excerpt:
      "Running out of content ideas? Here are 50 proven reel ideas for tech, coding, and developer creators — with hooks for each.",
    date: "2024-07-10",
    keywords: [
      "reel ideas for tech creators",
      "coding reel ideas",
      "tech instagram content ideas",
      "developer reel ideas india",
    ],
    content: `
      <h2>Why Tech Creators Struggle with Reel Ideas</h2>
      <p>Tech content is knowledge-dense. Translating complex topics into 30–60 second reels that non-technical viewers also enjoy is a real skill. The key is to focus on outcomes and stories, not syntax.</p>

      <h2>25 Educational Tech Reel Ideas</h2>
      <ol>
        <li>5 VS Code shortcuts that save 30 minutes a day</li>
        <li>How I went from 0 to first developer job in 8 months</li>
        <li>Free tools every developer needs to know</li>
        <li>The truth about placement packages in India</li>
        <li>React vs Vue — which should you learn first?</li>
        <li>What nobody tells you about working at a startup</li>
        <li>Git commands every developer uses daily</li>
        <li>5 AI tools that replaced my old workflow</li>
        <li>How much do developers actually earn in India?</li>
        <li>DSA vs development — what actually gets you hired</li>
      </ol>

      <h2>25 Opinion and Story-Based Ideas</h2>
      <ol>
        <li>Hot take: certificates don't matter, projects do</li>
        <li>My first day as a developer vs what I expected</li>
        <li>Why I left a ₹12 LPA job</li>
        <li>The biggest mistake I made learning to code</li>
        <li>Tech Twitter vs real tech world — the difference</li>
      </ol>

      <p>Generate full scripts for any of these ideas using the <a href="/tools/tech">Tech reel script generator</a>.</p>
    `,
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
