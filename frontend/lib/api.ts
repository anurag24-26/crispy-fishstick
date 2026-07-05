const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export interface GenerateParams {
  topic: string;
  niche?: string;
  tone?: string;
  language?: string;
}

export interface Script {
  id: number;
  hook: string;
  body: string;
  cta: string;
  duration: string;
}

export interface Caption {
  id: number;
  firstLine: string;
  body: string;
  question: string;
  emojis: string;
  hashtags: string[];
  fullCaption: string;
}

export interface ScriptResponse {
  scripts: Script[];
  tips: string[];
}

export interface CaptionResponse {
  captions: Caption[];
}

export interface BothResponse extends ScriptResponse, CaptionResponse {}

async function request<T>(endpoint: string, body: GenerateParams): Promise<T> {
  const res = await fetch(`${API_URL}/api/generate/${endpoint}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const json = await res.json();
  if (!res.ok) throw new Error(json.error || "Request failed");
  return json.data as T;
}

export const api = {
  generateScript:  (params: GenerateParams) => request<ScriptResponse>("script", params),
  generateCaption: (params: GenerateParams) => request<CaptionResponse>("caption", params),
  generateBoth:    (params: GenerateParams) => request<BothResponse>("both", params),

  getNiches: async () => {
    const res = await fetch(`${API_URL}/api/niches`);
    return res.json();
  },
};
