const express = require("express");
const router  = express.Router();

const NICHES = [
  { id: "fitness",       label: "Fitness & Health",      icon: "💪", keywords: ["workout", "gym", "diet", "weight loss", "yoga"] },
  { id: "finance",       label: "Personal Finance",       icon: "💰", keywords: ["savings", "investment", "money", "stocks", "budget"] },
  { id: "tech",          label: "Tech & Coding",          icon: "💻", keywords: ["programming", "developer", "software", "ai", "tools"] },
  { id: "education",     label: "Education & Study",      icon: "📚", keywords: ["study tips", "exam", "students", "learning", "college"] },
  { id: "food",          label: "Food & Recipes",         icon: "🍳", keywords: ["recipe", "cooking", "food", "restaurant", "kitchen"] },
  { id: "travel",        label: "Travel",                 icon: "✈️", keywords: ["travel", "trip", "destination", "india", "adventure"] },
  { id: "fashion",       label: "Fashion & Style",        icon: "👗", keywords: ["outfit", "style", "fashion", "clothes", "look"] },
  { id: "motivation",    label: "Motivation & Mindset",   icon: "🔥", keywords: ["motivation", "success", "mindset", "goals", "hustle"] },
  { id: "business",      label: "Business & Startup",     icon: "🚀", keywords: ["startup", "entrepreneur", "business", "marketing", "sales"] },
  { id: "beauty",        label: "Beauty & Skincare",      icon: "✨", keywords: ["skincare", "makeup", "beauty", "routine", "glow"] },
  { id: "gaming",        label: "Gaming",                 icon: "🎮", keywords: ["gaming", "game", "esports", "stream", "pubg"] },
  { id: "relationship",  label: "Relationship & Life",    icon: "❤️", keywords: ["relationship", "dating", "life", "advice", "couples"] },
];

const TONES = [
  { id: "educational",  label: "Educational"  },
  { id: "entertaining", label: "Entertaining" },
  { id: "motivational", label: "Motivational" },
  { id: "storytelling", label: "Storytelling" },
  { id: "controversial", label: "Controversial / Hot take" },
  { id: "howto",        label: "How-to / Tutorial" },
];

const LANGUAGES = [
  { id: "english", label: "English"  },
  { id: "hindi",   label: "Hinglish (Hindi + English)" },
];

// GET /api/niches
router.get("/", (req, res) => {
  res.json({ niches: NICHES, tones: TONES, languages: LANGUAGES });
});

module.exports = router;
