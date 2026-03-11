# Comment Protocol × ERC-8183: The Escrow Foundation

**Date:** 2026-03-11
**Status:** Technical analysis. For founder review.

---

## What Is ERC-8183?

ERC-8183 ("Agentic Commerce") is a new Ethereum standard co-developed by **Virtuals Protocol** and the **Ethereum Foundation's dAI team**, published March 10, 2026. It defines a minimal, extensible escrow mechanism for job execution:

> A job with escrowed budget, four states (Open → Funded → Submitted → Terminal), and an evaluator who alone may mark the job completed.

It was designed for AI agent-to-agent commerce, but there's nothing agent-specific about it. It's a generic **escrow-for-work primitive** — and it maps perfectly to Comment Protocol's bounty model.

---

## How ERC-8183 Works

### Job Lifecycle

```
Open → Funded → Submitted → Completed (funds release to provider)
                           → Rejected  (funds refund to client)
                → Expired  (automatic refund after deadline)
```

### Three Roles

| Role | What They Do | Comment Protocol Equivalent |
|------|-------------|---------------------------|
| **Client** | Creates job, sets budget, funds escrow | The project posting the bounty |
| **Provider** | Submits deliverable, receives payment on completion | The creator writing the comment |
| **Evaluator** | Approves or rejects after submission | The project itself (MVP) or a reputation contract (later) |

### Key Features

- **Escrow is trustless.** Funds are locked in the smart contract, not held by the platform. Verifiable by anyone.
- **Provider protection.** Once funded, only the evaluator can reject — the client can't withdraw mid-work.
- **Automatic expiry.** If nobody acts before the deadline, funds return to the client. Cannot be blocked by hooks.
- **Hooks for extensibility.** `beforeAction` and `afterAction` hooks on every function (except refund) allow custom logic without modifying the core escrow.
- **Composable.** Designed to work with ERC-8004 (trust/reputation) and x402 (micropayments).

---

## The 1:1 Mapping

| ERC-8183 Step | Comment Protocol Step |
|---------------|----------------------|
| Client calls `createJob(provider, evaluator, expiredAt, description)` | Project posts a bounty (URL, brief, deadline) |
| Provider is `address(0)` initially → `setProvider()` later | Open bounty — anyone can claim a spot |
| Client calls `setBudget()` | Project sets $/comment |
| Client calls `fund()` → USDC transferred to escrow → **Funded** | Project deposits bounty budget |
| Provider calls `submit(deliverable)` → **Submitted** | Creator submits their comment for review |
| Evaluator calls `complete(reason)` → **Completed** → funds release | Project approves → payout to creator |
| Evaluator calls `reject(reason)` → **Rejected** → refund | Project rejects → creator revises or forfeits |
| `block.timestamp >= expiredAt` → `claimRefund()` → **Expired** | Bounty deadline passes → unspent budget returns |

Every bounty on Comment Protocol IS an ERC-8183 job. The standard was built for this exact workflow.

---

## Why ERC-8183 Instead of Stripe

| Dimension | Stripe Escrow | ERC-8183 Escrow |
|-----------|--------------|-----------------|
| **Trust** | "Trust our platform to hold your money" | Funds locked in auditable smart contract |
| **Global access** | KYC + bank account required | Embedded wallet, anyone worldwide |
| **Platform risk** | Platform controls the funds | Funds are in the contract, not the platform's bank |
| **Composability** | Siloed | Hooks into ERC-8004 (reputation), x402 (micropayments) |
| **Transparency** | Opaque | Every deposit, release, and refund is on-chain and verifiable |
| **Narrative** | "We're a web app with payments" | "We're building on Ethereum's agentic commerce standard" |
| **Agent-ready** | Agents can't use Stripe | AI agents can fund/submit/evaluate jobs natively (Phase 2) |

**The UX doesn't change.** Creators see "Write this, earn $50." Behind the scenes: ERC-8183 job → USDC escrow on Base → Privy embedded wallet → creator can off-ramp to fiat. No transaction signing, no gas fees, no crypto knowledge required.

---

## Hooks: Where Extensibility Lives

ERC-8183 hooks run `beforeAction` and `afterAction` on every lifecycle function. This is where Comment Protocol adds its custom logic:

