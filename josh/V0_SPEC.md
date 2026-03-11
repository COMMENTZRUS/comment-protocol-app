# Comment Protocol v0.1 — Validation Spec

**Goal:** Prove (or disprove) that anyone wants a universal comment layer.
**Timeline:** 2 weeks
**Budget:** <$100 hard costs
**Success Signal:** 50+ users who comment more than once, any organic invites

---

## What We Build

A Chrome extension that lets you see and post threaded comments on any webpage. That's it.

### Core Features (Week 1)
- [ ] Chrome extension with floating icon (not sidebar — less DOM interference)
- [ ] Click to expand comment panel overlay
- [ ] Google sign-in (not Privy yet — zero crypto friction)
- [ ] View threaded comments for current URL
- [ ] Post a comment on current URL
- [ ] Basic upvote/downvote (free, no cost)
- [ ] "Be the first to comment" state (not empty/broken feeling)

### Polish (Week 2)
- [ ] URL normalization (tier 1: strip www, trailing slash, tracking params)
- [ ] Dark mode detection (match host page)
- [ ] Comment count badge on extension icon
- [ ] Flag/report for moderation
- [ ] Rate limiting (3 comments/day for new accounts)
- [ ] Activity counter ("12,000 comments across 500 sites today")

### What We Do NOT Build
- No token, no staking, no badges
- No prize pools, no yield mechanics
- No physical/geo features
- No treasure hunts, no bar crawls
- No Solana integration
- No Privy (yet)

---

## Tech Stack

| Layer | Choice | Why |
|-------|--------|-----|
| Extension | Chrome Manifest V3 | Required for Chrome Web Store |
| Extension UI | React + Shadow DOM | Isolation from host page |
| Auth | Google OAuth | Zero friction, everyone has it |
| API | Next.js API routes or Hono | Already have Next.js in repo |
| Database | PostgreSQL on Hetzner VPS | Already have the box |
| Real-time | SSE (not WebSocket) | Goes through CDNs, simpler |

### Database Schema (Minimal)

```sql
CREATE TABLE users (
  id BIGSERIAL PRIMARY KEY,
  google_id TEXT UNIQUE NOT NULL,
  display_name TEXT NOT NULL,
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE comments (
  id BIGSERIAL PRIMARY KEY,
  url_hash TEXT NOT NULL,          -- SHA-256 of normalized URL
  url_display TEXT NOT NULL,       -- human-readable URL
  parent_id BIGINT REFERENCES comments(id),
  author_id BIGINT REFERENCES users(id) NOT NULL,
  body TEXT NOT NULL,
  upvotes INT DEFAULT 0,
  downvotes INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_comments_url ON comments (url_hash, created_at DESC);
CREATE INDEX idx_comments_parent ON comments (parent_id);

CREATE TABLE votes (
  user_id BIGINT REFERENCES users(id),
  comment_id BIGINT REFERENCES comments(id),
  value SMALLINT NOT NULL CHECK (value IN (-1, 1)),
  PRIMARY KEY (user_id, comment_id)
);
```

---

## Launch Strategy

### Target Community: Crypto Twitter / DeFi Pages
Why: They already want to comment on Etherscan txs, token pages, DeFi apps that have NO native comments. This is the one niche where the "empty room" problem is solvable because the PAGES themselves have no comments to compete with.

### Seed Strategy
- Pre-populate comments on top 50 Etherscan contract pages
- Pre-populate comments on top DeFi protocol pages (Jito, Jupiter, Raydium)
- Reach out to 10-20 CT accounts to try it

### Metrics to Track
- Daily installs / uninstalls
- Comments per user per day
- Return rate (% who come back day 2, day 7)
- Pages with >1 comment (density)
- Organic shares / invites

---

## After Validation (If Signals Are Positive)

Phase 1.5 — Add Privy, replace Google auth, embedded wallets
Phase 2.0 — Add staking (3 tiers, not 7), weighted upvotes
Phase 2.5 — Add Solana anchoring for comment proofs
Phase 3.0 — Token mechanics IF and ONLY IF organic usage proves demand

---

## The Landing Page

The current commentprotocol.org needs to be rebuilt. It should NOT mention:
- "Make $2 to $200 a day"
- "Airdrop"
- Any specific dollar amounts

It SHOULD communicate:
- "Comment on any page on the internet"
- "Your reputation follows you everywhere"
- A demo/preview of what the extension looks like
- Install link to Chrome Web Store
