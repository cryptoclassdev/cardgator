# Crypto Card Aggregator - Implementation Plan

## Project Overview

A web application for comparing crypto debit/credit cards globally. Users can search, filter, sort, and compare cards side-by-side without needing accounts.

## Tech Stack

- **Framework**: Next.js 14+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Data**: Static JSON (scraped from issuer sites, manually curated)
- **Deployment**: Vercel (recommended) or any static host

---

## Design System (Superheat-Inspired)

### Color Palette

```css
:root {
  /* Primary Accent */
  --accent: #FF5500;
  --accent-hover: #E64D00;

  /* Backgrounds */
  --bg-dark: #000000;
  --bg-light: #F0F0F0;
  --bg-white: #FFFFFF;

  /* Text */
  --text-primary-light: #000000;    /* On light backgrounds */
  --text-primary-dark: #FFFFFF;     /* On dark backgrounds */
  --text-secondary: #767676;

  /* Borders & Dividers */
  --border-light: rgba(0, 0, 0, 0.1);
  --border-dark: rgba(255, 255, 255, 0.24);
}
```

### Tailwind Config Colors

```javascript
// tailwind.config.ts
colors: {
  accent: {
    DEFAULT: '#FF5500',
    hover: '#E64D00',
  },
  dark: '#000000',
  light: '#F0F0F0',
  secondary: '#767676',
}
```

