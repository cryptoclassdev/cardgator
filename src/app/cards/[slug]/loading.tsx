export default function CardLoading() {
  return (
    <main className="min-h-screen">
      {/* Hero Skeleton */}
      <section className="bg-black text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            {/* Back link */}
            <div className="h-5 w-32 bg-white/10 rounded mb-6"></div>

            <div className="flex flex-col md:flex-row gap-8 items-start">
              {/* Card Visual */}
              <div className="w-64 h-40 rounded-2xl bg-white/10"></div>

              {/* Card Info */}
              <div className="flex-1">
                <div className="h-10 bg-white/10 rounded w-72 mb-2"></div>
                <div className="h-6 bg-white/10 rounded w-32 mb-4"></div>

                <div className="flex flex-wrap gap-4 mb-6">
                  <div className="w-28 h-16 bg-white/10 rounded-lg"></div>
                  <div className="w-28 h-16 bg-white/10 rounded-lg"></div>
                  <div className="w-28 h-16 bg-white/10 rounded-lg"></div>
                </div>

                <div className="h-12 w-36 bg-white/10 rounded-lg"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Details Skeleton */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 animate-pulse">
            {/* Card sections */}
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-white rounded-xl p-6 shadow-sm">
                <div className="h-7 bg-black/10 rounded w-32 mb-4"></div>
                <div className="space-y-3">
                  {[...Array(4)].map((_, j) => (
                    <div
                      key={j}
                      className="flex justify-between py-2 border-b border-black/5"
                    >
                      <div className="h-4 bg-black/10 rounded w-24"></div>
                      <div className="h-4 bg-black/10 rounded w-16"></div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* Wide section */}
            <div className="bg-white rounded-xl p-6 shadow-sm md:col-span-2">
              <div className="h-7 bg-black/10 rounded w-48 mb-4"></div>
              <div className="flex flex-wrap gap-2">
                {[...Array(8)].map((_, i) => (
                  <div
                    key={i}
                    className="h-8 w-12 bg-[#F0F0F0] rounded-full"
                  ></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
