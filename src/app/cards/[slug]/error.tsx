"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function CardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Card page error:", error);
  }, [error]);

  return (
    <main className="min-h-screen flex items-center justify-center py-16">
      <div className="max-w-md mx-auto px-4 text-center">
        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-[#F0F0F0] flex items-center justify-center">
          <svg
            className="w-10 h-10 text-[#767676]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
            />
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-black mb-2">
          Error loading card
        </h1>
        <p className="text-[#767676] mb-6">
          We couldn&apos;t load this card&apos;s information. Please try again or browse
          other cards.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={reset}
            className="inline-block bg-black hover:bg-black/80 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
          >
            Try again
          </button>
          <Link
            href="/"
            className="inline-block bg-[#FF5500] hover:bg-[#E64D00] text-white px-6 py-3 rounded-lg font-semibold transition-colors"
          >
            Browse all cards
          </Link>
        </div>
      </div>
    </main>
  );
}
