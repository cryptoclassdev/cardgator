# CardGator 2.0 Design Document

**Date**: January 19, 2026
**Status**: Approved for Implementation

## Executive Summary

CardGator transforms from a functional comparison tool into a premium, authoritative destination for crypto card discovery. The redesign combines photorealistic 3D card visualization, personalized match scoring, and editorial depth to become the "Wirecutter for crypto cards."

**Core Value Proposition**: Users don't just compare specs—they discover which card is *theirs*.

---

## 1. Design Vision

### Aesthetic Direction

**Premium Fintech + Editorial + Playful Personalization**

- **Foundation**: Clean, minimal, generous whitespace. Typography-led hierarchy using Inter or Plus Jakarta Sans. Light mode default with optional dark mode.
- **Color System**: Neutral base (whites, warm grays) with orange accent (#FF5500) reserved for CTAs and match scores. Issuer brand colors appear subtly on card profiles.
- **Motion Philosophy**: Purposeful, not decorative. Animations respond to user actions—adjusting preferences, hovering cards, revealing details. Nothing moves without reason.
- **Trust Signals**: Editorial badges, last-updated timestamps, clear sourcing. The design communicates "we did the research."

### The Feel

Apple's product pages meets NerdWallet's utility meets Stripe's polish. Premium enough to trust with financial decisions, engaging enough to enjoy using.

---

## 2. 3D Card System

### Three.js Card Renderer

Each card is a real-time 3D object built with Three.js and React Three Fiber.

**Geometry & Materials**
- Realistic card proportions (85.6mm × 53.98mm ratio) with subtle rounded corners and edge thickness
- PBR (physically-based rendering) with metallic/roughness maps
- Metal cards look metallic; plastic cards have subtle matte sheen
- Card designs applied as dynamic textures—logo, chip, network emblem, card name positioned accurately

**Lighting & Environment**
- Soft studio-style lighting with subtle reflections
- Environment map for realistic reflections on metallic cards
- Gentle ambient occlusion for depth

**Interactions**

| State | Behavior |
|-------|----------|
| Idle | Cards float with subtle vertical oscillation (2-3px, slow) |
| Hover | Card tilts toward cursor (parallax, max 15°), reflection shifts |
| Click/drag | Full rotation control—users can spin to inspect |
| Flip | Smooth 180° rotation to reveal back with match score badge |

**Performance Optimizations**
- Lazy initialization—only render cards in viewport
- Maximum 6 3D cards rendered simultaneously; others show optimized placeholders
- LOD reduction for cards in lists vs. hero/detail views
- Graceful fallback to high-quality static images if WebGL unavailable
- Dynamic imports for Three.js code (not loaded until cards visible)

---

## 3. Personalization Engine

### Match Score Algorithm

Each card receives a 0-100% match score based on user inputs. The algorithm weighs:

| Factor | Description |
|--------|-------------|
| Spending alignment | How well reward categories match user's spending breakdown |
| Fee tolerance | Annual fee vs. projected rewards (break-even analysis) |
| Crypto preferences | Does the card support coins the user holds/wants? |
| Requirements fit | Can user meet staking requirements? Supported country? |
| Priority matching | User's stated priorities (maximize rewards vs. minimize fees vs. premium perks) |

### Personalization Controls

A persistent, collapsible panel accessible throughout browsing:

```
Monthly Spending
├─ Dining & Restaurants    [$____]
├─ Groceries              [$____]
├─ Travel                 [$____]
├─ Online Shopping        [$____]
└─ Everything Else        [$____]

Your Priorities
[=========>    ] Rewards ←→ Low Fees

Crypto You Hold
[ ] BTC  [ ] ETH  [ ] CRO  [ ] BNB  ...

Willing to Stake?
( ) Yes  ( ) No  ( ) Depends on amount
```

### Dynamic Response

As users adjust inputs:
- Cards smoothly re-sort by match score
- Match percentages animate to new values
- "You'd earn ~$X/year" appears beneath each card
- Low-match cards fade slightly (not hidden, just de-emphasized)
- Tooltip explains score: "Great rewards on dining, but requires staking you indicated you'd skip"

### State Persistence

Personalization state stored in Zustand, persisted to localStorage. Users return to their configured view.

---

## 4. Editorial Content System

### Card Profile Structure

Each card page becomes a mini-review:

```
┌─────────────────────────────────────────────────┐
│  [3D Card Hero - Interactive]                   │
│                                                 │
│  Crypto.com Obsidian Card                       │
│  ★★★★½  Editor's Rating                        │
│  "The ultimate status card for serious hodlers" │
└─────────────────────────────────────────────────┘

│ 92% Match for You │ You'd earn ~$2,400/year │
```

**Quick Take**: 2-3 sentence editorial summary. Who it's for, what makes it special, the honest trade-off.

**Best For**:
- ✓ High spenders ($5k+/month)
- ✓ CRO believers willing to stake
- ✓ Frequent travelers (lounge access)
- ✗ Not for: Casual users, staking-averse

**Pros & Cons**:
- ✓ Industry-leading 5% rewards
- ✓ Premium perks (Netflix, Spotify, lounges)
- ✓ No foreign transaction fees
- ✗ $400k staking requirement
- ✗ Rewards paid in CRO (volatile)

**How It Compares**: Contextual comparison callouts. "Earns 2.5x more than Coinbase Card on base spending, but requires significant staking commitment."

### Editorial Badges

Displayed on cards in listings:

| Badge | Meaning |
|-------|---------|
| Editor's Pick | Best overall in category |
| Best Value | Highest rewards-to-fee ratio |
| No Brainer | Great card with zero barriers |
| Power User | High ceiling, high requirements |

### Content Freshness

Each profile shows "Last reviewed: Jan 2026" with changelog for major updates (rate changes, new perks, discontinued features).

---

## 5. Homepage & Navigation

### Homepage Layout

```
┌─────────────────────────────────────────────────────┐
│ [Sticky Header]                                     │
│ Logo    All Cards    Compare    Learn     [Country] │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│                    HERO SECTION                     │
│                                                     │
│    Find Your Perfect Crypto Card                    │
│    Compare 50+ cards. Personalized to you.          │
│                                                     │
│    [3D cards floating in subtle orbit animation]    │
│                                                     │
│    [ Get Personalized Recommendations ]             │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│ FEATURED PICKS (horizontal scroll)                  │
│ ┌──────────┐ ┌──────────┐ ┌──────────┐             │
│ │ Editor's │ │  Best    │ │  Best    │             │
│ │   Pick   │ │  Value   │ │ No-Fee   │  →          │
│ │ [3D Card]│ │ [3D Card]│ │ [3D Card]│             │
│ └──────────┘ └──────────┘ └──────────┘             │
└─────────────────────────────────────────────────────┘

┌──────────────────┬──────────────────────────────────┐
│ PERSONALIZATION  │  CARD GRID                       │
│ PANEL            │  [Cards sorted by match score]   │
│                  │                                  │
│ [Controls]       │  Each card shows:                │
│                  │  - 3D render                     │
│ [Filters]        │  - Match percentage              │
│                  │  - Projected earnings            │
│                  │  - Editorial badge (if any)      │
└──────────────────┴──────────────────────────────────┘
```

### Navigation Structure

| Route | Purpose |
|-------|---------|
| / | Homepage with personalized card grid |
| /cards/[slug] | Individual card profile with full editorial |
| /compare | Side-by-side comparison (up to 4 cards) |
| /learn | Editorial hub—guides, basics, news |

### Responsive Behavior

| Breakpoint | Layout |
|------------|--------|
| Desktop | Side panel + 3-column grid |
| Tablet | Collapsible panel, 2-column grid |
| Mobile | Bottom sheet for personalization, single column, swipe gestures |

---

## 6. Comparison Experience

### Comparison Page Layout

```
┌───────────────┬───────────────┬───────────────┐
│   [3D Card]   │   [3D Card]   │   [3D Card]   │
│   Obsidian    │   Icy White   │   Coinbase    │
│   94% Match   │   87% Match   │   76% Match   │
│  ~$2,400/yr   │  ~$1,800/yr   │  ~$960/yr     │
└───────────────┴───────────────┴───────────────┘
```

### Spending Projection Chart

Animated horizontal bar chart showing yearly earnings per card based on user inputs.

### Head-to-Head Table

| Category | Card A | Card B | Card C |
|----------|--------|--------|--------|
| Annual Fee | ✓ Best | - | - |
| Base Rewards | ★ Best | - | - |
| Staking Req. | - | - | ✓ None |

Legend: ★ = Best in category, ✓ = Meets criteria

### Comparison Interactions

- **Drag to reorder**: Cards can be rearranged
- **Quick add**: "Add another card" opens mini-search
- **Winner highlights**: Subtle pulse on winning metrics
- **Expandable rows**: Click category for detailed breakdown
- **Share comparison**: Generate shareable link

### Verdict Section

```
🏆 Obsidian is your best match

"You'd earn $1,440 more per year than your next best
option, and the lounge access aligns with your travel
spending."

[ Apply Now → ]
```

---

## 7. Technical Architecture

### Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 16 (App Router) |
| 3D Rendering | Three.js + React Three Fiber |
| Animation | Framer Motion (UI), GSAP (complex sequences) |
| Styling | Tailwind CSS 4 + CSS variables |
| State | Zustand (persisted to localStorage) |
| Data | Static JSON + ISR (revalidate: 3600) |

### Component Architecture

```
src/
├── components/
│   ├── 3d/
│   │   ├── CardScene.tsx        # Three.js canvas wrapper
│   │   ├── Card3D.tsx           # Single card mesh + materials
│   │   ├── CardTexture.tsx      # Dynamic texture generation
│   │   └── Lighting.tsx         # Shared lighting setup
│   ├── personalization/
│   │   ├── PersonalizationPanel.tsx
│   │   ├── SpendingInputs.tsx
│   │   ├── PrioritySlider.tsx
│   │   ├── CryptoSelector.tsx
│   │   └── MatchScore.tsx
│   ├── editorial/
│   │   ├── CardProfile.tsx
│   │   ├── ProsCons.tsx
│   │   ├── BestFor.tsx
│   │   └── EditorBadge.tsx
│   └── comparison/
│       ├── ComparisonGrid.tsx
│       ├── MetricRow.tsx
│       ├── EarningsChart.tsx
│       └── Verdict.tsx
├── lib/
│   ├── matching/
│   │   ├── score.ts             # Match algorithm
│   │   ├── earnings.ts          # Reward projections
│   │   └── weights.ts           # Scoring weights
│   └── three/
│       ├── materials.ts         # PBR material presets
│       └── textures.ts          # Card texture utilities
├── stores/
│   └── personalization.ts       # Zustand store
└── data/
    ├── cards.json               # Card specs
    └── editorial.json           # Editorial content
```

### Extended Data Model

```typescript
interface CryptoCard {
  // Existing fields
  id: string;
  slug: string;
  name: string;
  issuer: string;
  network: "visa" | "mastercard" | "other";
  imageUrl: string;
  cardColor: string;
  annualFee: number;
  foreignTransactionFee: number;
  baseRewardsRate: number;
  maxRewardsRate: number;
  rewardsCurrency: string;
  rewardsCategories: RewardCategory[];
  supportedCoins: string[];
  stakingRequired: boolean;
  stakingAmount?: number;
  stakingCurrency?: string;
  cryptoEarnRate?: number;
  perks: Perk[];
  signupBonus?: SignupBonus;
  availableCountries: string[];
  officialUrl: string;
  lastUpdated: string;
  tier?: string;

  // New: Editorial content
  editorial: {
    rating: number;              // 1-5 stars (half-star increments)
    quickTake: string;           // 2-3 sentence summary
    bestFor: string[];           // Who should get this
    notFor: string[];            // Who should skip
    pros: string[];
    cons: string[];
    comparisons: string[];       // Contextual comparison callouts
    badge?: 'editors-pick' | 'best-value' | 'no-brainer' | 'power-user';
    lastReviewed: string;
  };

  // New: Category-specific rates for matching
  categoryRates: {
    dining: number;
    groceries: number;
    travel: number;
    online: number;
    other: number;
  };

  // New: 3D rendering config
  cardMaterial: 'metal' | 'plastic' | 'hybrid';
  cardFinish: 'matte' | 'glossy' | 'brushed';
}

interface PersonalizationState {
  spending: {
    dining: number;
    groceries: number;
    travel: number;
    online: number;
    other: number;
  };
  priorityBalance: number;       // 0 = all rewards, 100 = all low-fees
  cryptoHeld: string[];
  willingToStake: 'yes' | 'no' | 'depends';
  stakingLimit?: number;
  country: string;
}
```

### Performance Budget

| Metric | Target |
|--------|--------|
| First Contentful Paint | < 1.5s |
| Largest Contentful Paint | < 2.5s |
| Time to Interactive | < 3.5s |
| Three.js bundle (lazy) | < 150KB gzipped |
| Total JS | < 300KB gzipped |

---

## 8. Implementation Phases

### Phase 1: Foundation
- Set up Three.js + React Three Fiber
- Build basic 3D card component with hover interactions
- Implement Zustand store for personalization state
- Create personalization panel UI

### Phase 2: Match Algorithm
- Implement scoring algorithm
- Build earnings projection calculator
- Connect personalization inputs to card sorting
- Add match score display to cards

### Phase 3: Editorial System
- Extend data model with editorial fields
- Build card profile components (ProsCons, BestFor, etc.)
- Add editorial badges to card listings
- Create full card detail page redesign

### Phase 4: Homepage Redesign
- Build new hero section with floating 3D cards
- Implement featured picks section
- Integrate personalization panel with card grid
- Add responsive layouts

### Phase 5: Comparison Upgrade
- Redesign comparison page with 3D cards
- Build earnings projection chart
- Implement verdict generation
- Add share functionality

### Phase 6: Polish & Performance
- Optimize Three.js performance
- Add loading states and transitions
- Implement dark mode
- Final responsive QA

---

## 9. Success Metrics

| Metric | Target |
|--------|--------|
| Time to first personalization input | < 30 seconds |
| Comparison page visits (from homepage) | > 25% |
| Cards viewed per session | > 4 |
| Return visitor rate | > 30% |

---

## Appendix: Design Decisions

**Why Three.js over CSS 3D?**
CSS 3D can achieve basic transforms but lacks realistic lighting, reflections, and material properties. Three.js delivers the premium feel that differentiates CardGator.

**Why browse-first over quiz-first?**
Quizzes create friction. Browse-first respects users who know what they want while progressive personalization rewards those who engage deeper.

**Why match scores over raw comparison?**
"92% match" is instantly actionable. Comparing 15 data points across 4 cards requires cognitive load most users won't invest.
