"use client";

import { useState } from "react";
import type { FilterOptions } from "@/types";

interface FilterPanelProps {
  filters: Partial<FilterOptions>;
  onFiltersChange: (filters: Partial<FilterOptions>) => void;
  issuers: string[];
}

export default function FilterPanel({
  filters,
  onFiltersChange,
  issuers,
}: FilterPanelProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const updateFilter = <K extends keyof FilterOptions>(
    key: K,
    value: FilterOptions[K]
  ) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  const activeFilterCount = Object.entries(filters).filter(
    ([key, value]) =>
      value !== undefined &&
      value !== "all" &&
      value !== null &&
      (Array.isArray(value) ? value.length > 0 : true) &&
      key !== "country"
  ).length;

  return (
    <div className="bg-white rounded-xl p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-2 text-black font-semibold"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
            />
          </svg>
          Filters
          {activeFilterCount > 0 && (
            <span className="bg-[#FF5500] text-white text-xs px-2 py-0.5 rounded-full">
              {activeFilterCount}
            </span>
          )}
          <svg
            className={`w-4 h-4 transition-transform ${isExpanded ? "rotate-180" : ""}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>

        {activeFilterCount > 0 && (
          <button
            onClick={() =>
              onFiltersChange({
                country: filters.country,
              })
            }
            className="text-sm text-[#FF5500] hover:text-[#E64D00] transition-colors"
          >
            Clear filters
          </button>
        )}
      </div>

      {isExpanded && (
        <div className="mt-4 pt-4 border-t border-black/5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Annual Fee */}
          <div>
            <label className="block text-sm font-medium text-black mb-2">
              Annual Fee
            </label>
            <select
              value={filters.annualFeeRange || "all"}
              onChange={(e) =>
                updateFilter(
                  "annualFeeRange",
                  e.target.value as FilterOptions["annualFeeRange"]
                )
              }
              className="w-full px-3 py-2 bg-[#F0F0F0] rounded-lg border-0 text-black focus:ring-2 focus:ring-[#FF5500]"
            >
              <option value="all">All</option>
              <option value="free">Free ($0)</option>
              <option value="under100">Under $100</option>
              <option value="over100">$100+</option>
            </select>
          </div>

          {/* Min Rewards */}
          <div>
            <label className="block text-sm font-medium text-black mb-2">
              Min Rewards Rate
            </label>
            <select
              value={filters.minRewardsRate ?? 0}
              onChange={(e) =>
                updateFilter("minRewardsRate", Number(e.target.value))
              }
              className="w-full px-3 py-2 bg-[#F0F0F0] rounded-lg border-0 text-black focus:ring-2 focus:ring-[#FF5500]"
            >
              <option value={0}>Any</option>
              <option value={1}>1%+</option>
              <option value={2}>2%+</option>
              <option value={3}>3%+</option>
              <option value={5}>5%+</option>
            </select>
          </div>

          {/* Network */}
          <div>
            <label className="block text-sm font-medium text-black mb-2">
              Network
            </label>
            <select
              value={filters.networks?.[0] || "all"}
              onChange={(e) =>
                updateFilter(
                  "networks",
                  e.target.value === "all"
                    ? []
                    : [e.target.value as "visa" | "mastercard"]
                )
              }
              className="w-full px-3 py-2 bg-[#F0F0F0] rounded-lg border-0 text-black focus:ring-2 focus:ring-[#FF5500]"
            >
              <option value="all">All Networks</option>
              <option value="visa">Visa</option>
              <option value="mastercard">Mastercard</option>
            </select>
          </div>

          {/* Issuer */}
          <div>
            <label className="block text-sm font-medium text-black mb-2">
              Issuer
            </label>
            <select
              value={filters.issuers?.[0] || "all"}
              onChange={(e) =>
                updateFilter(
                  "issuers",
                  e.target.value === "all" ? [] : [e.target.value]
                )
              }
              className="w-full px-3 py-2 bg-[#F0F0F0] rounded-lg border-0 text-black focus:ring-2 focus:ring-[#FF5500]"
            >
              <option value="all">All Issuers</option>
              {issuers.map((issuer) => (
                <option key={issuer} value={issuer}>
                  {issuer}
                </option>
              ))}
            </select>
          </div>

          {/* Staking */}
          <div>
            <label className="block text-sm font-medium text-black mb-2">
              Staking Required
            </label>
            <select
              value={
                filters.hasStaking === null || filters.hasStaking === undefined
                  ? "all"
                  : filters.hasStaking
                    ? "yes"
                    : "no"
              }
              onChange={(e) =>
                updateFilter(
                  "hasStaking",
                  e.target.value === "all"
                    ? null
                    : e.target.value === "yes"
                )
              }
              className="w-full px-3 py-2 bg-[#F0F0F0] rounded-lg border-0 text-black focus:ring-2 focus:ring-[#FF5500]"
            >
              <option value="all">Any</option>
              <option value="no">No Staking</option>
              <option value="yes">Staking Required</option>
            </select>
          </div>
        </div>
      )}
    </div>
  );
}
