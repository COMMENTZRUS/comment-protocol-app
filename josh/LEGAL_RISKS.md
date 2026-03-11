# Legal Risk Summary

## P0 — Existential

### Securities (Howey Test)
$COMMENT token with staking tiers + yield + prize pools almost certainly fails all four Howey prongs:
1. Investment of money (staking $2-$2M) ✓
2. Common enterprise (shared treasury, BBB) ✓
3. Expectation of profit (yield + prizes + token appreciation) ✓
4. Efforts of others (protocol team runs relayer, indexer, BBB) ✓

**Action:** Engage securities counsel BEFORE any token issuance. Consider restructuring so commenting rewards are purely labor-based.

### Money Transmission
Relayer processing $0.02 upvotes is textbook money transmission under FinCEN 2019 guidance. No de minimis exception.
- NY BitLicense required ($100K+ legal, 12-18 months)
- 47+ state licenses needed
**Action:** Architect Relayer as non-custodial. Smart contract handles fee routing, not an intermediary.

## P1 — Serious

### Gambling
Prize pools paying based on ranking = contest/gambling depending on jurisdiction.
- "Skill vs. chance" is the battleground
- Daily payouts with staking requirement looks like a casino loyalty program
**Action:** Commission skill-vs-chance analysis. Implement Alternative Method of Entry (AMOE).

### Privacy (GDPR)
Extension sees every URL user visits. Even without storing it, processing the URL for thread lookup = processing under GDPR Article 4(2).
**Action:** Process only domain client-side. Implement granular consent. Conduct DPIA before EU launch.

### Tax Reporting
Users earning daily payouts = taxable income. >$600/year requires 1099 issuance. Privy's KYC-light likely insufficient.
**Action:** Build 1099 infrastructure or collect sufficient KYC.

## P2 — Manageable

### Third-Party ToS
Injecting sidebar into YouTube/Reddit violates their ToS. Contractual issue, not criminal (per hiQ v. LinkedIn).
**Action:** Prepare C&D response strategy. Don't depend on any single platform.

### Content Liability
Section 230 likely protects. But CSAM detection is legally required regardless of decentralization.
**Action:** Implement reporting mechanism, DMCA process.

## Recommended Structure
Cayman Islands Foundation Company + US Operating LLC (Wyoming or Delaware). Engage counsel before token issuance.
