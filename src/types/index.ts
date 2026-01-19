export interface CryptoCard {
  id: string;
  slug: string;
  name: string;
  issuer: string;
  network: "visa" | "mastercard" | "other";
  imageUrl: string;
  cardColor: string; // Hex color for card background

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
  cryptoEarnRate?: number; // APY percentage

  // Perks
  perks: Perk[];
  signupBonus?: SignupBonus;

  // Availability
  availableCountries: string[]; // ISO country codes

  // Metadata
  officialUrl: string;
  lastUpdated: string; // ISO date
  tier?: string; // e.g., "Obsidian", "Gold", "Basic"
}

export interface RewardCategory {
  category: string; // "dining", "travel", "streaming", etc.
  rate: number; // percentage
}

export interface Perk {
  name: string;
  description: string;
  value?: number; // Monthly value in USD if applicable
}

export interface SignupBonus {
  amount: string;
  requirement: string;
}

export interface FilterOptions {
  country: string;
  annualFeeRange: "all" | "free" | "under100" | "over100";
  minRewardsRate: number;
  networks: ("visa" | "mastercard" | "other")[];
  issuers: string[];
  cryptos: string[];
  hasStaking: boolean | null;
  perks: string[];
}

export interface SortOption {
  field: keyof CryptoCard | "rewards";
  direction: "asc" | "desc";
  label: string;
}

export interface Country {
  code: string; // ISO 3166-1 alpha-2
  name: string;
  flag: string; // Emoji flag
}
