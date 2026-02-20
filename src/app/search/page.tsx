import type { Metadata } from "next";
import Link from "next/link";
import { Search as SearchIcon } from "lucide-react";
import SearchBar from "@/components/SearchBar";
import BusinessCard from "@/components/BusinessCard";
import { searchBusinesses, getCategories, getBusinessesByCategory } from "@/lib/data";
import { calculateDistance, DEFAULT_LAT, DEFAULT_LNG } from "@/lib/supabase";

export const metadata: Metadata = {
  title: "Search - LocalPages",
  description: "Search for local businesses and services in Newport and surrounding areas.",
};

interface SearchPageProps {
  searchParams: Promise<{ q?: string; category?: string }>;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q, category } = await searchParams;
  const query = q || "";
  const categoryFilter = category || "";

  let results = query ? searchBusinesses(query) : [];

  // If category filter, also search by category
  if (categoryFilter) {
    const categoryResults = getBusinessesByCategory(categoryFilter);
    if (query) {
      // Intersection: businesses matching both query and category
      const queryIds = new Set(results.map((b) => b.id));
      results = categoryResults.filter((b) => queryIds.has(b.id));
    } else {
      results = categoryResults;
    }
  }

  // Add distances
  const resultsWithDistance = results.map((b) => ({
    ...b,
    distance: calculateDistance(DEFAULT_LAT, DEFAULT_LNG, b.lat, b.lng),
  }));

  // Sort by distance
  resultsWithDistance.sort((a, b) => a.distance - b.distance);

  const categories = getCategories();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-foreground mb-6">
          Search Businesses
        </h1>
        <SearchBar defaultValue={query} />
      </div>

      {/* Category Quick Filters */}
      <div className="flex flex-wrap gap-2 mb-8">
        <Link
          href="/search"
          className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
            !categoryFilter
              ? "bg-primary text-white"
              : "bg-muted text-foreground/60 hover:bg-primary/10 hover:text-primary"
          }`}
        >
          All
        </Link>
        {categories.map((cat) => (
          <Link
            key={cat.id}
            href={`/search?${query ? `q=${encodeURIComponent(query)}&` : ""}category=${cat.slug}`}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
              categoryFilter === cat.slug
                ? "bg-primary text-white"
                : "bg-muted text-foreground/60 hover:bg-primary/10 hover:text-primary"
            }`}
          >
            {cat.name}
          </Link>
        ))}
      </div>

      {/* Results */}
      {query || categoryFilter ? (
        <>
          <p className="text-foreground/60 mb-6">
            {resultsWithDistance.length}{" "}
            {resultsWithDistance.length === 1 ? "result" : "results"} found
            {query && (
              <>
                {" "}for &ldquo;<span className="font-medium text-foreground">{query}</span>&rdquo;
              </>
            )}
            {categoryFilter && (
              <>
                {" "}in{" "}
                <span className="font-medium text-foreground">
                  {categories.find((c) => c.slug === categoryFilter)?.name}
                </span>
              </>
            )}
          </p>

          {resultsWithDistance.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {resultsWithDistance.map((business) => (
                <BusinessCard
                  key={business.id}
                  business={business}
                  distance={business.distance}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <SearchIcon className="w-12 h-12 text-foreground/20 mx-auto mb-4" />
              <p className="text-foreground/60 text-lg mb-2">
                No businesses found matching your search.
              </p>
              <p className="text-foreground/40 text-sm">
                Try different keywords or browse our categories.
              </p>
            </div>
          )}
        </>
      ) : (
        <div className="text-center py-16">
          <SearchIcon className="w-12 h-12 text-foreground/20 mx-auto mb-4" />
          <p className="text-foreground/60 text-lg mb-2">
            Search for local businesses and services
          </p>
          <p className="text-foreground/40 text-sm">
            Try searching for &ldquo;plumber&rdquo;, &ldquo;accountant&rdquo;, or &ldquo;web design&rdquo;
          </p>
        </div>
      )}
    </div>
  );
}
