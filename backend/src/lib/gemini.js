const OpenAI = require("openai");

const client = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

async function askAI(prompt) {
  const response = await client.responses.create({
    model: "openai/gpt-oss-20b",
    input: prompt,
  });

  return response.output_text;
}

/**
 * Generate reel script variations
 */
async function generateScript({
  topic,
  niche = "general",
  tone = "educational",
  language = "english",
}) {
  const prompt = `
You are an expert Instagram Reels scriptwriter. Generate 3 short-form video scripts.

Topic: "${topic}"
Niche: ${niche}
Tone: ${tone}
Language: ${language} (if hindi, mix Hindi and English naturally — Hinglish style)

For each script provide:
1. HOOK
2. BODY
3. CTA

Return ONLY valid JSON.

{
  "scripts":[
    {
      "id":1,
      "hook":"",
      "body":"",
      "cta":"",
      "duration":"30-45 sec"
    }
  ],
  "tips":["","",""]
}
`.trim();

  const text = await askAI(prompt);

  return JSON.parse(
    text.replace(/```json|```/g, "").trim()
  );
}

/**
 * Generate Instagram captions
 */
async function generateCaptions({
  topic,
  niche = "general",
  tone = "engaging",
  language = "english",
}) {
  const prompt = `
You are an expert Instagram caption writer.

Topic: "${topic}"
Niche: ${niche}
Tone: ${tone}
Language: ${language}

Generate 5 captions.

Each caption should contain:

- firstLine
- body
- question
- emojis
- hashtags
- fullCaption

Return ONLY valid JSON.

{
  "captions":[
    {
      "id":1,
      "firstLine":"",
      "body":"",
      "question":"",
      "emojis":"",
      "hashtags":[""],
      "fullCaption":""
    }
  ]
}
`.trim();

  const text = await askAI(prompt);

  return JSON.parse(
    text.replace(/```json|```/g, "").trim()
  );
}

/**
 * Generate both
 */
async function generateBoth({
  topic,
  niche = "general",
  tone = "educational",
  language = "english",
}) {
  const [scriptData, captionData] = await Promise.all([
    generateScript({ topic, niche, tone, language }),
    generateCaptions({ topic, niche, tone, language }),
  ]);

  return {
    ...scriptData,
    ...captionData,
  };
}

module.exports = {
  generateScript,
  generateCaptions,
  generateBoth,
};