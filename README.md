# ReelScript AI — Reel Script & Instagram Caption Generator

SEO-first SaaS for Indian Instagram creators. Generate viral reel scripts and captions with AI.

---

## Project Structure

```
reel-saas/
├── backend/     Express API — AI generation, rate limiting
└── frontend/    Next.js 14 App Router — SEO pages, tools, blog
```

---

## Quick Start

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
# Add your GEMINI_API_KEY to .env
npm run dev
# Runs on http://localhost:5000
```

Get a free Gemini API key: https://aistudio.google.com/app/apikey

### 2. Frontend

```bash
cd frontend
npm install
cp .env.example .env
# Edit .env if needed (defaults work for local dev)
npm run dev
# Runs on http://localhost:3000
```

---

## Environment Variables

### Backend `.env`
| Variable         | Description                        |
|------------------|------------------------------------|
| `PORT`           | Server port (default: 5000)        |
| `GEMINI_API_KEY` | Google Gemini API key (required)   |
| `FRONTEND_URL`   | Frontend origin for CORS           |

### Frontend `.env`
| Variable                  | Description                          |
|---------------------------|--------------------------------------|
| `NEXT_PUBLIC_API_URL`     | Backend URL (default: localhost:5000)|
| `NEXT_PUBLIC_SITE_URL`    | Your production domain for SEO       |
| `NEXT_PUBLIC_SITE_NAME`   | Site name shown in metadata          |

---

## API Endpoints

| Method | Endpoint                  | Description                     |
|--------|---------------------------|---------------------------------|
| POST   | `/api/generate/script`    | Generate 3 reel scripts         |
| POST   | `/api/generate/caption`   | Generate 5 Instagram captions   |
| POST   | `/api/generate/both`      | Generate scripts + captions     |
| GET    | `/api/niches`             | List all niches, tones, languages |
| GET    | `/api/health`             | Health check                    |

### Request body (all generate endpoints)
```json
{
  "topic": "5 money mistakes students make",
  "niche": "finance",
  "tone": "educational",
  "language": "english"
}
```

### Rate limits
- 10 requests/hour per IP (free tier)
- 100 requests/15min general limit

---

## SEO Pages

| Route                           | Purpose                              |
|---------------------------------|--------------------------------------|
| `/`                             | Homepage — links to all tools        |
| `/reel-script-generator`        | Main script tool — highest volume KW |
| `/instagram-caption-generator`  | Caption tool                         |
| `/tools/[niche]`                | 12 niche-specific pages (programmatic SEO) |
| `/blog/[slug]`                  | Blog posts targeting long-tail KWs   |
| `/sitemap.xml`                  | Auto-generated sitemap               |
| `/robots.txt`                   | Search engine directives             |

---

## Adding More Niches

Edit `frontend/lib/niches.ts` — add a new object to the `NICHES` array with `id`, `label`, `icon`, `keywords`, `description`, `seoTitle`, `seoDescription`.

The new niche page at `/tools/[id]` is automatically generated at build time.

## Adding Blog Posts

Edit `frontend/lib/blog.ts` — add a new object to `BLOG_POSTS`. Blog posts are statically generated.

---

## Deploy

- **Frontend** → Vercel (free). Connect GitHub repo, set env vars.
- **Backend** → Railway / Render (free tier). Add `GEMINI_API_KEY` env var.
- Update `NEXT_PUBLIC_API_URL` in Vercel to point to your backend URL.
- Update `NEXT_PUBLIC_SITE_URL` to your real domain for correct sitemap/canonical URLs.
