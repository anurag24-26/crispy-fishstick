const express  = require("express");
const router   = express.Router();
const { generateScript, generateCaptions, generateBoth } = require("../lib/gemini");
const { generateLimiter } = require("../middleware/rateLimiter");

function validate(req, res) {
  const { topic } = req.body;
  if (!topic || typeof topic !== "string" || topic.trim().length < 3) {
    res.status(400).json({ error: "topic is required and must be at least 3 characters." });
    return false;
  }
  if (topic.trim().length > 200) {
    res.status(400).json({ error: "topic must be under 200 characters." });
    return false;
  }
  return true;
}

// POST /api/generate/script
router.post("/script", generateLimiter, async (req, res) => {
  if (!validate(req, res)) return;
  try {
    const { topic, niche, tone, language } = req.body;
    const data = await generateScript({ topic: topic.trim(), niche, tone, language });
    res.json({ success: true, data });
  } catch (err) {
    console.error("Script generation error:", err.message);
    res.status(500).json({ error: "Failed to generate script. Please try again." });
  }
});

// POST /api/generate/caption
router.post("/caption", generateLimiter, async (req, res) => {
  if (!validate(req, res)) return;
  try {
    const { topic, niche, tone, language } = req.body;
    const data = await generateCaptions({ topic: topic.trim(), niche, tone, language });
    res.json({ success: true, data });
  } catch (err) {
    console.error("Caption generation error:", err.message);
    res.status(500).json({ error: "Failed to generate captions. Please try again." });
  }
});

// POST /api/generate/both  — script + captions in one call
router.post("/both", generateLimiter, async (req, res) => {
  if (!validate(req, res)) return;
  try {
    const { topic, niche, tone, language } = req.body;
    const data = await generateBoth({ topic: topic.trim(), niche, tone, language });
    res.json({ success: true, data });
  } catch (err) {
    console.error("Both generation error:", err.message);
    res.status(500).json({ error: "Failed to generate content. Please try again." });
  }
});

module.exports = router;
