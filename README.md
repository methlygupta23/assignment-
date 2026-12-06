# Lexicon — Text Analyzer App

**Ten texts in. One sharp analysis out.**

Lexicon is a full-stack web application where an authenticated user submits **exactly 10 texts** (150–250 words each) and receives **one AI-generated combined analysis** strictly capped at **100 words**, persisted with all 10 source passages in a searchable, paginated history.

- **Live Frontend:** `https://<your-vercel-app>.vercel.app` *(placeholder — see [Deployment Guide](./docs/DEPLOYMENT.md))*
- **Live API Docs (Swagger UI):** `https://<your-render-api>.onrender.com/api-docs` *(local: `http://localhost:4000/api-docs`)*
- **Repository:** `https://github.com/methlygupta23/assignment-`

---

## Screenshots

| Landing (Editorial Hero) | 10-Text Analysis Workspace |
|---|---|
| ![Lexicon Landing](./docs/screenshots/01-landing-desktop.png) | ![Lexicon Analyze Workspace](./docs/screenshots/05-analyze-valid.png) |

| Combined Analysis & Accordion | Archive History |
|---|---|
| ![Lexicon Analysis Result](./docs/screenshots/07-result-detail.png) | ![Lexicon History](./docs/screenshots/08-history-with-data.png) |

All captured desktop, mobile, empty, analyzing, error, and Swagger UI screenshots live in [`docs/screenshots/`](./docs/screenshots/).

---

## Features

- **Editorial Monochrome UI:** Light-only warm off-white palette (`Instrument Serif`, `Instrument Sans`, `JetBrains Mono`), floating scroll-reactive navigation, hairline grids, pill CTAs, and reduced-motion support.
- **Strict 10-Text Input Workspace (`/analyze`):**
  - 10 numbered textareas (`01`–`10`) with live word counters (`words / 150–250`) using icon + text states.
  - Sticky readiness progress bar (`N of 10 ready`), tooltip-explained gating on the Analyze button, and scroll-to-first-invalid-field on submit error.
  - Debounced `localStorage` draft persistence, `"Fill with sample text"` helper, and `"Clear all"` confirmation dialog.
- **Deterministic <=100-Word AI Synthesis:**
  - Google Gemini (`@google/genai`) behind a swappable `AiProvider` interface with prompt-injection delimiting (`<text id="1">`), 30s `AbortController` timeout, and clean `502`/`503`/`504` error mapping.
  - Code-enforced `enforceWordLimit(text, 100)` pipeline (strip markdown -> single rewrite retry -> sentence-boundary / 100-word hard truncation).
  - SHA-256 content-hash caching (`cached: true`) so identical repeat submissions by the same user avoid redundant LLM calls.
- **Authentication & Owner-Scoped History (`/history`, `/history/:id`):**
  - Email + password auth (`bcryptjs` cost 12, HS256 JWT with 24h expiry, session restore via `GET /api/auth/me`).
  - Paginated history list (`?page=1&limit=10`), full pull-quote detail view, copy-to-clipboard, and expandable accordion of all 10 submitted texts.
  - Strict ownership enforcement (cross-user reads return `404`).

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, Vite, TypeScript, React Router v7, Tailwind CSS v4 (`@tailwindcss/vite`), shadcn/ui (`new-york`), React Hook Form + Zod, Sonner, Lucide Icons |
| Backend | Node.js 20+ (verified on v23), Express 4, TypeScript (`tsx` / `tsc`), Zod |
| Database | MongoDB Atlas (M0) via Mongoose 8 (3 normalized collections) |
| Auth & Security | `bcryptjs` (cost 12), `jsonwebtoken` (HS256), `helmet`, `cors`, `express-rate-limit`, `compression` |
| AI Provider | Google Gemini (`@google/genai`) behind `AiProvider` interface |
| API Docs | Hand-authored OpenAPI 3.0.3 (`openapi.yaml`) served via `swagger-ui-express` at `/api-docs` |
| Testing | Vitest, Supertest, `mongodb-memory-server`, `@apidevtools/swagger-parser`, React Testing Library |

---

## Architecture

```mermaid
flowchart LR
    User["Browser (React + Vite SPA)"] -->|"HTTPS + Bearer JWT"| API["Express API (Node + TS)"]
    API -->|"Zod + Rate Limit + Auth"| Service["AnalysisService"]
    Service -->|"AiProvider Interface"| Gemini["Google Gemini (@google/genai)"]
    Service -->|"enforceWordLimit (<=100w)"| DB["MongoDB Atlas (Mongoose)"]
    API -->|"/api-docs"| Swagger["Swagger UI (OpenAPI 3.0.3)"]
```

