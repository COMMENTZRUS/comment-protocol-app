# Comment Protocol

## Project Status
Pre-product. Current state is a Privy airdrop landing page. Pivoting to v0.1 validation.

## What This Is
A browser extension that lets users comment on any URL. Think "universal comment layer."

## What This Is NOT (Yet)
- Not a token launch
- Not a staking platform
- Not a treasure hunt app
- The whitepaper is aspirational, not a build spec

## Key Decision
Build the simplest possible comment layer first. Validate demand before adding crypto mechanics.

## Tech Stack (Current → Target)
- **Current:** Next.js 16, React 19, Privy, Tailwind CSS 4, TypeScript
- **Target v0.1:** Chrome extension + Next.js API + PostgreSQL on Hetzner VPS
- **Auth:** Google OAuth for v0.1 (switch to Privy when adding wallet features)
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

## File Structure
- `josh/` — Technical audit, specs, architecture notes (Josh's workspace)
- `src/app/` — Current Next.js landing page
- `PRIVY_CHECKLIST.md` — Privy integration troubleshooting

## Important Context
- Audit in `josh/AUDIT.md` — 12-dimension expert analysis, rated D+ overall
- v0.1 spec in `josh/V0_SPEC.md` — 2-week validation plan
- The current landing page needs a full rebuild (Comic Sans airdrop page)
- Historical context: universal comment layers have failed 5+ times (Google Sidewiki, Genius, Dissenter). Our angle is pages with NO native comments (Etherscan, DeFi apps).
