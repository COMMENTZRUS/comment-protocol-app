# Architecture Notes (From Audit)

Key technical decisions validated across expert audits.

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
