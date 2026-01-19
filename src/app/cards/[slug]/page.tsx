import Link from "next/link";
import { notFound } from "next/navigation";
import { getCardBySlug, getAllCards } from "@/lib/cards";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const cards = getAllCards();
  return cards.map((card) => ({
    slug: card.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const card = getCardBySlug(slug);

  if (!card) {
    return {
      title: "Card Not Found - CardGator",
    };
  }

  return {
    title: `${card.name} - CardGator`,
    description: `Compare ${card.name} from ${card.issuer}. ${card.maxRewardsRate}% rewards in ${card.rewardsCurrency}. ${card.annualFee === 0 ? "No annual fee." : `$${card.annualFee} annual fee.`}`,
  };
}

export default async function CardDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const card = getCardBySlug(slug);

  if (!card) {
    notFound();
  }

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="bg-black text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-white/60 hover:text-white mb-6 transition-colors"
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
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Back to all cards
          </Link>

          <div className="flex flex-col md:flex-row gap-8 items-start">
            {/* Card Visual */}
            <div
              className="w-64 h-40 rounded-2xl shadow-2xl flex items-center justify-center text-white text-2xl font-bold"
              style={{ backgroundColor: card.cardColor }}
            >
              {card.network === "visa" ? "VISA" : "MASTERCARD"}
            </div>

            {/* Card Info */}
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl md:text-4xl font-bold">{card.name}</h1>
                {card.tier && (
                  <span className="px-3 py-1 bg-white/10 rounded-full text-sm">
                    {card.tier}
                  </span>
                )}
              </div>
              <p className="text-xl text-white/60 mb-4">by {card.issuer}</p>

              <div className="flex flex-wrap gap-4 mb-6">
                <div className="bg-white/10 rounded-lg px-4 py-2">
                  <div className="text-sm text-white/60">Max Rewards</div>
                  <div className="text-2xl font-bold text-[#FF5500]">
                    {card.maxRewardsRate}%
                  </div>
                </div>
                <div className="bg-white/10 rounded-lg px-4 py-2">
                  <div className="text-sm text-white/60">Annual Fee</div>
                  <div className="text-2xl font-bold">
                    {card.annualFee === 0 ? "Free" : `$${card.annualFee}`}
                  </div>
                </div>
                <div className="bg-white/10 rounded-lg px-4 py-2">
                  <div className="text-sm text-white/60">Reward Currency</div>
                  <div className="text-2xl font-bold">{card.rewardsCurrency}</div>
                </div>
              </div>

              <a
                href={card.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-[#FF5500] hover:bg-[#E64D00] text-white px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                Apply Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Details */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Rewards */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <svg
                  className="w-6 h-6 text-[#FF5500]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                Rewards
              </h2>
              <div className="space-y-3">
                <div className="flex justify-between py-2 border-b border-black/5">
                  <span className="text-[#767676]">Base Rate</span>
                  <span className="font-semibold">{card.baseRewardsRate}%</span>
                </div>
                <div className="flex justify-between py-2 border-b border-black/5">
                  <span className="text-[#767676]">Max Rate</span>
                  <span className="font-semibold text-[#FF5500]">
                    {card.maxRewardsRate}%
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-black/5">
                  <span className="text-[#767676]">Currency</span>
                  <span className="font-semibold">{card.rewardsCurrency}</span>
                </div>
                {card.rewardsCategories.length > 0 && (
                  <div className="pt-2">
                    <div className="text-sm text-[#767676] mb-2">Categories:</div>
                    {card.rewardsCategories.map((cat, i) => (
                      <div
                        key={i}
                        className="flex justify-between py-1 text-sm"
                      >
                        <span>{cat.category}</span>
                        <span className="font-medium">{cat.rate}%</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Fees & Requirements */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <svg
                  className="w-6 h-6 text-[#FF5500]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                  />
                </svg>
                Fees & Requirements
              </h2>
              <div className="space-y-3">
                <div className="flex justify-between py-2 border-b border-black/5">
                  <span className="text-[#767676]">Annual Fee</span>
                  <span className="font-semibold">
                    {card.annualFee === 0 ? (
                      <span className="text-green-600">Free</span>
                    ) : (
                      `$${card.annualFee}`
                    )}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-black/5">
                  <span className="text-[#767676]">Foreign Transaction Fee</span>
                  <span className="font-semibold">
                    {card.foreignTransactionFee === 0 ? (
                      <span className="text-green-600">None</span>
                    ) : (
                      `${card.foreignTransactionFee}%`
                    )}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-black/5">
                  <span className="text-[#767676]">Network</span>
                  <span className="font-semibold">{card.network.toUpperCase()}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-black/5">
                  <span className="text-[#767676]">Staking Required</span>
                  <span className="font-semibold">
                    {card.stakingRequired ? (
                      <span>
                        {card.stakingAmount?.toLocaleString()} {card.stakingCurrency}
                      </span>
                    ) : (
                      <span className="text-green-600">No</span>
                    )}
                  </span>
                </div>
              </div>
            </div>

            {/* Perks */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <svg
                  className="w-6 h-6 text-[#FF5500]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                  />
                </svg>
                Perks & Benefits
              </h2>
              <div className="space-y-3">
                {card.perks.map((perk, i) => (
                  <div key={i} className="flex items-start gap-3 py-2 border-b border-black/5 last:border-0">
                    <svg
                      className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0"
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
                    <div>
                      <div className="font-medium">{perk.name}</div>
                      <div className="text-sm text-[#767676]">
                        {perk.description}
                        {perk.value && (
                          <span className="ml-2 text-[#FF5500]">
                            (${perk.value}/mo value)
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Crypto Support */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <svg
                  className="w-6 h-6 text-[#FF5500]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
                Crypto Support
              </h2>
              <div className="mb-4">
                <div className="text-sm text-[#767676] mb-2">
                  Supported Cryptocurrencies:
                </div>
                <div className="flex flex-wrap gap-2">
                  {card.supportedCoins.map((coin) => (
                    <span
                      key={coin}
                      className="px-3 py-1 bg-[#F0F0F0] rounded-full text-sm font-medium"
                    >
                      {coin}
                    </span>
                  ))}
                </div>
              </div>
              {card.cryptoEarnRate && (
                <div className="pt-4 border-t border-black/5">
                  <div className="flex justify-between">
                    <span className="text-[#767676]">Crypto Earn APY</span>
                    <span className="font-semibold text-[#FF5500]">
                      Up to {card.cryptoEarnRate}%
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Availability */}
            <div className="bg-white rounded-xl p-6 shadow-sm md:col-span-2">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <svg
                  className="w-6 h-6 text-[#FF5500]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                Available In ({card.availableCountries.length} countries)
              </h2>
              <div className="flex flex-wrap gap-2">
                {card.availableCountries.map((code) => (
                  <span
                    key={code}
                    className="px-3 py-1 bg-[#F0F0F0] rounded-full text-sm"
                  >
                    {code}
                  </span>
                ))}
              </div>
            </div>

            {/* Signup Bonus */}
            {card.signupBonus && (
              <div className="bg-gradient-to-br from-[#FF5500] to-[#E64D00] rounded-xl p-6 text-white md:col-span-2">
                <h2 className="text-xl font-bold mb-2">Signup Bonus</h2>
                <div className="text-3xl font-bold mb-2">
                  {card.signupBonus.amount}
                </div>
                <div className="text-white/80">{card.signupBonus.requirement}</div>
              </div>
            )}
          </div>

          {/* Last Updated */}
          <div className="mt-8 text-center text-sm text-[#767676]">
            Last updated: {new Date(card.lastUpdated).toLocaleDateString()}
          </div>
        </div>
      </section>
    </main>
  );
}
