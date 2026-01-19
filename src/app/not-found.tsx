import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center py-16">
      <div className="max-w-md mx-auto px-4 text-center">
        <div className="text-8xl font-bold text-[#FF5500] mb-4">404</div>
        <h1 className="text-2xl font-bold text-black mb-2">Page not found</h1>
        <p className="text-[#767676] mb-6">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-block bg-[#FF5500] hover:bg-[#E64D00] text-white px-6 py-3 rounded-lg font-semibold transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}
