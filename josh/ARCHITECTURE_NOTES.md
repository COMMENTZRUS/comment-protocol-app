# Architecture Notes (From Audit)

Key technical decisions validated across expert audits. Updated 2026-03-11 for bounty marketplace model.

---

## Storage: PostgreSQL First, Decentralize Later

Every auditor converged: **PostgreSQL is the primary data store.** IPFS/Arweave is a decentralization guarantee, not a performance path. Never read from IPFS on the hot path.

- Sign comments client-side (same key scheme works later for on-chain)
- Store signatures in DB — can migrate to on-chain anchoring later
- The signed messages are identical whether you anchor them on Solana or store them in PostgreSQL

## Real-Time: SSE, Not WebSocket

SSE goes through CDNs (Cloudflare), is dramatically simpler to scale, and Comment Protocol likely doesn't need bidirectional communication. Switch to WebSocket only if confirmed bidirectional requirement emerges.

## Solana: 2 Programs, Not 4

If/when we go on-chain:
1. **CommentAnchor** — Merkle root of comments per URL (PDA from URL hash)
2. **RewardDistributor** — Fork Jito's audited Merkle distributor

Staking tiers and sequencing stay off-chain initially.

## Extension: Thin Client, Thick Server

- Extension fetches config from API on startup (feature flags, endpoints)
- Comment rendering rules, sorting logic, scoring — all server-driven
- Minimizes Chrome Web Store update dependency
- Use floating icon (like Intercom), not persistent sidebar
- Extension shows active bounties on current URL ("$50/comment, 7 spots left")
- Commenters can submit directly from extension sidebar

## Bounty Marketplace: Key Architecture Decisions

- **Escrow: ERC-8183 on Base from day 1.** Every bounty is an ERC-8183 job. USDC escrow, trustless, auditable. No platform-held funds. See `ERC8183_ESCROW.md` for the full mapping.
- **Wallet: Privy embedded wallets.** Both projects and creators get wallets via social login. No MetaMask, no seed phrases, no gas fees visible to users. Privy handles gas sponsorship on Base.
- **Approval flow:** Company reviews submissions in web dashboard. Calls `complete()` (approve → funds release) or `reject()` (refund). `evaluator = client` for MVP — the project is both the buyer and the evaluator.
- **Bounty states map to ERC-8183 states:** Open → Funded → Submitted → Completed/Rejected/Expired. State transitions are on-chain, not server-computed.
- **Off-chain matching, on-chain settlement.** Bounties are listed and browsed on the web dashboard (off-chain). ERC-8183 job is created on-chain only when a creator claims a spot and the project funds. This minimizes gas costs.
- **One submission per creator per bounty.** Enforced by `UNIQUE(bounty_id, author_id)` in the off-chain DB and by the ERC-8183 provider assignment (one provider per job).
- **Organic comments** (no bounty) are off-chain only. They share URL normalization and extension UI but have no escrow/payment flow.
- **Reputation** is computed server-side for MVP (approval rate + total earnings + domain tags). Phase 2: ERC-8004 on-chain attestations for portable, verifiable reputation. ERC-8183 hooks can update ERC-8004 scores automatically on `complete()` and `reject()`.

## Composability Stack

| Standard | Function | Comment Protocol Use |
|----------|----------|---------------------|
| **ERC-8183** | Job escrow (fund → submit → evaluate → pay) | Every bounty is an ERC-8183 job |
| **ERC-8004** | Trust and discovery (on-chain reputation) | Creator reputation, project trust signals (Phase 2) |
| **x402** | HTTP micropayments | AI agents paying for annotation data via API (Phase 3) |

These three standards together create a full loop: discover qualified creators (8004) → escrow a job (8183) → creator delivers → approval updates reputation (8004) → AI agents query the data (x402).

## Chain Choice: Base

- Low gas (~$0.04 per full bounty lifecycle)
- Native USDC support (Coinbase backing)
- EVM-compatible (ERC-8183 deploys as-is)
- Privy has first-class Base support
- Coinbase Smart Wallet for gas sponsorship

## URL Normalization: Three-Tier Pipeline

1. **Syntactic** (deterministic): lowercase, resolve encoding, strip defaults, sort params
2. **Domain-specific rules** (curated): top 100 domains have custom rules
3. **Fallback heuristic** (lossy): strip known tracking params (utm_*, fbclid, gclid)

## Staking (If Validated): 3 Tiers, Not 7

| Tier | Stake | Multiplier |
|------|-------|------------|
| Free | $0 | 1× (rate-limited) |
| Contributor | $20-200 | 3× |
| Patron | $2,000+ | 10× |

No "Sovereign" tier. No "Infinite" priority. Cap multipliers.

## Infra Costs (Realistic)

| Scale | Monthly Cost |
|-------|-------------|
| 10K MAU | ~$50 (Hetzner VPS) |
| 100K MAU | ~$330 |
| 1M MAU | ~$1,500 |

Infrastructure is not the bottleneck.

## GPS/Physical Domains: Kill at Launch

Proof-of-proximity is unsolved without hardware. Different product, different users, different stack. Defer entirely until core product has PMF.
