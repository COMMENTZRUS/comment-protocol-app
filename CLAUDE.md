# Comment Protocol

## Project Status
Pre-product. Landing page rebuilt (dark mode, clean). Pivoting to bounty marketplace v0.1.

## What This Is
A **UGC marketplace for crypto pages.** Projects commission expert content — contract explanations, risk analyses, governance summaries — anchored to their URLs, and creators earn for delivering it. Projects set the budget, brief, and quality bar. Creators submit, projects approve, funds release from escrow.

Think: Glewee for crypto. Or Layer3, but the task is "write something useful" instead of "bridge to L2."

## What This Is NOT (Yet)
- Not a token launch (token is post-PMF, Phase 2+)
- Not "comment on any URL for free" (that's the Etherscan/Disqus ghost town)
- Not "pay everyone to comment everywhere" (that's Steemit spam collapse)
- The whitepaper is aspirational, not a build spec

## Key Decision
Build a bounty marketplace MVP to validate: do companies post bounties? Do commenters claim them? Does quality emerge?

## Tech Stack (Current → Target)
- **Current:** Next.js 16, React 19, Privy, Tailwind CSS 4, TypeScript
- **Target v0.1:** Chrome extension + bounty dashboard + Next.js API + PostgreSQL on Hetzner VPS
- **Auth:** Google OAuth for v0.1 (switch to Privy when adding wallet features)
- **Payments:** ERC-8183 escrow (USDC on Base) — trustless from day 1, crypto abstracted via Privy
- **Real-time:** SSE (not WebSocket)
- **Package manager for this repo:** npm (not bun — this repo uses npm/package-lock.json)

## Build Constraints
- Webpack only (not Turbopack) — Privy compatibility
- React Compiler disabled — conflicts with Privy
- `.npmrc` has `legacy-peer-deps=true` — required for Privy dependency tree

## Architecture Principles
- PostgreSQL is the primary data store. IPFS/Arweave is a future decentralization layer, not a performance path.
- Extension should be a thin client. Rendering rules, sorting, scoring — all server-driven.
- URL normalization is an ongoing problem, not a one-time solve. Three-tier pipeline.
- No on-chain until PMF is validated.
- Escrow is ERC-8183 on Base from day 1. Trustless, auditable, agent-ready.
- One submission per creator per bounty. Project approval is the quality gate.
- Privy embedded wallets abstract crypto away — users see social login + fiat off-ramp.

## File Structure
- `josh/` — Technical audit, specs, architecture notes (Josh's workspace)
  - `josh/BOUNTY_MECHANICS.md` — **Core doc:** full UGC marketplace / bounty model
  - `josh/ERC8183_ESCROW.md` — How ERC-8183 powers the escrow (technical foundation)
  - `josh/MARKET_LANDSCAPE.md` — UGC + data annotation + crypto bounty market analysis
  - `josh/V0_SPEC.md` — MVP build plan
  - `josh/POSITIONING_AUDIT.md` — 10-dimension competitive analysis
  - `josh/README.md` — Boss-facing summary of everything
- `src/app/` — Current Next.js landing page (needs bounty model update)
- `PRIVY_CHECKLIST.md` — Privy integration troubleshooting

## Important Context
- Audit in `josh/AUDIT.md` — 12-dimension expert analysis, rated D+ overall but fixable with bounty model
- Bounty mechanics in `josh/BOUNTY_MECHANICS.md` — the core product model
- v0.1 spec in `josh/V0_SPEC.md` — 2-3 week bounty marketplace validation plan
- Landing page is rebuilt but copy still says "Comment on any page" — needs update to bounty model
- Historical context: universal comment layers have failed 5+ times. The bounty model is different — companies fund specific pages, not open commenting.
