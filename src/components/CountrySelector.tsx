"use client";

import { useState, useEffect, useRef } from "react";
import countries from "@/data/countries.json";
import { detectCountry } from "@/lib/geolocation";
import type { Country } from "@/types";

export default function CountrySelector() {
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [isDetecting, setIsDetecting] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function initCountry() {
      // Load from localStorage first
      const saved = localStorage.getItem("selectedCountry");
      if (saved) {
        setSelectedCountry(JSON.parse(saved));
        return;
      }

      // Try to auto-detect country
      setIsDetecting(true);
      const detected = await detectCountry();
      setIsDetecting(false);

      if (detected) {
        const matchedCountry = countries.find(
          (c) => c.code === detected.countryCode
        );
        if (matchedCountry) {
          setSelectedCountry(matchedCountry);
          localStorage.setItem("selectedCountry", JSON.stringify(matchedCountry));
          window.dispatchEvent(
            new CustomEvent("countryChange", { detail: matchedCountry })
          );
          return;
        }
      }

      // Fallback to US
      const defaultCountry = countries.find((c) => c.code === "US");
      if (defaultCountry) {
        setSelectedCountry(defaultCountry);
      }
    }

    initCountry();
  }, []);

  useEffect(() => {
    // Close dropdown when clicking outside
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

  const handleSelect = (country: Country) => {
    setSelectedCountry(country);
    localStorage.setItem("selectedCountry", JSON.stringify(country));
    setIsOpen(false);
    setSearchTerm("");
    // Dispatch event for other components
    window.dispatchEvent(
      new CustomEvent("countryChange", { detail: country })
    );
  };

  const filteredCountries = countries.filter(
    (country) =>
      country.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      country.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
        disabled={isDetecting}
      >
        {isDetecting ? (
          <>
            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
            <span className="text-sm text-white/60">Detecting...</span>
          </>
        ) : (
          <>
            <span className="text-lg">{selectedCountry?.flag || "🌍"}</span>
            <span className="text-sm">{selectedCountry?.code || "Select"}</span>
          </>
        )}
        <svg
          className={`w-4 h-4 transition-transform ${isOpen ? "rotate-180" : ""}`}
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
        <div className="absolute right-0 mt-2 w-64 bg-black border border-white/20 rounded-lg shadow-xl overflow-hidden z-50">
          <div className="p-2 border-b border-white/10">
            <input
              type="text"
              placeholder="Search countries..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-3 py-2 bg-white/10 rounded text-sm text-white placeholder-white/50 focus:outline-none focus:ring-1 focus:ring-[#FF5500]"
              autoFocus
            />
          </div>
          <div className="max-h-64 overflow-y-auto">
            {filteredCountries.map((country) => (
              <button
                key={country.code}
                onClick={() => handleSelect(country)}
                className={`w-full flex items-center gap-3 px-4 py-2 text-left hover:bg-white/10 transition-colors ${
                  selectedCountry?.code === country.code
                    ? "bg-[#FF5500]/20 text-[#FF5500]"
                    : "text-white"
                }`}
              >
                <span className="text-lg">{country.flag}</span>
                <span className="text-sm">{country.name}</span>
                <span className="text-xs text-white/50 ml-auto">
                  {country.code}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
