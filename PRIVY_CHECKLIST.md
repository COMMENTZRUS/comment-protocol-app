# Privy sign-up checklist – triple-check everything

Use this list to find why Privy (email + wallet) sign-up might not be working. Check each section in order.

---

## 1. Environment variable (required)

- [ ] **Vercel → Project → Settings → Environment Variables**
  - Name: `NEXT_PUBLIC_PRIVY_APP_ID`
  - Value: `cmmjbvjyb00uw0clg4evbs1h7` (no quotes, no spaces)
  - Environments: **Production** checked (and **Preview** if you use preview URLs)
- [ ] **Redeployed after adding/editing** the variable (NEXT_PUBLIC_* is baked in at build time).
- [ ] **Live site:** Open the deployed URL. If you see the red bar “Privy App ID missing”, the env var was not set for that build → fix in Vercel and redeploy.

---

## 2. Privy dashboard – app and origins

- [ ] **Correct app:** In [dashboard.privy.io](https://dashboard.privy.io) you are in the app whose **App ID** is `cmmjbvjyb00uw0clg4evbs1h7`.
- [ ] **Allowed origins** (Settings, or “Embedded login” / “Domains”):
  - Add **every URL** where the app is used. Each must be **exact** (no trailing slash):
    - `https://commentprotocol.org`
    - `https://www.commentprotocol.org`
    - `http://localhost:3000` (for local dev)
    - Your Vercel URL if you still use it, e.g. `https://comment-protocol-app-xxx.vercel.app`
  - No typos, no `http` for production (must be `https`).
- [ ] **Login methods:** In the dashboard, **Email** and **Wallet** (or “Embedded login”) are **enabled** for this app.
- [ ] **App not disabled:** The app is not paused/disabled in the Privy dashboard.

---

## 3. Domain and URL

- [ ] You are testing on the **same origin** that is in Privy’s allowed list (e.g. if you added `https://commentprotocol.org`, open that exact URL).
- [ ] **www vs non-www:** If you use both, **both** must be in allowed origins (e.g. `https://commentprotocol.org` and `https://www.commentprotocol.org`).
- [ ] Production is served over **HTTPS** (not HTTP).

---

## 4. Browser and device

- [ ] **Third-party cookies / tracking:** Safari “Prevent Cross-Site Tracking”, Firefox “Strict” protection, or Brave shields can block Privy’s iframe. Try:
  - Chrome, or
  - Safari/Firefox with tracking protection relaxed for this site, or
  - Incognito/private window with extensions disabled.
- [ ] **Extensions:** Ad blockers, privacy tools, or wallet extensions can block `auth.privy.io`. Test in **incognito with extensions disabled**.
- [ ] **Console:** Open DevTools (F12) → Console. Click “Add Me to the Airdrop”. Note any **red errors** (e.g. “iframe failed to load”, “origin not allowed”, “CORS”).
- [ ] **Mobile:** If it works on desktop but not mobile, try Chrome on mobile or ensure the exact mobile URL (e.g. `https://commentprotocol.org`) is in allowed origins.

---

## 5. Code and build (already verified in this repo)

- [x] **PrivyProvider** wraps the app (in `layout.tsx` via `Providers`).
- [x] **appId** is set from `process.env.NEXT_PUBLIC_PRIVY_APP_ID`.
- [x] **loginMethods** include `'wallet'` and `'email'`.
- [x] **Button** calls `login()` from `usePrivy()` (no `disabled` that would block clicks).
- [x] **No CSP** in `next.config.ts` that would block `auth.privy.io` or scripts (currently no CSP).

---

## 6. Network and security

- [ ] **Corporate/VPN/firewall:** They can block or alter requests to `auth.privy.io`. Try from a normal home/phone network.
- [ ] **Mixed content:** Page is fully HTTPS; no HTTP scripts or iframes that could cause the login iframe to be blocked.

---

## 7. Quick verification steps

1. Open **production URL** (e.g. `https://commentprotocol.org`).
2. **No red “Privy App ID missing” bar** → env var is set for this build.
3. Open **Console** (F12), click **“Add Me to the Airdrop”**.
4. If the **Privy modal opens** → origin and config are fine; if it doesn’t, check Console for the exact error.
5. If you see **“iframe failed to load”** or **“Exceeded max attempts”** → usually browser/extension/cookie blocking; try Chrome or incognito.
6. If you see **“origin not allowed”** or **403** → add the **exact** URL you’re on to Privy allowed origins and save.

---

## 8. Summary – most common causes

| Symptom | Most likely fix |
|--------|------------------|
| Red “Privy App ID missing” | Set `NEXT_PUBLIC_PRIVY_APP_ID` in Vercel, then **redeploy**. |
| Nothing happens on click | Check Console; add **exact** site URL to Privy **Allowed origins**. |
| “iframe failed to load” | Use Chrome or incognito; disable ad blocker / tracking protection for this site. |
| Works on desktop, not mobile | Add the **exact** mobile URL to allowed origins; try Chrome on mobile. |
| Worked before, stopped after a change | Confirm env var and allowed origins weren’t changed; redeploy after any env edit. |

---

After you complete the checklist, if sign-up still fails, share the **exact** error from the browser Console when you click the button.