---

## Folder Structure

```text
assignment-/
├─ client/                  # Vite + React + TypeScript SPA
│  ├─ public/favicon.svg
│  ├─ src/
│  │  ├─ components/        # ui/ (shadcn), layout/, analyzer/, history/, shared/
│  │  ├─ pages/             # Landing, Login, Signup, Analyze, History, HistoryDetail, NotFound
│  │  ├─ lib/               # api.ts, authContext.tsx, wordCount.ts, sampleTexts.ts, utils.ts
│  │  └─ hooks/             # useInView.ts, useDocumentTitle.ts
│  ├─ tests/                # Vitest + React Testing Library unit tests
│  ├─ vercel.json           # SPA fallback rewrite
│  └─ .env.example
├─ server/                  # Express + TypeScript API
│  ├─ src/
│  │  ├─ config/            # env.ts (Zod fail-fast), db.ts
│  │  ├─ models/            # User, Submission, SubmissionText
│  │  ├─ routes/            # health.routes.ts, auth.routes.ts, analyses.routes.ts
│  │  ├─ controllers/       # health, auth, analyses controllers
│  │  ├─ services/          # auth.service, analysis.service, ai/ (AiProvider + GeminiProvider)
│  │  ├─ middleware/        # auth, validate, rateLimit, errorHandler, notFound
│  │  ├─ schemas/           # auth.schema.ts, analysis.schema.ts
│  │  ├─ utils/             # wordCount, enforceWordLimit, hash, ApiError, asyncHandler
│  │  ├─ docs/              # openapi.yaml, swagger.ts
│  │  ├─ scripts/seed.ts    # Demo user & sample submission seeder
│  │  ├─ app.ts
│  │  └─ server.ts
│  ├─ tests/                # Unit, OpenAPI validation, and Supertest integration tests
│  └─ .env.example
├─ docs/
│  ├─ ER_DIAGRAM.md         # Mermaid ER diagram, schema tables & indexes
│  ├─ er-diagram.svg        # Static ER diagram graphic
│  └─ DEPLOYMENT.md         # Atlas + Render + Vercel deployment steps
├─ render.yaml              # Render web service blueprint
└─ package.json             # Root dev/build/test/lint/seed scripts
```

---

## Local Setup

