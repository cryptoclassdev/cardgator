export default function Loading() {
  return (
    <main className="min-h-screen">
      {/* Hero Skeleton */}
      <section className="bg-black text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-12 bg-white/10 rounded w-96 max-w-full mb-4"></div>
            <div className="h-6 bg-white/10 rounded w-[32rem] max-w-full"></div>
          </div>
        </div>
      </section>

      {/* Content Skeleton */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search/Sort Row */}
          <div className="flex flex-col md:flex-row gap-4 mb-6 animate-pulse">
            <div className="flex-1 h-12 bg-white rounded-xl"></div>
            <div className="w-48 h-12 bg-white rounded-xl"></div>
          </div>

          {/* Filter Panel */}
          <div className="mb-6 h-16 bg-white rounded-xl animate-pulse"></div>

          {/* Results count */}
          <div className="mb-4 h-5 w-48 bg-[#767676]/20 rounded animate-pulse"></div>

          {/* Table Skeleton */}
          <div className="bg-white rounded-xl overflow-hidden shadow-sm">
            <div className="animate-pulse">
              {/* Header */}
              <div className="h-14 bg-black"></div>
              {/* Rows */}
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className={`h-16 border-b border-black/5 ${i % 2 === 0 ? "bg-white" : "bg-[#F0F0F0]/30"}`}
                >
                  <div className="h-full flex items-center px-4 gap-4">
                    <div className="w-6 h-6 bg-black/10 rounded"></div>
                    <div className="w-12 h-8 bg-black/10 rounded"></div>
                    <div className="flex-1 h-4 bg-black/10 rounded max-w-[200px]"></div>
                    <div className="w-20 h-4 bg-black/10 rounded"></div>
                    <div className="w-16 h-4 bg-black/10 rounded"></div>
                    <div className="w-12 h-4 bg-black/10 rounded"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
