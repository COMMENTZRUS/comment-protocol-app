# Landing Page Redesign Spec

**Date:** 2026-03-11 (Updated for bounty marketplace model)
**Status:** Pending — rebuild after boss confirms direction
**Estimate:** ~6-8 hours

---

## Design Decisions (Locked)

| Decision | Choice |
|----------|--------|
| Background | Dark mode only, `#0A0A0A` (near-black) |
| Accent | Indigo `#6366F1` (hover: `#818CF8`) |
| Fonts | Inter (sans) + JetBrains Mono (mono) via `next/font` |
| Hero | Thesis-driven headline, dual CTA |
| Page length | ~5 screens (Hero → How It Works → For Companies → For Commenters → Early Access → Footer) |
| Motion | Framer Motion, <15KB budget. Staggered fade-ups, no bounce. |

## Color Tokens

```css
--bg:             #0A0A0A    /* page background */
--bg-elevated:    #111111    /* cards, sections */
--bg-subtle:      #1A1A1A    /* hover states */
--border:         #1E1E1E    /* dividers */
--border-bright:  #2A2A2A    /* active borders */
--text-primary:   #F0F0F0    /* headlines */
--text-secondary: #8A8A8A    /* body text */
--text-tertiary:  #555555    /* captions, labels */
--accent:         #6366F1    /* CTAs, links */
--accent-hover:   #818CF8    /* hover state */
--accent-glow:    rgba(99, 102, 241, 0.12)
```

## Page Sections

### 1. Hero
- Headline: "Fund the comments your users need." (or similar — focus on the company buyer)
- Subline: "Post bounties for quality commentary on your contracts, governance proposals, and docs. Expert commenters earn for delivering."
- Dual CTA: "Post a Bounty" (primary) + "Start Earning" (secondary)
- No product screenshots yet — use the abstract thread visual until real product exists
- Stats bar (when available): "X bounties posted · $Y paid out · Z active commenters"

### 2. How It Works
- Two-track layout: Companies side and Commenters side
- **Companies:** Post a bounty → Set quality criteria → Review submissions → Approve & pay
- **Commenters:** Browse bounties → Write quality comments → Get approved → Get paid
- Compact, left-aligned, monospace step numbers

### 3. Why Companies Pay
- Trust signaling (like paying for audits, but public-facing)
- User education (reduce Discord/Telegram support volume)
- Community engagement (real discussion on your pages)
- Governance participation (informed voters who read the proposal)
- Comparable spend: audits ($50K-$250K), community managers ($5K-$15K/mo), quest campaigns ($10K-$50K)

### 4. For Commenters
- Direct payment ($5-$500 per approved comment)
- Portable reputation (approval rate, earnings, domain expertise)
- Compounding returns (higher rep → priority access to bigger bounties)
- Frame as reputation + earning, not just "make money commenting"

### 5. Early Access
- Full-bleed bg-elevated background
- Email capture: single input + button
- "No spam. Unsubscribe anytime."
- Success: "You're on the list."

### 6. Footer
- Wordmark left, @commentprotocol right
- No mega-footer, no GitHub link (not open source)

## Animation

- Hero: headline clips in from below, staggered 80ms per word, 600ms total
- Step items: staggered fade-up, 150ms delay between each, 300ms duration
- CTA button: subtle glow on hover
- Easing: cubic-bezier(0.16, 1, 0.3, 1) globally
- NO: particles, parallax, scroll-jacking, bounce, loop, fake product screenshots

## Component Structure

```
components/
  hero.tsx
  how-it-works.tsx
  why-companies-pay.tsx
  for-commenters.tsx
  early-access.tsx
  email-capture.tsx
  thread-visual.tsx
  footer.tsx
```

## Kill List (Remove from current page)

- [x] Comic Sans font
- [x] Starfield PNG background
- [x] Lime green CTA
- [x] "Add Me to the Airdrop"
- [x] "make $2 to $200 dollars a day"
- [x] All Privy auth on landing page
- [x] Fake Etherscan browser mock with fabricated quotes
- [ ] "Comment on any page on the internet" framing (update to bounty model)
- [ ] "Why every comment layer failed" consumer-facing graveyard (move to research docs only)
- [ ] Generic three-card "How it works" (replace with two-track company/commenter flow)
