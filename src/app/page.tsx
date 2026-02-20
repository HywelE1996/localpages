import Link from "next/link";
import { ArrowRight, Search as SearchIcon, MapPin, Star, Users } from "lucide-react";
import SearchBar from "@/components/SearchBar";
import CategoryCard from "@/components/CategoryCard";
import BusinessCard from "@/components/BusinessCard";
import HomepageDynamic from "@/components/HomepageDynamic";
import {
  getCategories,
  getFeaturedBusinesses,
  getBusinessesByCategory,
} from "@/lib/data";

export default function HomePage() {
  const categories = getCategories();
  const featuredBusinesses = getFeaturedBusinesses();

  // Get business counts per category
  const categoriesWithCount = categories.map((cat) => ({
    ...cat,
    count: getBusinessesByCategory(cat.slug).length,
  }));

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary via-primary to-primary-dark text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-secondary rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-20 w-96 h-96 bg-accent rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 relative">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-1.5 mb-6">
              <MapPin className="w-4 h-4 text-secondary" />
              <span className="text-sm font-medium text-white/90">
                Your local community hub
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Your neighbourhood.{" "}
              <span className="text-secondary">Your businesses.</span>
              <br />
              All in one place.
            </h1>
            <p className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto">
              Find trusted local services, news, events, weather and traffic —
              all tailored to your area.
            </p>
            <SearchBar large />
          </div>
        </div>
      </section>

      {/* Dynamic Location-Aware Sections */}
      <HomepageDynamic />

      {/* Categories Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-foreground mb-3">
            Browse by Category
          </h2>
          <p className="text-foreground/60 max-w-lg mx-auto">
            Explore 13 categories of local services to find exactly what you
            need
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {categoriesWithCount.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              businessCount={category.count}
            />
          ))}
        </div>
        <div className="text-center mt-8">
          <Link
            href="/categories"
            className="inline-flex items-center gap-2 text-primary hover:text-primary-light font-medium transition-colors"
          >
            View all categories
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Featured Businesses */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-foreground mb-3">
              Featured Businesses
            </h2>
            <p className="text-foreground/60 max-w-lg mx-auto">
              Hand-picked local businesses trusted by your neighbours
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {featuredBusinesses.map((business) => (
              <BusinessCard key={business.id} business={business} />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-3">
            How It Works
          </h2>
          <p className="text-foreground/60 max-w-lg mx-auto">
            Finding local services has never been easier
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <SearchIcon className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              1. Search or Browse
            </h3>
            <p className="text-foreground/60 text-sm">
              Search for what you need or browse our 13 categories of local
              services
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Star className="w-8 h-8 text-secondary" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              2. Compare &amp; Choose
            </h3>
            <p className="text-foreground/60 text-sm">
              Read reviews, check ratings, and compare businesses to find the
              perfect match
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-accent" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              3. Get in Touch
            </h3>
            <p className="text-foreground/60 text-sm">
              Contact the business directly by phone, email, or visit their
              website
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h2 className="text-3xl font-bold mb-4">Own a Local Business?</h2>
          <p className="text-white/80 max-w-lg mx-auto mb-8">
            Get discovered by customers in your area. Join LocalPages and put
            your business on the map.
          </p>
          <Link
            href="/list-your-business"
            className="inline-flex items-center gap-2 bg-accent text-white px-8 py-3 rounded-full hover:bg-accent-light transition-colors font-semibold"
          >
            List Your Business
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
