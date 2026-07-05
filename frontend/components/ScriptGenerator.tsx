"use client";

import { useState } from "react";
import { api, type Script, type ScriptResponse } from "@/lib/api";
import { NICHES } from "@/lib/niches";

const TONES = [
  { id: "educational",   label: "Educational"         },
  { id: "entertaining",  label: "Entertaining"        },
  { id: "motivational",  label: "Motivational"        },
  { id: "storytelling",  label: "Storytelling"        },
  { id: "controversial", label: "Controversial / Hot take" },
  { id: "howto",         label: "How-to / Tutorial"   },
];

const LANGUAGES = [
  { id: "english", label: "English"  },
  { id: "hindi",   label: "Hinglish (Hindi + English)" },
];

interface Props {
  defaultNiche?: string;
}

export default function ScriptGenerator({ defaultNiche }: Props) {
  const [topic,    setTopic]    = useState("");
  const [niche,    setNiche]    = useState(defaultNiche || "tech");
  const [tone,     setTone]     = useState("educational");
  const [language, setLanguage] = useState("english");
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState("");
  const [result,   setResult]   = useState<ScriptResponse | null>(null);
  const [copied,   setCopied]   = useState<number | null>(null);

  async function handleGenerate() {
    if (!topic.trim()) { setError("Please enter a topic."); return; }
    setError("");
    setLoading(true);
    setResult(null);
    try {
      const data = await api.generateScript({ topic, niche, tone, language });
      setResult(data);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Generation failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function copyScript(script: Script, idx: number) {
    const text = `HOOK:\n${script.hook}\n\nBODY:\n${script.body}\n\nCTA:\n${script.cta}`;
    navigator.clipboard.writeText(text);
    setCopied(idx);
    setTimeout(() => setCopied(null), 2000);
  }

  return (
    <div>
      {/* Input form */}
      <div>
        <label htmlFor="topic">Your Reel Topic</label>
        <input
          id="topic"
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
          placeholder="e.g. 5 money mistakes students make"
          maxLength={200}
          disabled={loading}
        />

        <div>
          <div>
            <label htmlFor="niche">Niche</label>
            <select
              id="niche"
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
            <label htmlFor="tone">Tone</label>
            <select
              id="tone"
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
            <label htmlFor="language">Language</label>
            <select
              id="language"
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
          {loading ? "Generating…" : "Generate Reel Scripts"}
        </button>
      </div>

      {/* Results */}
      {result && (
        <div>
          <h2>Your Reel Scripts</h2>

          {result.scripts.map((script, i) => (
            <article key={script.id}>
              <header>
                <h3>Script {i + 1}</h3>
                <span>{script.duration}</span>
                <button onClick={() => copyScript(script, i)}>
                  {copied === i ? "Copied!" : "Copy Script"}
                </button>
              </header>

              <section>
                <h4>Hook</h4>
                <p>{script.hook}</p>
              </section>

              <section>
                <h4>Body</h4>
                <p>{script.body}</p>
              </section>

              <section>
                <h4>CTA</h4>
                <p>{script.cta}</p>
              </section>
            </article>
          ))}

          {result.tips && result.tips.length > 0 && (
            <aside>
              <h3>Pro Tips</h3>
              <ul>
                {result.tips.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>
            </aside>
          )}
        </div>
      )}
    </div>
  );
}
