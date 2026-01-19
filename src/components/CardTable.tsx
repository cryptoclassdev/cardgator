"use client";

import Link from "next/link";
import type { CryptoCard } from "@/types";

interface CardTableProps {
  cards: CryptoCard[];
  compareList: string[];
  onCompareToggle: (cardId: string) => void;
}

export default function CardTable({
  cards,
  compareList,
  onCompareToggle,
}: CardTableProps) {
  if (cards.length === 0) {
    return (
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
            d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <h3 className="text-xl font-semibold mb-2">No cards found</h3>
        <p className="text-[#767676]">
          Try adjusting your filters or search terms
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-black text-white">
              <th className="px-4 py-4 text-left text-sm font-semibold w-12">
                <span className="sr-only">Compare</span>
              </th>
              <th className="px-4 py-4 text-left text-sm font-semibold">
                Card
              </th>
              <th className="px-4 py-4 text-left text-sm font-semibold">
                Issuer
              </th>
              <th className="px-4 py-4 text-left text-sm font-semibold">
                Network
              </th>
              <th className="px-4 py-4 text-right text-sm font-semibold">
                Annual Fee
              </th>
              <th className="px-4 py-4 text-right text-sm font-semibold">
                Rewards
              </th>
              <th className="px-4 py-4 text-left text-sm font-semibold">
                Reward Currency
              </th>
              <th className="px-4 py-4 text-center text-sm font-semibold">
                Staking
              </th>
              <th className="px-4 py-4 text-left text-sm font-semibold">
                Countries
              </th>
            </tr>
          </thead>
          <tbody>
            {cards.map((card, index) => (
              <tr
                key={card.id}
                className={`border-b border-black/5 hover:bg-[#F0F0F0]/50 transition-colors ${
                  index % 2 === 0 ? "bg-white" : "bg-[#F0F0F0]/30"
                }`}
              >
                <td className="px-4 py-4">
                  <button
                    onClick={() => onCompareToggle(card.id)}
                    disabled={
                      compareList.length >= 4 && !compareList.includes(card.id)
                    }
                    className={`w-6 h-6 rounded border-2 flex items-center justify-center transition-colors ${
                      compareList.includes(card.id)
                        ? "bg-[#FF5500] border-[#FF5500] text-white"
                        : "border-black/20 hover:border-[#FF5500]"
                    } ${
                      compareList.length >= 4 && !compareList.includes(card.id)
                        ? "opacity-50 cursor-not-allowed"
                        : ""
                    }`}
                    title={
                      compareList.includes(card.id)
                        ? "Remove from compare"
                        : "Add to compare"
                    }
                  >
                    {compareList.includes(card.id) && (
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={3}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    )}
                  </button>
                </td>
                <td className="px-4 py-4">
                  <Link
                    href={`/cards/${card.slug}`}
                    className="flex items-center gap-3 group"
                  >
                    <div
                      className="w-12 h-8 rounded shadow-sm flex items-center justify-center text-white text-xs font-bold"
                      style={{ backgroundColor: card.cardColor }}
                    >
                      {card.network === "visa" ? "VISA" : "MC"}
                    </div>
                    <div>
                      <span className="font-medium text-black group-hover:text-[#FF5500] transition-colors">
                        {card.name}
                      </span>
                      {card.tier && (
                        <span className="ml-2 text-xs px-2 py-0.5 bg-black/5 rounded text-[#767676]">
                          {card.tier}
                        </span>
                      )}
                    </div>
                  </Link>
                </td>
                <td className="px-4 py-4 text-[#767676]">{card.issuer}</td>
                <td className="px-4 py-4">
                  <span
                    className={`text-xs font-medium px-2 py-1 rounded ${
                      card.network === "visa"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-orange-100 text-orange-700"
                    }`}
                  >
                    {card.network.toUpperCase()}
                  </span>
                </td>
                <td className="px-4 py-4 text-right">
                  {card.annualFee === 0 ? (
                    <span className="text-green-600 font-medium">Free</span>
                  ) : (
                    <span className="text-black">${card.annualFee}</span>
                  )}
                </td>
                <td className="px-4 py-4 text-right">
                  <span className="font-semibold text-[#FF5500]">
                    {card.maxRewardsRate}%
                  </span>
                  {card.baseRewardsRate !== card.maxRewardsRate && (
                    <span className="text-[#767676] text-sm ml-1">
                      ({card.baseRewardsRate}% base)
                    </span>
                  )}
                </td>
                <td className="px-4 py-4">
                  <span className="inline-flex items-center gap-1 text-sm">
                    <span className="font-medium">{card.rewardsCurrency}</span>
                  </span>
                </td>
                <td className="px-4 py-4 text-center">
                  {card.stakingRequired ? (
                    <span className="text-xs px-2 py-1 bg-purple-100 text-purple-700 rounded">
                      {card.stakingAmount?.toLocaleString()} {card.stakingCurrency}
                    </span>
                  ) : (
                    <span className="text-green-600">No</span>
                  )}
                </td>
                <td className="px-4 py-4">
                  <span className="text-sm text-[#767676]">
                    {card.availableCountries.length} countries
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
