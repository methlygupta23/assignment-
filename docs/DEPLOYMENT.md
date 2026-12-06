# Deployment Guide — MongoDB Atlas + Render + Vercel

This guide walks through deploying **Lexicon** completely on free tiers using **MongoDB Atlas (M0)**, **Render (Web Service)** for the API, and **Vercel** for the React SPA.

---

## 1. MongoDB Atlas (Free M0 Cluster)

1. Sign in to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and create a new **M0 Free** cluster.
2. Under **Security → Database Access**, create a database user with a strong password and `readWrite` permissions on the `text_analyzer` database (or `readWriteAnyDatabase`).
3. Under **Security → Network Access**, add an IP access rule allowing `0.0.0.0/0` (required because Render free-tier web services do not have static outbound IPs).
4. Click **Connect → Drivers**, choose **Node.js**, and copy the `mongodb+srv://` connection string. Replace `<password>` with your database user's password and ensure the database name (`text_analyzer`) is in the path:
   ```text
   mongodb+srv://<user>:<password>@<cluster>.mongodb.net/text_analyzer?retryWrites=true&w=majority
   ```

---

## 2. Google Gemini API Key

1. Open [Google AI Studio](https://aistudio.google.com/) and create an API key.
2. Note the model identifier to use in `GEMINI_MODEL` (default: `gemini-3.5-flash-lite`).

---

## 3. Backend API on Render (Free Web Service)

You can deploy via the committed [`render.yaml`](../render.yaml) Blueprint or manually:

1. In the [Render Dashboard](https://dashboard.render.com/), click **New → Web Service** and connect your GitHub repository.
2. Configure the service:
   - **Root Directory:** `server`
   - **Runtime:** Node
   - **Plan:** Free
   - **Build Command:** `npm ci && npm run build`
   - **Start Command:** `npm start`
   - **Health Check Path:** `/api/health`
3. Add the following **Environment Variables** in Render:
   - `NODE_ENV` = `production`
   - `MONGODB_URI` = *(your Atlas SRV connection string)*
   - `JWT_SECRET` = *(generate a 96-char hex string via `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`, min 32 chars)*
   - `JWT_EXPIRES_IN` = `24h`
   - `GEMINI_API_KEY` = *(your Google AI Studio key)*
   - `GEMINI_MODEL` = `gemini-3.5-flash-lite`
   - `CLIENT_ORIGIN` = `http://localhost:5173` *(temporary until Vercel URL is created in Step 4)*
4. Deploy and wait for `GET https://<your-render-service>.onrender.com/api/health` to return `200 {"status":"ok","db":"up"}`.

### Render Free-Tier Cold Start Behavior

Render's free web service spins down after 15 minutes of inactivity and can take 30–60 seconds to wake up on the first incoming request. Lexicon's frontend handles this gracefully:
- The footer status indicator displays `"Checking…"` until `/api/health` resolves.
- While an analysis request is in flight for longer than 4 seconds, the analyzing screen displays: *"Waking up the server, this can take up to a minute on the free tier."*

---

## 4. Frontend SPA on Vercel

1. In [Vercel](https://vercel.com/), click **Add New → Project** and import the same GitHub repository.
2. Configure the project:
   - **Root Directory:** `client`
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. Set the Environment Variable:
   - `VITE_API_URL` = `https://<your-render-service>.onrender.com` *(no trailing slash)*
4. Deploy. `client/vercel.json` is already configured to rewrite all SPA routes (`/(.*)`) to `/index.html` so direct refreshes on `/analyze`, `/history`, and `/history/:id` work cleanly.

---

## 5. Connect CORS Origin & Redeploy API

1. Copy your live Vercel URL (for example `https://lexicon-text-analyzer.vercel.app`).
2. In Render → **Environment**, update `CLIENT_ORIGIN` to your exact Vercel URL (comma-separate multiple origins if preview URLs are also needed).
3. Trigger a manual redeploy (or save triggers auto-redeploy) on Render so CORS accepts requests from your Vercel frontend.

---

## 6. Post-Deploy Smoke Test Checklist

1. Open your Vercel URL and confirm the footer health indicator turns green (`All systems operational`).
2. Click **Get started** and create a new account on `/signup`.
3. On `/analyze`, click **Fill with sample text** (`10 of 10 ready`), then click **Analyze**.
4. Verify the combined analysis renders on `/history/:id` with `<= 100` words and all 10 texts inside the accordion.
5. Open `/history`, confirm the entry appears, refresh the page to confirm SPA rewrite + JWT session restore both work.
6. Open the user menu and click **Log out**, confirming redirect to `/login`.
7. Open `https://<your-render-service>.onrender.com/api-docs` and verify Swagger UI loads with all endpoints and the **Authorize** bearer button.
