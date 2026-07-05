"use client";

import { useState } from "react";
import { api, type Caption, type CaptionResponse } from "@/lib/api";
import { NICHES } from "@/lib/niches";

const TONES = [
  { id: "engaging",     label: "Engaging"     },
  { id: "educational",  label: "Educational"  },
  { id: "motivational", label: "Motivational" },
  { id: "funny",        label: "Funny"        },
  { id: "storytelling", label: "Storytelling" },
];

const LANGUAGES = [
  { id: "english", label: "English"  },
  { id: "hindi",   label: "Hinglish (Hindi + English)" },
];

export default function CaptionGenerator() {
  const [topic,    setTopic]    = useState("");
  const [niche,    setNiche]    = useState("tech");
  const [tone,     setTone]     = useState("engaging");
  const [language, setLanguage] = useState("english");
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState("");
  const [result,   setResult]   = useState<CaptionResponse | null>(null);
  const [copied,   setCopied]   = useState<number | null>(null);
  const [showHash, setShowHash] = useState<number | null>(null);

  async function handleGenerate() {
    if (!topic.trim()) { setError("Please enter a topic."); return; }
    setError("");
    setLoading(true);
    setResult(null);
    try {
      const data = await api.generateCaption({ topic, niche, tone, language });
      setResult(data);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Generation failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function copyCaption(caption: Caption, idx: number) {
    navigator.clipboard.writeText(caption.fullCaption);
    setCopied(idx);
    setTimeout(() => setCopied(null), 2000);
  }

  function copyHashtags(caption: Caption, idx: number) {
    navigator.clipboard.writeText(caption.hashtags.join(" "));
    setCopied(idx + 100);
    setTimeout(() => setCopied(null), 2000);
  }

  return (
    <div>
      {/* Input form */}
      <div>
        <label htmlFor="caption-topic">Your Post Topic</label>
        <input
          id="caption-topic"
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
          placeholder="e.g. morning workout routine for beginners"
          maxLength={200}
          disabled={loading}
        />

        <div>
          <div>
            <label htmlFor="caption-niche">Niche</label>
            <select
              id="caption-niche"
              value={niche}
              onChange={(e) => setNiche(e.target.value)}
              disabled={loading}
            >
              {NICHES.map((n) => (
                <option key={n.id} value={n.id}>
                  {n.icon} {n.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="caption-tone">Tone</label>
            <select
              id="caption-tone"
              value={tone}
              onChange={(e) => setTone(e.target.value)}
              disabled={loading}
            >
              {TONES.map((t) => (
                <option key={t.id} value={t.id}>{t.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="caption-language">Language</label>
            <select
              id="caption-language"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              disabled={loading}
            >
              {LANGUAGES.map((l) => (
                <option key={l.id} value={l.id}>{l.label}</option>
              ))}
            </select>
          </div>
        </div>

        {error && <p role="alert">{error}</p>}

        <button onClick={handleGenerate} disabled={loading || !topic.trim()}>
          {loading ? "Generating…" : "Generate Captions"}
        </button>
      </div>

      {/* Results */}
      {result && (
        <div>
          <h2>Your Instagram Captions</h2>

          {result.captions.map((caption, i) => (
            <article key={caption.id}>
              <header>
                <h3>Caption {i + 1}</h3>
                <div>
                  <button onClick={() => copyCaption(caption, i)}>
                    {copied === i ? "Copied!" : "Copy Full Caption"}
                  </button>
                  <button onClick={() => setShowHash(showHash === i ? null : i)}>
                    {showHash === i ? "Hide Hashtags" : "Show Hashtags"}
                  </button>
                </div>
              </header>

              <section>
                <p><strong>{caption.firstLine}</strong></p>
                <p>{caption.body}</p>
                <p><em>{caption.question}</em></p>
                <p>{caption.emojis}</p>
              </section>

              {showHash === i && (
                <section>
                  <div>
                    {caption.hashtags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <button onClick={() => copyHashtags(caption, i)}>
                    {copied === i + 100 ? "Copied!" : "Copy Hashtags"}
                  </button>
                </section>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
