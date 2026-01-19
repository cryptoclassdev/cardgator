export default function CompareLoading() {
  return (
    <main className="min-h-screen">
      {/* Hero Skeleton */}
      <section className="bg-black text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-5 w-32 bg-white/10 rounded mb-4"></div>
            <div className="h-10 bg-white/10 rounded w-64"></div>
          </div>
        </div>
      </section>

      {/* Comparison Table Skeleton */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl overflow-hidden shadow-sm animate-pulse">
            {/* Header Row */}
            <div className="border-b border-black/5 flex">
              <div className="w-48 p-4 bg-[#F0F0F0]"></div>
              {[...Array(3)].map((_, i) => (
                <div key={i} className="flex-1 p-4 min-w-[200px]">
                  <div className="w-24 h-16 mx-auto bg-black/10 rounded-lg mb-3"></div>
                  <div className="h-5 bg-black/10 rounded w-32 mx-auto mb-1"></div>
                  <div className="h-4 bg-black/10 rounded w-20 mx-auto"></div>
                </div>
              ))}
            </div>

            {/* Data Rows */}
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className={`border-b border-black/5 flex ${i % 2 === 0 ? "bg-white" : "bg-[#F0F0F0]/30"}`}
              >
                <div className="w-48 p-4 bg-[#F0F0F0]">
                  <div className="h-4 bg-black/10 rounded w-28"></div>
                </div>
                {[...Array(3)].map((_, j) => (
                  <div key={j} className="flex-1 p-4 min-w-[200px]">
                    <div className="h-4 bg-black/10 rounded w-16 mx-auto"></div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
