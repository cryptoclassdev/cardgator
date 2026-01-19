"use client";

import { useState, useRef, useEffect } from "react";
import type { SortOption } from "@/types";

const SORT_OPTIONS: SortOption[] = [
  { field: "maxRewardsRate", direction: "desc", label: "Highest Rewards" },
  { field: "maxRewardsRate", direction: "asc", label: "Lowest Rewards" },
  { field: "annualFee", direction: "asc", label: "Lowest Fee" },
  { field: "annualFee", direction: "desc", label: "Highest Fee" },
  { field: "name", direction: "asc", label: "Name (A-Z)" },
  { field: "name", direction: "desc", label: "Name (Z-A)" },
];

interface SortDropdownProps {
  currentSort: SortOption;
  onSortChange: (sort: SortOption) => void;
}

export default function SortDropdown({
  currentSort,
  onSortChange,
}: SortDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg border border-black/10 hover:border-black/20 transition-colors"
      >
        <svg
          className="w-4 h-4 text-[#767676]"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12"
          />
        </svg>
        <span className="text-sm text-black">{currentSort.label}</span>
        <svg
          className={`w-4 h-4 text-[#767676] transition-transform ${isOpen ? "rotate-180" : ""}`}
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

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white border border-black/10 rounded-lg shadow-lg overflow-hidden z-40">
          {SORT_OPTIONS.map((option, index) => (
            <button
              key={index}
              onClick={() => {
                onSortChange(option);
                setIsOpen(false);
              }}
              className={`w-full px-4 py-2 text-left text-sm hover:bg-[#F0F0F0] transition-colors ${
                currentSort.label === option.label
                  ? "bg-[#FF5500]/10 text-[#FF5500]"
                  : "text-black"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
