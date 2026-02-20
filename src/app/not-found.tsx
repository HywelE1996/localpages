import Link from "next/link";
import { Home, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
      <h1 className="text-6xl font-bold text-primary mb-4">404</h1>
      <h2 className="text-2xl font-semibold text-foreground mb-4">
        Page Not Found
      </h2>
      <p className="text-foreground/60 mb-8 max-w-md mx-auto">
        Sorry, we couldn&apos;t find the page you&apos;re looking for. It might
        have been moved or doesn&apos;t exist.
      </p>
      <div className="flex items-center justify-center gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary-light transition-colors font-medium"
        >
          <Home className="w-4 h-4" />
          Go Home
        </Link>
        <Link
          href="/search"
          className="inline-flex items-center gap-2 border border-border text-foreground/70 px-6 py-3 rounded-lg hover:bg-muted transition-colors font-medium"
        >
          <Search className="w-4 h-4" />
          Search
        </Link>
      </div>
    </div>
  );
}
