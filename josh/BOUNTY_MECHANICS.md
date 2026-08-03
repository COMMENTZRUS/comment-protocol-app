# Comment Protocol: Bounty Mechanics

**Date:** 2026-03-11
**Status:** Draft — needs founder review

---

## The Model

Comment Protocol is a **UGC marketplace for crypto pages.** Projects commission expert content — contract explanations, risk analyses, governance summaries — anchored to their URLs, and creators earn for delivering it.

Think: **Glewee for crypto.** Brands post briefs, creators deliver, brands approve, creators get paid. Except the content lives on the project's actual pages (Etherscan contracts, governance proposals, docs) where every future visitor sees it — not on a social feed with a 48-hour shelf life.

Or think: **Layer3, but the task is "write something useful" instead of "bridge to L2."**

This is not "comment on any URL for free" (Etherscan/Disqus ghost town). This is not "pay everyone to comment everywhere" (Steemit spam collapse). This is **commissioned, quality-gated content on specific pages** — projects decide which pages, how many pieces, and what quality bar.

---

## How It Works

### Company Side (Demand)

1. **Create a listing** — specify a URL (Etherscan contract, governance proposal, docs page, DeFi dashboard)
2. **Set bounty parameters:**
   - Total budget (e.g., $500)
   - Number of comments wanted (e.g., 10)
   - Per-comment payout (e.g., $50/approved comment) or prize pool (top N split the pot)
   - Quality criteria (free-form brief: "Explain what this contract does in plain English" or "Flag any risks you see" or "Summarize this governance proposal's tradeoffs")
   - Deadline
3. **Deposit funds** into escrow via ERC-8183 smart contract (USDC on Base)
4. **Review submissions** — approve, reject, or request revision
5. **Approved comments go live** on the URL (visible via browser extension + web)

