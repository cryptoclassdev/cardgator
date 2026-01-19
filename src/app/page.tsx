"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import SearchBar from "@/components/SearchBar";
import SortDropdown from "@/components/SortDropdown";
import FilterPanel from "@/components/FilterPanel";
import CardTable from "@/components/CardTable";
import CompareBar from "@/components/CompareBar";
import {
  getAllCards,
  filterCards,
  sortCards,
  searchCards,
  getUniqueIssuers,
} from "@/lib/cards";
import type { CryptoCard, FilterOptions, SortOption, Country } from "@/types";

export default function Home() {
  const [allCards] = useState<CryptoCard[]>(getAllCards());
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState<Partial<FilterOptions>>({});
  const [sort, setSort] = useState<SortOption>({
    field: "maxRewardsRate",
    direction: "desc",
    label: "Highest Rewards",
  });
  const [compareList, setCompareList] = useState<string[]>([]);
  const [issuers] = useState<string[]>(getUniqueIssuers(allCards));

  // Listen for country changes
  useEffect(() => {
    const handleCountryChange = (event: CustomEvent<Country>) => {
      setFilters((prev) => ({ ...prev, country: event.detail.code }));
    };

    window.addEventListener(
      "countryChange",
      handleCountryChange as EventListener
    );
    return () =>
      window.removeEventListener(
        "countryChange",
        handleCountryChange as EventListener
      );
  }, []);

  // Derive filtered cards from state using useMemo (not useEffect + setState)
  const filteredCards = useMemo(() => {
    let result = allCards;
    result = filterCards(result, filters);
    result = searchCards(result, searchQuery);
    result = sortCards(result, sort);
    return result;
  }, [allCards, filters, searchQuery, sort]);

  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
  }, []);

  const handleCompareToggle = useCallback((cardId: string) => {
    setCompareList((prev) => {
      if (prev.includes(cardId)) {
        return prev.filter((id) => id !== cardId);
      }
      if (prev.length >= 4) {
        return prev;
      }
      return [...prev, cardId];
    });
  }, []);

  const handleCompareRemove = useCallback((cardId: string) => {
    setCompareList((prev) => prev.filter((id) => id !== cardId));
  }, []);

  const handleCompareClear = useCallback(() => {
    setCompareList([]);
  }, []);

  const compareCards = allCards.filter((card) => compareList.includes(card.id));

  return (
    <main className="min-h-screen pb-24">
      {/* Hero Section */}
      <section className="bg-black text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Find the Perfect{" "}
            <span className="text-[#FF5500]">Crypto Card</span>
          </h1>
          <p className="text-xl text-white/70 max-w-2xl">
            Compare rewards, fees, and features across all major crypto debit
            and credit cards. Available worldwide.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search and Sort Row */}
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1">
              <SearchBar onSearch={handleSearch} />
            </div>
            <SortDropdown currentSort={sort} onSortChange={setSort} />
          </div>

          {/* Filters */}
          <div className="mb-6">
            <FilterPanel
              filters={filters}
              onFiltersChange={setFilters}
              issuers={issuers}
            />
          </div>

          {/* Results count */}
          <div className="mb-4 text-[#767676]">
            Showing {filteredCards.length} of {allCards.length} cards
            {filters.country && filters.country !== "all" && (
              <span> available in your country</span>
            )}
          </div>

          {/* Card Table */}
          <CardTable
            cards={filteredCards}
            compareList={compareList}
            onCompareToggle={handleCompareToggle}
          />
        </div>
      </section>

      {/* Compare Bar */}
      <CompareBar
        cards={compareCards}
        onRemove={handleCompareRemove}
        onClear={handleCompareClear}
      />
    </main>
  );
}