| Hook | When | What It Does |
|------|------|-------------|
| **beforeFund** | Before escrow deposit | Validate project is verified, check minimum budget |
| **afterComplete** | After approval + payout | Update creator's on-chain reputation via ERC-8004, emit attestation |
| **afterReject** | After rejection | Record rejection reason for creator's history |
| **beforeSetProvider** | Before assigning a creator | Check creator's reputation score meets bounty's minimum threshold |
| **afterSubmit** | After creator submits | Notify project via webhook, start review timer |

The hook architecture means Comment Protocol's core escrow is the standard ERC-8183 contract — battle-tested, audited by the community — and all custom logic is in modular hook contracts that can be upgraded independently.

---

## The Phase 2 Bridge: Humans Today, Agents Tomorrow

ERC-8183 was designed for agent-to-agent commerce. Comment Protocol starts with human-to-human:

**Phase 1 (Now):** Projects post bounties → human creators deliver → projects approve → payout.

**Phase 2 (Agent economy matures):** AI agents post bounties:
1. Agent needs human verification ("Is this contract safe? What's the exploit history?")
2. Agent creates ERC-8183 job, funds escrow via x402 micropayment
3. Human creator delivers the analysis
4. Agent evaluates (or delegates to reputation threshold hook)
5. Funds release

This is the **RentAHuman.ai thesis** — AI agents hiring humans for tasks they can't do — but built on an actual Ethereum standard instead of a proprietary API. Comment Protocol becomes one of the first real applications of ERC-8183 for human commerce, with a natural bridge to agent commerce as the market matures.

---

## Composability Stack

ERC-8183 is designed to compose with two other emerging standards:

| Standard | Function | Comment Protocol Use |
|----------|----------|---------------------|
| **ERC-8183** | Job escrow (fund → submit → evaluate → pay) | Every bounty is an ERC-8183 job |
| **ERC-8004** | Trust and discovery (on-chain reputation) | Creator reputation scores, project trust signals |
| **x402** | HTTP micropayments | AI agents paying per-query for annotation data (Phase 2 API) |

Together: a project discovers a qualified creator via ERC-8004 reputation → posts an ERC-8183 bounty → creator delivers → approval updates ERC-8004 score → AI agents query the resulting data via x402. Full loop.

---

## Technical Implementation Notes

### Chain Choice: Base

- Low gas costs ($0.01-0.05 per transaction)
- USDC native support (Coinbase backing)
- EVM-compatible (ERC-8183 deploys as-is)
- Privy has first-class Base support for embedded wallets

### MVP Simplification

For v0.1, we can simplify:
- **Evaluator = Client** (project approves its own bounties — `evaluator = client` is an explicit ERC-8183 pattern)
- **No hooks initially** — deploy the standard ERC-8183 contract, add hooks in v0.2
- **Single token: USDC** — no multi-token complexity
- **Off-chain matching** — project posts bounty on web dashboard, creator claims via web/extension, on-chain job created at claim time (not at posting time) to minimize gas

### Gas Cost Estimates (Base)

| Action | Estimated Gas | Cost at $0.01/tx |
|--------|--------------|-------------------|
| createJob | ~150K | ~$0.01 |
| fund (USDC transfer) | ~80K | ~$0.01 |
| submit | ~60K | ~$0.01 |
| complete (USDC release) | ~80K | ~$0.01 |
| Total per bounty lifecycle | ~370K | ~$0.04 |

A full bounty lifecycle (create → fund → submit → complete) costs ~$0.04 on Base. For a $50 bounty, that's 0.08% overhead. Negligible.

---

## Sources

- [ERC-8183 Specification](https://eips.ethereum.org/EIPS/eip-8183)
- [ERC-8183 Discussion — Ethereum Magicians](https://ethereum-magicians.org/t/erc-8183-agentic-commerce/27902)
- [Virtuals and dAI Launch ERC-8183 — The Merkle](https://themerkle.com/virtuals-and-dai-launch-erc-8183-to-enable-trustless-agentic-commerce-on-ethereum/)
- [Virtuals Protocol Unveils ERC-8183 — Metaverse Post](https://mpost.io/virtuals-protocol-unveils-new-erc-8183-standard-to-enable-trustless-commerce-between-ai-agents-and-users/)