### 1. Prerequisites
- Node.js 20+ and npm 10+
- A free [MongoDB Atlas M0 cluster](https://www.mongodb.com/cloud/atlas) (allow `0.0.0.0/0` in Network Access for cloud hosting or your IP locally)
- A free [Google AI Studio](https://aistudio.google.com/) Gemini API key

### 2. Clone & Install

```bash
git clone https://github.com/methlygupta23/assignment-.git
cd assignment-
npm install
npm --prefix server install
npm --prefix client install
```

### 3. Configure Environment Variables

Copy the example files and fill in your local secrets (`.env` files are git-ignored):

```bash
cp server/.env.example server/.env
cp client/.env.example client/.env
```

Generate a strong `JWT_SECRET` (minimum 32 characters):

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

#### Server Environment Variables (`server/.env`)

| Variable | Required | Default | Description |
|---|---|---|---|
| `NODE_ENV` | No | `development` | `development`, `test`, or `production` |
| `PORT` | No | `4000` | HTTP listen port |
| `MONGODB_URI` | Yes | — | MongoDB Atlas SRV connection string |
| `JWT_SECRET` | Yes | — | Signing secret (min 32 characters, HS256) |
| `JWT_EXPIRES_IN` | No | `24h` | Token lifetime |
| `CLIENT_ORIGIN` | No | `http://localhost:5173` | Comma-separated allowed CORS origins |
| `GEMINI_API_KEY` | Yes | — | Google AI Studio API key |
| `GEMINI_MODEL` | No | `gemini-3.5-flash-lite` | Free-tier Gemini Flash model identifier |
| `SEED_DEMO_PASSWORD` | Seed only | — | Password used when running `npm run seed` (min 8 chars) |

#### Client Environment Variables (`client/.env`)

| Variable | Required | Default | Description |
|---|---|---|---|
| `VITE_API_URL` | No | `http://localhost:4000` | Base URL of the Express API (no trailing slash) |

### 4. Seed Demo Data (Optional)

With `SEED_DEMO_PASSWORD` set in `server/.env`:

```bash
npm run seed
```

Creates demo user `demo@lexicon.app` (using `SEED_DEMO_PASSWORD`) and one sample 10-text analysis if none exists.

### 5. Run Locally

```bash
npm run dev
```

- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:4000`
- Swagger UI: `http://localhost:4000/api-docs`

### 6. Build, Lint & Test

```bash
npm run build
npm run lint
npm test
```

---

## API Overview

Full interactive OpenAPI 3.0.3 documentation is served at `/api-docs` (with **Authorize** bearer support) and `/api-docs.json`.

| Method & Path | Auth | Description | Status Codes |
|---|---|---|---|
| `GET /` | No | Service metadata & `/api-docs` link | `200` |
| `GET /api/health` | No | API & MongoDB health probe | `200`, `503` |
| `POST /api/auth/signup` | No | Register user & issue JWT | `201`, `400`, `409`, `429` |
| `POST /api/auth/login` | No | Authenticate user & issue JWT | `200`, `400`, `401`, `429` |
| `POST /api/auth/logout` | Yes | Stateless logout ack | `204`, `401` |
| `GET /api/auth/me` | Yes | Restore current user profile | `200`, `401` |
| `POST /api/analyses` | Yes | Analyze 10 texts (150–250 words each) | `201`, `200` (cached), `400`, `401`, `429`, `502`, `503`, `504` |
| `GET /api/analyses?page&limit` | Yes | Paginated owner history | `200`, `400`, `401` |
| `GET /api/analyses/:id` | Yes | Owner analysis detail + 10 texts | `200`, `400`, `401`, `404` |

---

## Database Schema

Data is normalized across three MongoDB collections (`users`, `submissions`, `submission_texts`) with compound indexes for reverse-chronological history and content-hash caching, plus unique slot positions (`1..10`). See [`docs/ER_DIAGRAM.md`](./docs/ER_DIAGRAM.md) for the full Mermaid ER diagram, field constraints, and index definitions.

---

## How the 100-Word Limit Is Enforced

1. **Prompt guidance:** The Gemini system prompt requests plain prose capped at 90 words with `maxOutputTokens: 200`.
2. **Sanitization (`stripMarkdownArtifacts`):** Removes headings, lists, emphasis markers, links, and extra whitespace.
3. **Compliant pass-through:** If the cleaned output is already `<= 100` words, it is accepted immediately.
4. **Single retry (`rewriteConcise`):** If over 100 words, the model is asked once to rewrite under 80 words.
5. **Deterministic hard truncation (`hardTruncateToWordLimit`):** If still over 100 words, the output is truncated at the last complete sentence within 100 words (provided that keeps at least 60% of the limit), or otherwise cut at 100 words with `…` appended. Both code and Mongoose schema validators guarantee `analysisWordCount <= 100`.

---

## Security Notes

- Passwords are hashed with `bcryptjs` (cost `12`) and `passwordHash` has `select: false`; unknown-email login executes a dummy bcrypt compare to avoid timing leaks.
- JWTs are signed and verified strictly with `HS256` and a Zod-validated `JWT_SECRET` (minimum 32 chars).
- **Bearer-token trade-off:** Storing the JWT in `localStorage` and sending `Authorization: Bearer <token>` keeps cross-origin Render/Vercel deployment straightforward without third-party cookie issues, while assuming strict XSS hygiene (no raw HTML injection).
- `helmet`, allow-listed `cors`, `express.json({ limit: '100kb' })`, Zod string validation (blocking NoSQL operator objects), and tiered `express-rate-limit` rules protect all routes.
- `npm audit --omit=dev` on `server/` flags one high-severity `zod <4.6.6` advisory for oversized constrained collections; mitigated here by the `100kb` JSON body limit and fixed `.length(10)` + 3,000-char caps (upgrading to Zod v4 is deferred to keep `@hookform/resolvers` compatibility).

---

## Deployment

See [`docs/DEPLOYMENT.md`](./docs/DEPLOYMENT.md) for step-by-step instructions to deploy MongoDB Atlas M0, Render (`render.yaml`), and Vercel (`client/vercel.json`).

---

## Assumptions

JWT is sent as a Bearer token and logout is client-side because tokens are stateless. A submission is saved only if the AI analysis succeeds, word counts are whitespace-delimited (`trim().split(/\s+/).filter(Boolean).length`), and the Git repository root holds `client/`, `server/`, and `docs/` directly so Render and Vercel configurations resolve cleanly.
