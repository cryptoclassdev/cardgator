import cardsData from "@/data/cards.json";
import type { CryptoCard, FilterOptions, SortOption } from "@/types";

export function getAllCards(): CryptoCard[] {
  return cardsData as CryptoCard[];
}

export function getCardBySlug(slug: string): CryptoCard | undefined {
  return (cardsData as CryptoCard[]).find((card) => card.slug === slug);
}

export function filterCards(
  cards: CryptoCard[],
  filters: Partial<FilterOptions>
): CryptoCard[] {
  return cards.filter((card) => {
    // Country filter
    if (
      filters.country &&
      filters.country !== "all" &&
      !card.availableCountries.includes(filters.country)
    ) {
      return false;
    }

    // Annual fee filter
    if (filters.annualFeeRange && filters.annualFeeRange !== "all") {
      if (filters.annualFeeRange === "free" && card.annualFee !== 0) {
        return false;
      }
      if (
        filters.annualFeeRange === "under100" &&
        (card.annualFee === 0 || card.annualFee >= 100)
      ) {
        return false;
      }
      if (filters.annualFeeRange === "over100" && card.annualFee < 100) {
        return false;
      }
    }

    // Min rewards rate filter
    if (
      filters.minRewardsRate !== undefined &&
      card.maxRewardsRate < filters.minRewardsRate
    ) {
      return false;
    }

    // Network filter
    if (filters.networks && filters.networks.length > 0) {
      if (!filters.networks.includes(card.network)) {
        return false;
      }
    }

    // Issuer filter
    if (filters.issuers && filters.issuers.length > 0) {
      if (!filters.issuers.includes(card.issuer)) {
        return false;
      }
    }

    // Staking filter
    if (filters.hasStaking !== null && filters.hasStaking !== undefined) {
      if (card.stakingRequired !== filters.hasStaking) {
        return false;
      }
    }

    return true;
  });
}

export function sortCards(cards: CryptoCard[], sort: SortOption): CryptoCard[] {
  const sorted = [...cards];

  sorted.sort((a, b) => {
    let valueA: number;
    let valueB: number;

    switch (sort.field) {
      case "annualFee":
        valueA = a.annualFee;
        valueB = b.annualFee;
        break;
      case "rewards":
      case "maxRewardsRate":
        valueA = a.maxRewardsRate;
        valueB = b.maxRewardsRate;
        break;
      case "baseRewardsRate":
        valueA = a.baseRewardsRate;
        valueB = b.baseRewardsRate;
        break;
      case "name":
        return sort.direction === "asc"
          ? a.name.localeCompare(b.name)
          : b.name.localeCompare(a.name);
      default:
        valueA = a.maxRewardsRate;
        valueB = b.maxRewardsRate;
    }

    if (sort.direction === "asc") {
      return valueA - valueB;
    } else {
      return valueB - valueA;
    }
  });

  return sorted;
}

export function searchCards(cards: CryptoCard[], query: string): CryptoCard[] {
  if (!query.trim()) {
    return cards;
  }

  const lowerQuery = query.toLowerCase();

  return cards.filter(
    (card) =>
      card.name.toLowerCase().includes(lowerQuery) ||
      card.issuer.toLowerCase().includes(lowerQuery) ||
      card.rewardsCurrency.toLowerCase().includes(lowerQuery) ||
      card.supportedCoins.some((coin) =>
        coin.toLowerCase().includes(lowerQuery)
      )
  );
}

export function getUniqueIssuers(cards: CryptoCard[]): string[] {
  const issuers = new Set(cards.map((card) => card.issuer));
  return Array.from(issuers).sort();
}

export function getUniqueCryptos(cards: CryptoCard[]): string[] {
  const cryptos = new Set<string>();
  cards.forEach((card) => {
    card.supportedCoins.forEach((coin) => cryptos.add(coin));
  });
  return Array.from(cryptos).sort();
}
