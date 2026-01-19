"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import Link from "next/link";
import { getAllCards } from "@/lib/cards";
import type { CryptoCard } from "@/types";

function CompareContent() {
  const searchParams = useSearchParams();
  const cardIds = searchParams.get("cards")?.split(",") || [];
  const allCards = getAllCards();
  const cards = cardIds
    .map((id) => allCards.find((c) => c.id === id))
    .filter(Boolean) as CryptoCard[];

  if (cards.length === 0) {
    return (
      <main className="min-h-screen py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl p-12 text-center">
            <svg
              className="w-16 h-16 mx-auto mb-4 text-[#767676]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
              />
            </svg>
            <h2 className="text-2xl font-bold mb-2">No cards to compare</h2>
            <p className="text-[#767676] mb-6">
              Select cards from the main page to compare them side by side.
            </p>
            <Link
              href="/"
              className="inline-block bg-[#FF5500] hover:bg-[#E64D00] text-white px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              Browse Cards
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const attributes = [
    { label: "Annual Fee", key: "annualFee", format: (v: number) => v === 0 ? "Free" : `$${v}` },
    { label: "Base Rewards", key: "baseRewardsRate", format: (v: number) => `${v}%` },
    { label: "Max Rewards", key: "maxRewardsRate", format: (v: number) => `${v}%` },
    { label: "Rewards Currency", key: "rewardsCurrency", format: (v: string) => v },
    { label: "Network", key: "network", format: (v: string) => v.toUpperCase() },
    { label: "Foreign Transaction Fee", key: "foreignTransactionFee", format: (v: number) => v === 0 ? "None" : `${v}%` },
    { label: "Staking Required", key: "stakingRequired", format: (v: boolean) => v ? "Yes" : "No" },
    { label: "Staking Amount", key: "stakingAmount", format: (v: number | undefined, card: CryptoCard) => v ? `${v.toLocaleString()} ${card.stakingCurrency}` : "N/A" },
    { label: "Countries", key: "availableCountries", format: (v: string[]) => `${v.length} countries` },
  ];

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="bg-black text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-white/60 hover:text-white mb-4 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to all cards
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold">
            Compare <span className="text-[#FF5500]">{cards.length} Cards</span>
          </h1>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full">
                {/* Card Headers */}
                <thead>
                  <tr className="border-b border-black/5">
                    <th className="p-4 text-left bg-[#F0F0F0] w-48"></th>
                    {cards.map((card) => (
                      <th key={card.id} className="p-4 text-center min-w-[200px]">
                        <Link href={`/cards/${card.slug}`} className="group">
                          <div
                            className="w-24 h-16 mx-auto rounded-lg shadow-md mb-3 flex items-center justify-center text-white font-bold"
                            style={{ backgroundColor: card.cardColor }}
                          >
                            {card.network === "visa" ? "VISA" : "MC"}
                          </div>
                          <div className="font-semibold text-black group-hover:text-[#FF5500] transition-colors">
                            {card.name}
                          </div>
                          <div className="text-sm text-[#767676]">{card.issuer}</div>
                        </Link>
                      </th>
                    ))}
                  </tr>
                </thead>

                {/* Comparison Rows */}
                <tbody>
                  {attributes.map((attr, index) => (
                    <tr
                      key={attr.key}
                      className={`border-b border-black/5 ${index % 2 === 0 ? "bg-white" : "bg-[#F0F0F0]/30"}`}
                    >
                      <td className="p-4 font-medium text-black bg-[#F0F0F0]">
                        {attr.label}
                      </td>
                      {cards.map((card) => {
                        const value = card[attr.key as keyof CryptoCard];
                        const formatted = attr.format(value as never, card);
                        const isBest = getBestValue(cards, attr.key, card);

                        return (
                          <td
                            key={card.id}
                            className={`p-4 text-center ${isBest ? "font-semibold text-[#FF5500]" : "text-black"}`}
                          >
                            {formatted}
                            {isBest && attr.key !== "stakingAmount" && attr.key !== "availableCountries" && (
                              <span className="ml-2 text-xs bg-[#FF5500]/10 text-[#FF5500] px-2 py-0.5 rounded">
                                Best
                              </span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}

                  {/* Perks Row */}
                  <tr className="border-b border-black/5">
                    <td className="p-4 font-medium text-black bg-[#F0F0F0] align-top">
                      Perks
                    </td>
                    {cards.map((card) => (
                      <td key={card.id} className="p-4 align-top">
                        <ul className="space-y-2 text-sm">
                          {card.perks.slice(0, 5).map((perk, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <svg
                                className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M5 13l4 4L19 7"
                                />
                              </svg>
                              <span>{perk.name}</span>
                            </li>
                          ))}
                        </ul>
                      </td>
                    ))}
                  </tr>

                  {/* Signup Bonus Row */}
                  <tr className="border-b border-black/5 bg-[#F0F0F0]/30">
                    <td className="p-4 font-medium text-black bg-[#F0F0F0]">
                      Signup Bonus
                    </td>
                    {cards.map((card) => (
                      <td key={card.id} className="p-4 text-center">
                        {card.signupBonus ? (
                          <div>
                            <div className="font-semibold text-[#FF5500]">
                              {card.signupBonus.amount}
                            </div>
                            <div className="text-xs text-[#767676] mt-1">
                              {card.signupBonus.requirement}
                            </div>
                          </div>
                        ) : (
                          <span className="text-[#767676]">None</span>
                        )}
                      </td>
                    ))}
                  </tr>

                  {/* Action Row */}
                  <tr>
                    <td className="p-4 bg-[#F0F0F0]"></td>
                    {cards.map((card) => (
                      <td key={card.id} className="p-4 text-center">
                        <a
                          href={card.officialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block bg-[#FF5500] hover:bg-[#E64D00] text-white px-6 py-2 rounded-lg font-semibold transition-colors"
                        >
                          Apply Now
                        </a>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function getBestValue(cards: CryptoCard[], key: string, currentCard: CryptoCard): boolean {
  if (cards.length < 2) return false;

  switch (key) {
    case "maxRewardsRate":
    case "baseRewardsRate":
      const maxRewards = Math.max(...cards.map((c) => c[key as keyof CryptoCard] as number));
      return (currentCard[key as keyof CryptoCard] as number) === maxRewards;
    case "annualFee":
    case "foreignTransactionFee":
      const minFee = Math.min(...cards.map((c) => c[key as keyof CryptoCard] as number));
      return (currentCard[key as keyof CryptoCard] as number) === minFee;
    case "stakingRequired":
      return currentCard.stakingRequired === false;
    default:
      return false;
  }
}

export default function ComparePage() {
  return (
    <Suspense fallback={
      <main className="min-h-screen py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-64 mb-4"></div>
            <div className="h-64 bg-gray-200 rounded"></div>
          </div>
        </div>
      </main>
    }>
      <CompareContent />
    </Suspense>
  );
}
