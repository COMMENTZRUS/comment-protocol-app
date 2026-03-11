# Competitive Landscape

**Updated:** 2026-03-11

---

## Why Every "Comment Layer" Failed

| Product | Year | What Happened | Root Cause |
|---------|------|---------------|------------|
| Third Voice | 1998 | Site owners organized "Say No" campaign | Site owner hostility + spam |
| Google Sidewiki | 2009 | Google killed it after 2 years | Friction + low quality + even Google's distribution couldn't solve cold start |
| Genius Web Annotator | 2015 | Retreated to lyrics after backlash | No opt-out, harassment vector, developers built blockers |
| Dissenter (Gab) | 2019 | Delisted from Chrome/Firefox | Content moderation failure → platform delistings |
| Hypothesis | 2011 | Alive but academic niche only | 215K users after 10+ years, survives on grants |
| Disqus | 2007 | Succeeded (opt-in model) but declining | Only worked because site owners opted in |

**Pattern:** Overlay comment layers fail. Opt-in comment layers can work. "Comment on any URL for free" has never worked.

**Why Comment Protocol is different:** We're not building a free comment layer. We're building a UGC marketplace where projects **commission** content on their pages via bounties. The project is the buyer and the quality gate. This is closer to Glewee (UGC marketplace) than Disqus (free comments).

---

## Direct Competitors: Crypto Bounty Platforms

| Platform | Bounty Type | Payout Range | What Projects Get |
|----------|------------|-------------|------------------|
| **Immunefi** | Security bug bounties | $1K-$10M per bug | Private vulnerability reports |
| **Code4rena** | Competitive security audits | $5K-$1M per contest | Ranked audit findings |
| **Layer3** | On-chain quests | $1-$50 per quest | User acquisition, on-chain activity |
| **Galxe** | Credential-based campaigns | Points, tokens, NFTs | User acquisition, community engagement |

**The gap:** Immunefi/Code4rena produce private security findings. Layer3/Galxe produce mechanical on-chain actions. **Nobody produces public-facing, expert commentary on project pages** — the human-readable trust layer that every visitor sees.

---

## Adjacent Markets: UGC Creator Marketplaces

| Platform | Model | Creator Earnings | Scale |
|----------|-------|-----------------|-------|
| **Glewee** | Brief → create → approve → pay | $459/2 campaigns avg | 10K+ pre-vetted creators |
| **Collabstr** | Transaction-fee marketplace | $100-$500/piece | Has crypto UGC vertical |
| **Influee** | Self-service marketplace | $150-$212/video avg | Claims leading platform |

**Why this matters:** The UGC marketplace model (brands post briefs, creators deliver, brands approve) is exactly Comment Protocol's bounty model. We're applying the Glewee playbook to crypto pages instead of social media. See `MARKET_LANDSCAPE.md` for the full comparison.

---

## Adjacent Markets: Data Annotation / AI Training

| Company | What They Do | Revenue / Valuation |
|---------|-------------|-------------------|
| **Scale AI** | Commodity data labeling for AI training | ~$2B revenue, $29B valuation |
| **AfterQuery** | Expert-tier datasets for frontier AI labs | $6.5M revenue, YC-backed |
| **Kled.ai** | Consumer data marketplace (photos/videos for AI training) | $100M valuation, Solana token |

**Why this matters:** These companies prove human-produced knowledge is valuable and the marketplace model works. Comment Protocol's bounty-funded commentary could become a data source for AI agents and institutions in Phase 2 — the same playbook Kled runs for raw data, but with expert-tier content. See `MARKET_LANDSCAPE.md` and `AGENTIC_ANGLE.md`.

---

## Adjacent Threats

- **X Community Notes:** Most successful annotation layer in production. 1M+ contributors. If X opens to general commentary or external URLs, it's a direct competitor with 600M MAU.
- **AI Summaries:** 65% of US adults encounter AI summaries in search. Click-through drops 34-46%. Structural headwind against comment engagement.
- **Reddit:** Effectively the "universal comment layer" via search. 97M+ DAU.

---

## Web3 Social (The Graveyard)

No crypto social product has achieved 100K sustained DAU:
- Farcaster: ~4,300-20K real DAU after $180M+ funding
- Lens: ~20K DAU. Transferred to Mask Network.
- DeSo: Negligible traction despite $200M+ funding
- Friend.tech: Dead
- Nostr: ~780K claimed DAU, Bitcoin-community only

**Comment Protocol is NOT a social product.** It's a UGC marketplace. The buyer is the project, not the user. This avoids the crypto social graveyard entirely.
