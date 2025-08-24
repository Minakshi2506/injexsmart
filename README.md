
# InjexSmart – Zero-Cost Deployment (Vercel + Hugging Face)

This folder is ready to deploy. It hosts your HTML and adds a free backend for AI chat. No coding required.

## What you need
- A **GitHub** account
- A **Vercel** account (free)
- A **Hugging Face** account (free) to get an API token

## Steps (10 minutes)

1) **Download this folder** and unzip it.
2) **Create a new GitHub repo** named `injexsmart` (any name is fine).
   - Upload all the files from this folder (`index.html`, `injex-chat.js`, the `api` folder).
3) **Create a free Hugging Face token**:
   - Log in → Settings → Access Tokens → "New token" (type: Read).
   - Copy the token value; you will paste it in Vercel.
4) **Deploy on Vercel**:
   - Go to vercel.com → "Add New Project" → Import your GitHub repo.
   - When prompted, click "Deploy".
   - After first deploy, go to **Vercel → Project → Settings → Environment Variables** and add:
     - Name: `HF_TOKEN`  Value: `<paste your token>`  (Environment: Production)
   - Redeploy (or click "Deploy" again from the dashboard).
5) **Open your site** at `https://<your-project>.vercel.app`
   - Click the "Ask InjexSmart" button (bottom-right) to chat.
   - If your HTML already had a chat box with IDs like `chatWindow`, `chatInput`, `sendBtn`, the script will use it automatically.

## Notes
- Your API key stays safe on the server (never inside the HTML).
- You can add a custom domain later in Vercel (Project → Settings → Domains).
- If you encounter a "loading" message from the HF API, just retry your message.
