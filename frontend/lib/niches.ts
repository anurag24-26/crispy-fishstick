export interface Niche {
  id: string;
  label: string;
  icon: string;
  keywords: string[];
  description: string;
  seoTitle: string;
  seoDescription: string;
}

export const NICHES: Niche[] = [
  {
    id: "fitness",
    label: "Fitness & Health",
    icon: "💪",
    keywords: ["workout", "gym", "diet", "weight loss", "yoga"],
    description: "Generate reel scripts for fitness, gym, diet, and health content.",
    seoTitle: "Reel Script Generator for Fitness & Health Creators",
    seoDescription:
      "Free AI reel script generator for fitness creators. Generate viral workout scripts, diet tips, and health reels in seconds.",
  },
  {
    id: "finance",
    label: "Personal Finance",
    icon: "💰",
    keywords: ["savings", "investment", "money", "stocks", "budget"],
    description: "Scripts for personal finance, investing, and money management content.",
    seoTitle: "Reel Script Generator for Finance & Money Content",
    seoDescription:
      "Create viral reel scripts about personal finance, investing, and money tips. Free AI tool for finance creators.",
  },
  {
    id: "tech",
    label: "Tech & Coding",
    icon: "💻",
    keywords: ["programming", "developer", "software", "AI tools", "coding tips"],
    description: "Scripts for tech, coding, software, and developer content.",
    seoTitle: "Reel Script Generator for Tech & Coding Content",
    seoDescription:
      "Generate viral reel scripts about programming, tech tools, and coding tips. Free AI tool for developer creators.",
  },
  {
    id: "education",
    label: "Education & Study",
    icon: "📚",
    keywords: ["study tips", "exam", "students", "learning hacks", "college"],
    description: "Scripts for educational content, study tips, and student life.",
    seoTitle: "Reel Script Generator for Education & Study Creators",
    seoDescription:
      "AI reel script generator for student and education creators. Generate exam tips, study hacks, and learning reels.",
  },
  {
    id: "food",
    label: "Food & Recipes",
    icon: "🍳",
    keywords: ["recipe", "cooking", "food review", "restaurant", "kitchen hacks"],
    description: "Scripts for food, recipe, cooking, and restaurant content.",
    seoTitle: "Reel Script Generator for Food & Recipe Creators",
    seoDescription:
      "Create viral food reel scripts and cooking content with AI. Free generator for food bloggers and chefs.",
  },
  {
    id: "travel",
    label: "Travel",
    icon: "✈️",
    keywords: ["travel", "trip", "destination", "india travel", "budget travel"],
    description: "Scripts for travel, destination, and adventure content.",
    seoTitle: "Reel Script Generator for Travel Creators",
    seoDescription:
      "Generate viral travel reel scripts for Instagram. AI-powered tool for travel bloggers covering India and beyond.",
  },
  {
    id: "fashion",
    label: "Fashion & Style",
    icon: "👗",
    keywords: ["outfit", "style tips", "fashion haul", "OOTD", "ethnic wear"],
    description: "Scripts for fashion, style, and clothing content.",
    seoTitle: "Reel Script Generator for Fashion & Style Creators",
    seoDescription:
      "Create viral fashion reel scripts with AI. Free generator for style creators and fashion influencers.",
  },
  {
    id: "motivation",
    label: "Motivation & Mindset",
    icon: "🔥",
    keywords: ["motivation", "success mindset", "goals", "discipline", "self improvement"],
    description: "Scripts for motivational, mindset, and self-improvement content.",
    seoTitle: "Reel Script Generator for Motivational Content",
    seoDescription:
      "Generate powerful motivational reel scripts with AI. Free tool for mindset and self-improvement creators.",
  },
  {
    id: "business",
    label: "Business & Startup",
    icon: "🚀",
    keywords: ["startup", "entrepreneurship", "business tips", "marketing", "side hustle"],
    description: "Scripts for business, startup, and entrepreneurship content.",
    seoTitle: "Reel Script Generator for Business & Startup Creators",
    seoDescription:
      "AI reel script generator for business creators. Generate startup, marketing, and entrepreneurship scripts.",
  },
  {
    id: "beauty",
    label: "Beauty & Skincare",
    icon: "✨",
    keywords: ["skincare routine", "makeup tutorial", "beauty tips", "glow up", "hair care"],
    description: "Scripts for beauty, skincare, and makeup content.",
    seoTitle: "Reel Script Generator for Beauty & Skincare Creators",
    seoDescription:
      "Generate viral beauty and skincare reel scripts with AI. Free tool for beauty bloggers and makeup artists.",
  },
  {
    id: "gaming",
    label: "Gaming",
    icon: "🎮",
    keywords: ["gaming tips", "BGMI", "esports", "game review", "gaming setup"],
    description: "Scripts for gaming, esports, and gaming lifestyle content.",
    seoTitle: "Reel Script Generator for Gaming Creators",
    seoDescription:
      "Create viral gaming reel scripts with AI. Free generator for Indian gaming creators and streamers.",
  },
];

export function getNicheById(id: string): Niche | undefined {
  return NICHES.find((n) => n.id === id);
}
