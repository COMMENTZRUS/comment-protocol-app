# Comment Protocol v0.1 — Bounty Marketplace Validation Spec

**Goal:** Prove (or disprove) that companies will pay for quality commentary on crypto pages, and that commenters will produce it.
**Timeline:** 2-3 weeks
**Budget:** <$100 hard costs
**Success Signal:** 5+ companies post bounties, 20+ commenters claim them, >60% approval rate

---

## The Model

Companies post bounties on specific URLs. Commenters earn by writing quality comments that meet the company's brief. Companies approve submissions, and funds release on approval. See `BOUNTY_MECHANICS.md` for the full model.

This is NOT "comment on any URL for free" (Etherscan/Disqus ghost town). This is NOT "pay everyone to comment everywhere" (Steemit spam collapse). This is **targeted, funded engagement on specific pages.**

---

## What We Build

### Core Features (Week 1-2)

**Company Side (Demand):**
- [ ] Web dashboard: create a bounty listing (URL, budget, # of comments, $/comment, brief, deadline)
- [ ] Bounty detail page: view submissions, approve/reject
- [ ] ERC-8183 escrow: USDC on Base, funds locked in smart contract until approval
- [ ] Privy embedded wallet for project deposits (social login, no MetaMask required)

**Commenter Side (Supply):**
- [ ] Browse bounties: web dashboard sorted by payout, deadline, topic
- [ ] Bounty detail page: see brief, payout, spots remaining, deadline
- [ ] Submit a comment for review (web interface, anchored to the URL)
- [ ] Commenter profile: approval rate, earnings, comment history
- [ ] Google sign-in (not Privy yet — zero crypto friction)

**Browser Extension:**
- [ ] Visit any URL → see "Active bounty: $50/comment, 7 spots left" notification
- [ ] Open sidebar → see existing comments (both bounty-funded and organic)
- [ ] Submit a comment directly from the sidebar
- [ ] Link to full bounty dashboard

### Polish (Week 3)
- [ ] Organic (free) comments on any URL — no bounty required, builds reputation
- [ ] URL normalization (tier 1: strip www, trailing slash, tracking params)
- [ ] Comment count badge on extension icon
- [ ] Rate limiting (3 submissions/day for new accounts)
- [ ] Email notifications: submission approved, new bounty matching your domains

### What We Do NOT Build
- No token, no staking, no badges
- No prize pool / ranking mechanics (start with fixed per-comment only)
- No standing bounties (start with one-time bounties only)
- No community curation / voting
- No AI quality scoring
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
| Payments | ERC-8183 escrow (USDC on Base) | Trustless escrow from day 1; crypto abstracted via Privy embedded wallets |
| Wallets | Privy embedded wallets | Users never see crypto — social login, auto wallet creation, fiat off-ramp |

### Database Schema (Minimal)

```sql
CREATE TABLE users (
  id BIGSERIAL PRIMARY KEY,
  google_id TEXT UNIQUE NOT NULL,
  display_name TEXT NOT NULL,
  avatar_url TEXT,
  role TEXT NOT NULL DEFAULT 'commenter', -- 'commenter' or 'company'
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE bounties (
  id BIGSERIAL PRIMARY KEY,
  company_id BIGINT REFERENCES users(id) NOT NULL,
  url_hash TEXT NOT NULL,           -- SHA-256 of normalized URL
  url_display TEXT NOT NULL,        -- human-readable URL
  title TEXT NOT NULL,              -- e.g. "Explain this contract's functions"
  brief TEXT NOT NULL,              -- quality criteria / instructions
  per_comment_usd NUMERIC(10,2) NOT NULL,
  max_comments INT NOT NULL,
  approved_count INT DEFAULT 0,
  deadline TIMESTAMPTZ NOT NULL,
  status TEXT NOT NULL DEFAULT 'active', -- 'active', 'filled', 'expired', 'cancelled'
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_bounties_url ON bounties (url_hash);
CREATE INDEX idx_bounties_status ON bounties (status, deadline);

CREATE TABLE submissions (
  id BIGSERIAL PRIMARY KEY,
  bounty_id BIGINT REFERENCES bounties(id) NOT NULL,
  author_id BIGINT REFERENCES users(id) NOT NULL,
  body TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending', -- 'pending', 'approved', 'rejected', 'revision_requested'
  reviewer_notes TEXT,              -- company's feedback on rejection/revision
  created_at TIMESTAMPTZ DEFAULT NOW(),
  reviewed_at TIMESTAMPTZ,
  UNIQUE(bounty_id, author_id)     -- one submission per person per bounty
);

CREATE INDEX idx_submissions_bounty ON submissions (bounty_id, status);
CREATE INDEX idx_submissions_author ON submissions (author_id);

-- Organic comments (no bounty, free)
CREATE TABLE comments (
  id BIGSERIAL PRIMARY KEY,
  url_hash TEXT NOT NULL,
  url_display TEXT NOT NULL,
  parent_id BIGINT REFERENCES comments(id),
  author_id BIGINT REFERENCES users(id) NOT NULL,
  body TEXT NOT NULL,
  upvotes INT DEFAULT 0,
  downvotes INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_comments_url ON comments (url_hash, created_at DESC);

CREATE TABLE votes (
  user_id BIGINT REFERENCES users(id),
  comment_id BIGINT REFERENCES comments(id),
  value SMALLINT NOT NULL CHECK (value IN (-1, 1)),
  PRIMARY KEY (user_id, comment_id)
);
```

---

## Launch Strategy

### Target: Projects That Just Completed Audits

Why: They already spent $50K-$250K on security audits. They WANT public, human-readable explanations of their contracts. A $500 bounty for 10 quality comments is less than a single day of a community manager's salary.

### Seed Strategy
1. Recruit 5-10 companies to post founding bounties (target: recently audited projects)
2. Recruit 20-50 founding commenters (target: crypto analysts, governance participants, DeFi researchers from CT)
3. Seed with $5K-$10K in bounties across 10-20 high-traffic URLs
4. Measure: do commenters produce quality work? Do companies approve? Do extension users find the comments useful?

### Metrics to Track
- Bounties posted per week
- Submissions per bounty
- Approval rate (target: >60%)
- Time to first submission
- Commenter retention (% who submit to 2+ bounties)
- Average payout per approved comment
- Company retention (% who post 2+ bounties)

---

## After Validation (If Signals Are Positive)

Phase 1.5 — Prize pool bounties, standing bounties, reputation-weighted access, ERC-8183 hooks (reputation thresholds, attestations)
Phase 2.0 — ERC-8004 on-chain reputation (approval rate, domain expertise as on-chain attestations)
Phase 2.5 — Community curation (Community Notes bridging algorithm for organic comments)
Phase 3.0 — Agent commerce: AI agents posting/funding bounties via ERC-8183 + x402 micropayments
Phase 4.0 — Token mechanics IF and ONLY IF marketplace dynamics prove demand (see `BOUNTY_MECHANICS.md` Token Role section)

---

## The Landing Page

The landing page should communicate:
- **For companies:** "Post bounties for quality commentary on your pages"
- **For commenters:** "Earn by writing expert comments on crypto pages"
- Dual CTA: "Post a Bounty" / "Start Earning"
- Show live bounty count, total paid out, active commenters
- See `LANDING_PAGE_SPEC.md` for design details
