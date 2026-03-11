# Landing Page Redesign Spec

**Date:** 2026-03-10
**Status:** Ready to build
**Estimate:** ~7-8 hours

---

## Design Decisions (Locked)

| Decision | Choice |
|----------|--------|
| Background | Dark mode only, `#0A0A0A` (near-black) |
| Accent | Indigo `#6366F1` (hover: `#818CF8`) |
| Fonts | Inter (sans) + JetBrains Mono (mono) via `next/font` |
| Hero | Centered headline + browser mock demo |
| CTA | "Get Early Access" → email capture scroll |
| Page length | ~4 screens (Hero → How It Works → Demo → Early Access → Footer) |
| Motion | Framer Motion, <15KB budget. Staggered fade-ups, no bounce. |

## Color Tokens

```css
--bg:             #0A0A0A    /* page background */
--bg-elevated:    #141414    /* cards, browser chrome */
--bg-subtle:      #1A1A1A    /* hover states */
--border:         #262626    /* dividers, card borders */
--text-primary:   #FAFAFA    /* headlines */
--text-secondary: #A1A1A1    /* body text */
--text-tertiary:  #6B6B6B    /* captions, labels */
--accent:         #6366F1    /* CTAs, links */
--accent-hover:   #818CF8    /* hover state */
--accent-glow:    rgba(99, 102, 241, 0.15)
```

## Page Sections

### 1. Hero
- Badge: "Now in Early Access" pill
- Headline: "Comment on any page on the internet."
- Subline: "A browser extension that adds a comment layer to every URL. Your reputation travels with you."
- CTA: "Get Early Access" (primary, scrolls to email capture) + "View on GitHub" (secondary)
- Visual: BrowserMock component showing Etherscan + comment sidebar

### 2. How It Works
- Eyebrow: "How it works"
- 3 cards in a row:
  1. Install the extension — Add to Chrome. One click, no wallet required.
  2. Visit any URL — The sidebar shows existing comments in real time.
  3. Join the conversation — Sign in to comment. Your identity works across every site.

### 3. Demo Section
- Larger BrowserMock, animated comments appearing on scroll
- Section header: "Context where you need it"
- Subline: "See what auditors, developers, and traders have flagged — right in your browser."

### 4. Early Access
- Full-bleed bg-elevated background
- Headline: "Get early access"
- Email capture: single input + button
- Trust: "No spam. Unsubscribe anytime."
- Success: "You're on the list."

### 5. Footer
- Wordmark left, links right (GitHub, Twitter, Docs)
- No mega-footer

## Browser Mock Content

Show Etherscan contract page (UNI token: 0x1f9840...004ba) with comment sidebar.

Demo comments:
1. vitalik.eth · 2h · +14 — "This contract has a known reentrancy vector in the swap function."
2. ↳ samczsun.eth · 1h · +6 — "Confirmed. The fix is in the pending governance proposal."
3. chainsleuth · 45m · +3 — "Wallet is linked to the same cluster flagged in the Euler exploit."

Sidebar header: "12 comments" + "Add a comment..." input with blinking cursor.

## Animation

- Hero: headline clips in from below, staggered 80ms per word, 600ms total
- Comments: staggered fade-up, 150ms delay between each, 300ms duration
- Feature cards: fade-up on scroll, 120ms stagger
- CTA button: subtle glow on hover
- Easing: cubic-bezier(0.16, 1, 0.3, 1) globally
- NO: particles, parallax, scroll-jacking, bounce, loop

## Component Structure

```
components/
  hero.tsx
  how-it-works.tsx
  feature-card.tsx
  demo-section.tsx
  browser-mock.tsx
  etherscan-mock.tsx
  comment-sidebar.tsx
  comment.tsx
  early-access.tsx
  email-capture.tsx
  footer.tsx
  section-header.tsx
  badge.tsx
```

## Kill List (Remove from current page)

- [ ] Comic Sans font
- [ ] Starfield PNG background
- [ ] Lime green CTA (#84cc16)
- [ ] "A Universal Comment Layer for the Universe"
- [ ] "make $2 to $200 dollars a day"
- [ ] "Add Me to the Airdrop"
- [ ] "You've been added to the whitelist"
- [ ] White cards with 2px black borders
- [ ] Confetti emoji
- [ ] All Privy auth on landing page (move to app)
