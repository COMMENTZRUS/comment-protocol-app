## Comment Protocol – Next.js + Privy + Vercel

This app is a Next.js version of the **Comment Protocol** landing page, wired to **Privy** for auth and ready to deploy on **Vercel**.

The green **“Add Me to the Airdrop”** button triggers the Privy login modal.

**Deployment:** Use the **Commentz112** GitHub account only. Repo: `github.com/commentz112/comment-protocol-app`. Connect Vercel to this repo and ensure the Vercel project is under **Commentz112** (not patgpt3).

## 1. Local setup

```bash
cd comment-protocol-app
npm install         # if this fails on Windows, install Python 3 and rerun
cp .env.local.example .env.local
```

Edit `.env.local` and set:

```bash
NEXT_PUBLIC_PRIVY_APP_ID=your-privy-app-id
```

Run the dev server:

```bash
npm run dev
```

Visit `http://localhost:3000` – clicking **Add Me to the Airdrop** will open the Privy login.

## 2. Vercel + Privy wiring

1. Push this folder to GitHub: use **Commentz112** account, repo `commentz112/comment-protocol-app` (not patgpt3).
2. In the **Privy dashboard** for your app:
   - Add these to **Allowed origins** (required for sign up, especially on mobile):
     - `https://commentprotocol.org`
     - `https://www.commentprotocol.org`
     - `http://localhost:3000`
     - Your Vercel URL if different (e.g. `https://comment-protocol-app-xxx.vercel.app`)
   - Copy the **App ID**.
3. In **Vercel → Project → Settings → Environment Variables** add:
   - `NEXT_PUBLIC_PRIVY_APP_ID = your-privy-app-id`
4. Deploy the project from your GitHub repo (Vercel auto-detects Next.js).

After deploy, your Vercel URL will show the Comment Protocol landing with Privy auth baked in.

