"use client";

import Link from "next/link";
import type { CryptoCard } from "@/types";

interface CompareBarProps {
  cards: CryptoCard[];
  onRemove: (cardId: string) => void;
  onClear: () => void;
}

export default function CompareBar({ cards, onRemove, onClear }: CompareBarProps) {
  if (cards.length === 0) {
    return null;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-black text-white shadow-2xl z-50 transform transition-transform">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="text-sm text-white/60">
              Compare ({cards.length}/4):
            </span>
            <div className="flex items-center gap-2">
              {cards.map((card) => (
                <div
                  key={card.id}
                  className="flex items-center gap-2 bg-white/10 rounded-lg pl-3 pr-1 py-1"
                >
                  <div
                    className="w-8 h-5 rounded shadow-sm flex items-center justify-center text-white text-[8px] font-bold"
                    style={{ backgroundColor: card.cardColor }}
                  >
                    {card.network === "visa" ? "VISA" : "MC"}
                  </div>
                  <span className="text-sm font-medium truncate max-w-[100px]">
                    {card.name}
                  </span>
                  <button
                    onClick={() => onRemove(card.id)}
                    className="p-1 hover:bg-white/10 rounded transition-colors"
                    title="Remove from compare"
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onClear}
              className="text-sm text-white/60 hover:text-white transition-colors"
            >
              Clear all
            </button>
            <Link
              href={`/compare?cards=${cards.map((c) => c.id).join(",")}`}
              className="bg-[#FF5500] hover:bg-[#E64D00] text-white px-6 py-2 rounded-lg font-semibold transition-colors"
            >
              Compare Cards
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