### Design Principles
- **High contrast sections**: Alternate between dark (#000) and light (#F0F0F0) backgrounds
- **Bold typography**: Large headings, clear hierarchy
- **Minimal aesthetic**: Generous whitespace, clean lines
- **Strategic accent**: Use orange (#FF5500) sparingly for CTAs, highlights, and key actions
- **Subtle borders**: Use low-opacity borders for separation without visual clutter

### Section Layout Pattern
```
[Dark Hero Section - Black bg, white text, orange accent]
[Light Content Section - Light gray bg, black text]
[Dark Feature Section - Black bg, white text]
[Light Cards Section - Light gray bg, black text]
[Dark CTA Section - Black bg, orange button]
```

---

## Core Features

### 1. Card Listing Page (Homepage)
- Display all cards in a sortable table/grid
- Inline comparison with sortable columns
- Filters panel (sidebar or top bar)
- Country auto-detection with manual override

### 2. Card Detail Page
- Full card information
- All attributes displayed clearly
- "Add to Compare" button
- Link to official card page (affiliate-ready)

### 3. Comparison Tool
- Select 2-4 cards for side-by-side comparison
- Sticky comparison bar at bottom showing selected cards
- Dedicated comparison page with column layout
- Highlight differences between cards

### 4. Search & Filters
- Text search (card name, issuer)
- Filter by:
  - Country availability
  - Annual fee range (free, <$100, $100+)
  - Rewards rate
  - Supported cryptocurrencies
  - Card issuer/network (Visa, Mastercard)
  - Perks (lounge access, cashback, staking)
- Sort by:
  - Annual fee (low to high / high to low)
  - Rewards rate
  - Alphabetical
  - Popularity (if tracked)

### 5. Country Selection
- Auto-detect via IP geolocation (free API)
- Manual country selector in header
- Persist selection in localStorage
- Filter cards by country availability

---

## Data Model

```typescript
interface CryptoCard {
  id: string;
  slug: string;
  name: string;
  issuer: string;
  network: "visa" | "mastercard" | "other";
  imageUrl: string;

  // Basics
  annualFee: number; // 0 for free
  foreignTransactionFee: number; // percentage

  // Rewards
  baseRewardsRate: number; // percentage
  maxRewardsRate: number; // percentage with bonuses
  rewardsCurrency: string; // "BTC", "CRO", "USDC", etc.
  rewardsCategories: RewardCategory[];

  // Crypto Features
  supportedCoins: string[];
  stakingRequired: boolean;
  stakingAmount?: number;
  stakingCurrency?: string;

  // Perks
  perks: Perk[];
  signupBonus?: SignupBonus;

  // Availability
  availableCountries: string[]; // ISO country codes

  // Metadata
  officialUrl: string;
  lastUpdated: string; // ISO date
}

interface RewardCategory {
  category: string; // "dining", "travel", "streaming", etc.
  rate: number;
}

interface Perk {
  name: string;
  description: string;
  icon?: string;
}

interface SignupBonus {
  amount: string;
  requirement: string;
}
```

---

## File Structure

```
cardgator/
├── app/
│   ├── layout.tsx           # Root layout with header/footer
│   ├── page.tsx             # Homepage with card listing
│   ├── cards/
│   │   └── [slug]/
│   │       └── page.tsx     # Individual card detail page
│   ├── compare/
│   │   └── page.tsx         # Side-by-side comparison page
│   └── globals.css          # Global styles + Tailwind
├── components/
│   ├── CardGrid.tsx         # Card listing grid/table
│   ├── CardRow.tsx          # Individual card in table view
│   ├── CardPreview.tsx      # Card preview in grid view
│   ├── CardDetail.tsx       # Full card information display
│   ├── CompareBar.tsx       # Sticky bottom bar for selected cards
│   ├── CompareTable.tsx     # Side-by-side comparison table
│   ├── FilterPanel.tsx      # Filters sidebar/panel
│   ├── SearchBar.tsx        # Search input
│   ├── SortDropdown.tsx     # Sort options dropdown
│   ├── CountrySelector.tsx  # Country picker with auto-detect
│   └── Header.tsx           # Site header with navigation
├── data/
│   ├── cards.json           # All card data
│   └── countries.json       # Country list with names/codes
├── lib/
│   ├── cards.ts             # Card data fetching/filtering utilities
│   ├── countries.ts         # Country utilities
│   └── geolocation.ts       # IP geolocation helper
├── hooks/
│   ├── useCompare.ts        # Comparison state management
│   ├── useFilters.ts        # Filter state management
│   └── useCountry.ts        # Country detection/selection
├── types/
│   └── index.ts             # TypeScript interfaces
├── scripts/
│   └── scrape-cards.ts      # Web scraping script (separate tool)
├── tailwind.config.ts
├── next.config.js
└── package.json
```

---

## Implementation Phases

### Phase 1: Foundation (MVP)
1. [ ] Initialize Next.js project with TypeScript and Tailwind
2. [ ] Create type definitions for card data model
3. [ ] Create sample card data (5-10 cards manually)
4. [ ] Build basic card listing page with table view
5. [ ] Implement simple search functionality
6. [ ] Add basic sorting (annual fee, rewards)

### Phase 2: Filtering & Country Support
7. [ ] Build filter panel component
8. [ ] Implement all filter options
9. [ ] Add country selector with auto-detection
10. [ ] Filter cards by country availability
11. [ ] Persist country selection in localStorage

### Phase 3: Comparison Feature
12. [ ] Create comparison state hook (useCompare)
13. [ ] Build sticky CompareBar component
14. [ ] Create dedicated comparison page
15. [ ] Build side-by-side CompareTable component
16. [ ] Add "Add to Compare" buttons throughout

### Phase 4: Card Details
17. [ ] Create dynamic card detail pages
18. [ ] Display all card attributes clearly
19. [ ] Add navigation between cards
20. [ ] SEO optimization for card pages

### Phase 5: Polish & Data
21. [ ] Responsive design for mobile
22. [ ] Loading states and error handling
23. [ ] Expand card database (scrape/research more cards)
24. [ ] Add more countries and card options
25. [ ] Performance optimization

### Phase 6: Scraping Tool (Optional/Separate)
26. [ ] Research card issuer website structures
27. [ ] Build scraping scripts for major issuers
28. [ ] Create data validation/normalization
29. [ ] Set up scheduled updates

---

## Key Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Data storage | Static JSON | Simple, fast, easy to update, no backend needed |
| Comparison limit | 4 cards max | Clean UI, prevents overwhelming users |
| Country detection | IP-based + manual | Good UX with fallback option |
| View modes | Table + Grid | Table for comparison, grid for browsing |
| Scraping | Separate scripts | Keep main app simple, run scraping offline |

---

## Cards to Include (Initial Research)

### Major Crypto Card Issuers
1. Crypto.com (multiple tiers)
2. Coinbase Card
3. Binance Card
4. Gemini Credit Card
5. BlockFi (if still available)
6. BitPay Card
7. Nexo Card
8. Wirex Card
9. Plutus Card
10. Fold Card

### Data to Scrape per Card
- Official card page URL
- Card tiers and requirements
- Annual fees
- Reward rates and structures
- Supported countries
- Perks and benefits
- Staking requirements

---

## Open Questions

1. **Affiliate links**: Do you want to include affiliate links for monetization?
2. **Card images**: Should we use official card images (copyright concerns) or create generic representations?
3. **Update frequency**: How often should card data be refreshed?
4. **Analytics**: Do you want to track which cards are most viewed/compared?

---

## Next Steps

After plan approval:
1. Initialize the Next.js project
2. Set up the basic file structure
3. Create type definitions
4. Build the card listing page with sample data
5. Iterate from there based on Phase 1 tasks