> **Technical note:** Every bounty is an [ERC-8183](https://eips.ethereum.org/EIPS/eip-8183) job — the new Ethereum escrow standard co-developed by Virtuals Protocol and the Ethereum Foundation's dAI team. Funds are locked in an auditable smart contract, not held by the platform. See `ERC8183_ESCROW.md` for the full technical mapping.

### Commenter Side (Supply)

1. **Browse bounties** — web dashboard sorted by payout, deadline, topic, difficulty
2. **Or discover via extension** — visit any URL, extension shows "Active bounty: $50/comment, 7 spots left"
3. **Write a comment** — in the extension sidebar or web interface, anchored to the URL
4. **Submit for review** — enters the company's approval queue
5. **Get paid** — on approval, funds release from escrow to commenter's wallet
6. **Build reputation** — approval rate, total earnings, and domain expertise compound into a public profile

### Organic Comments (No Bounty)

Anyone can comment on any URL for free, without a bounty. These are organic comments — they build the commenter's reputation and contribute to the page's discussion, but there's no payout. This keeps the product useful even on pages without active bounties and gives new commenters a way to build track record before claiming bounties.

---

## Quality Gate

The bounty poster is the primary quality gate. They wrote the brief, they approve the work. This is the simplest model and maps directly to how Code4rena, Immunefi, and freelance marketplaces work.

**Tier 1 (MVP): Company approval**
- Company reviews each submission against their brief
- Approve → payout releases
- Reject → commenter can revise or forfeit
- Simple, works at low volume

**Tier 2 (Scale): Reputation-weighted access**
- Commenters build reputation scores from approval rates and community upvotes
- Higher-rep commenters get priority access to bigger bounties
- Low-rep commenters are restricted to smaller bounties until they build track record
- This is the Stack Overflow privilege model — earn trust, unlock access

**Tier 3 (Future): Community curation**
- For organic (non-bounty) comments, other users stake on comment quality
- Bridging algorithm (Community Notes style) surfaces comments trusted across different perspectives
- Curators who consistently identify quality earn curation rewards

---

## What Companies Get

| Value | Comparable Spend |
|-------|-----------------|
| **Public trust signal** — verified, human-readable explanations on their contracts | Audits: $50K-$250K |
| **User education** — reduces Discord/Telegram support volume | Community managers: $5K-$15K/mo |
| **Community engagement** — real discussion on their pages, not just their Discord | Quest campaigns (Layer3/Galxe): $10K-$50K |
| **SEO/discoverability** — comments indexed and associated with their URLs | Content marketing: $5K-$20K/mo |
| **Governance participation** — informed voters who actually read the proposal | Proxy advisory (TradFi): $1B+ market |

A company posting a $500 bounty for 10 quality comments is getting trust signaling + user education + engagement for less than a single day of a community manager's salary.

---

## What Commenters Get

| Value | Details |
|-------|---------|
| **Direct payment** | $5-$500 per approved comment depending on bounty |
| **Portable reputation** | Public profile with approval rate, earnings, domain tags |
| **Access to bigger bounties** | Higher rep → priority access to premium listings |
| **Domain expertise signal** | "This person has 47 approved comments on DeFi contracts with 94% approval rate" |
| **Compounding returns** | Reputation makes you more competitive for future bounties (like a Code4rena warden's leaderboard rank) |

---

## The Browser Extension

The extension serves both sides:

**For commenters:**
- Visit any URL → see active bounties ("$50/comment, 7 spots left")
- Open sidebar → see existing comments (both bounty-funded and organic)
- Write and submit comments directly from the sidebar
- Browse personal bounty dashboard (claimed, pending review, approved, paid)

**For readers (non-commenters):**
- Visit any URL → see expert comments funded by the project itself
- This is the end-user value — you're browsing Etherscan and you see that the project paid for 10 expert explanations of their contract. That's a trust signal.

**For companies:**
- The extension is distribution. Every extension user sees their funded comments on their pages. The more extension installs, the more eyeballs on their bounty-funded content.

---

## Bounty Structures

Three models, company chooses:

### Fixed Per-Comment
- Company sets $/comment (e.g., $50)
- First N approved comments get paid
- Best for: "We want 10 explanations of our contract functions"

### Prize Pool
- Company deposits a pool (e.g., $1,000)
- Top N comments (ranked by company or community vote) split the pool
- Best for: "We want the best risk analysis of our protocol — top 5 split $1K"

### Standing Bounty
- Always-on budget (e.g., $500/month)
- New comments approved on rolling basis until budget exhausted, then refills
- Best for: governance proposals, docs, ongoing engagement

---

## Revenue Model

| Revenue Stream | Source | Take Rate |
|----------------|--------|-----------|
| Bounty fees | % of every bounty payout | 10-15% |
| Featured listings | Companies pay for prominent placement in bounty feed | Flat fee |
| Data API | Aggregated comment data sold to institutions/agents | Subscription |
| Premium commenter tools | Analytics, notifications, early access to bounties | Subscription |

At 15% take rate on bounties:
- 100 bounties/month × $500 avg = $50K GMV → $7.5K revenue
- 1,000 bounties/month × $500 avg = $500K GMV → $75K revenue
- Break-even for small team: ~$500K-$1M annual GMV

---

## Infrastructure: ERC-8183 Escrow

Every bounty runs on ERC-8183, the Ethereum standard for escrowed job execution (published March 10, 2026 by Virtuals Protocol + Ethereum Foundation dAI team).

**Why this matters:**
- Funds are locked in an auditable smart contract, not held by the platform
- Creators are protected — once funded, only the evaluator (project) can reject
- Automatic expiry refunds if nobody acts before the deadline
- Hooks enable extensibility (reputation updates on approval, KYC checks on funding, minimum rep thresholds for claiming)
- Composable with ERC-8004 (on-chain reputation) and x402 (micropayments for AI agent queries in Phase 2)

**The UX is abstracted.** Creators see "Write this, earn $50." Behind the scenes: ERC-8183 job → USDC escrow on Base → Privy embedded wallet → off-ramp to fiat if they want. No transaction signing, no gas fees visible to the user.

**This also bridges to agent commerce.** ERC-8183 was built for AI agents. Comment Protocol starts with human clients and human providers. But the same escrow primitive means an AI agent could post a bounty, fund it, and evaluate submissions — no code changes needed. Humans today, agents tomorrow, same infrastructure.

See `ERC8183_ESCROW.md` for the full technical analysis.

---

## Token Role (Future, Post-PMF)

The token is NOT required for the MVP. Start with USDC payments on Base via ERC-8183 escrow. Introduce the token only after proving the marketplace works.

When/if token launches:

| Function | Mechanism |
|----------|-----------|
| **Payment discount** | Companies get 10-20% discount paying bounties in $COMMENT vs USDC |
| **Reputation staking** | Commenters stake $COMMENT to boost their reputation score and get priority bounty access |
| **Curation staking** | Curators stake $COMMENT on comment quality; earn if aligned with consensus, slashed if not |
| **Governance** | Token holders vote on protocol parameters (fee rates, minimum bounty, reputation thresholds) |
| **Buyback** | Protocol uses fee revenue to buy back and burn $COMMENT |

The token creates a flywheel: companies buy $COMMENT for discounts → token demand increases → commenters earn $COMMENT → commenters stake for reputation → reduced circulating supply → price appreciation → more companies want to use the platform for trust signaling.

But this is Phase 2. Phase 1 is: do companies post bounties? Do commenters claim them? Does quality emerge? All answerable without a token.

---

## MVP Scope (v0.1)

**Build:**
- Web dashboard: companies post bounties, commenters browse and claim
- Bounty detail page: brief, payout, deadline, submissions
- Simple approval flow: company approves/rejects submissions
- Commenter profiles: approval rate, earnings, comment history
- Browser extension: shows active bounties on current page + existing comments + submit flow
- Payment: USDC on Base via ERC-8183 escrow, Privy embedded wallets (crypto abstracted away from users)

**Don't build:**
- Token
- Curation staking
- Community voting
- AI quality scoring
- Prize pool / ranking mechanics (start with fixed per-comment only)

**Launch strategy:**
1. Recruit 5-10 companies to post founding bounties (target: projects that just completed audits and want public explanations)
2. Recruit 20-50 founding commenters (target: crypto analysts, governance participants, DeFi researchers)
3. Seed with $5K-$10K in bounties across 10-20 high-traffic URLs
4. Measure: do commenters produce quality work? Do companies approve? Do extension users find the comments useful?

---

## Competitive Position

| Competitor | What They Do | How We're Different |
|------------|-------------|-------------------|
| **Glewee / Collabstr** | UGC marketplace for social media content | We're UGC for crypto pages — content is permanent + contextual, not ephemeral social posts |
| **Code4rena / Immunefi** | Security audits + bug bounties (private findings) | We're public-facing explanations, not private bug reports |
| **Layer3 / Galxe** | On-chain quest campaigns (mechanical tasks) | We're knowledge work (write a useful analysis), not mechanical tasks (bridge to L2) |
| **Scale AI / AfterQuery** | Data annotation + expert datasets for AI labs | We're project-commissioned UGC, not enterprise data labeling. But our corpus becomes AI-queryable in Phase 2 |
| **Kled.ai** | Consumer data marketplace (raw uploads for AI training) | We're expert knowledge work with company approval, not raw data uploads |
| **Etherscan Disqus** | Free, unmoderated comments | We're bounty-funded, quality-gated, with reputation |
| **Kaito** | AI-scored attention metrics | We're human-written, company-approved content |

The gap: **nobody is running a UGC marketplace for expert content on crypto pages.** UGC platforms do social media. Quest platforms do mechanical tasks. Audit platforms do private security work. Data marketplaces sell to AI labs. We produce **public-facing, human-readable content anchored to project pages** — the trust layer every visitor sees.

See `MARKET_LANDSCAPE.md` for the full competitive analysis across UGC, data annotation, and crypto bounty markets.
