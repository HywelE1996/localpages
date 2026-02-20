import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import BusinessCard from "@/components/BusinessCard";
import CategoryIcon from "@/components/CategoryIcon";
import {
  getCategoryBySlug,
  getBusinessesByCategory,
  getCategories,
} from "@/lib/data";
import { calculateDistance, DEFAULT_LAT, DEFAULT_LNG } from "@/lib/supabase";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return { title: "Category Not Found - LocalPages" };
  return {
    title: `${category.name} in Newport - LocalPages`,
    description: `Find ${category.name.toLowerCase()} in Malpas, Newport and surrounding areas. ${category.description}`,
  };
}

export function generateStaticParams() {
  return getCategories().map((cat) => ({ slug: cat.slug }));
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const businesses = getBusinessesByCategory(slug);

  // Calculate distances from default location
  const businessesWithDistance = businesses.map((b) => ({
    ...b,
    distance: calculateDistance(DEFAULT_LAT, DEFAULT_LNG, b.lat, b.lng),
  }));

  // Sort by distance
  businessesWithDistance.sort((a, b) => a.distance - b.distance);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <Link
        href="/categories"
        className="inline-flex items-center gap-1 text-sm text-foreground/60 hover:text-primary transition-colors mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Categories
      </Link>

      {/* Category Header */}
      <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm border border-border mb-8">
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
            <CategoryIcon
              name={category.icon}
              className="w-8 h-8 text-primary"
            />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              {category.name}
            </h1>
            <p className="text-foreground/60">{category.description}</p>
            <p className="text-sm text-foreground/40 mt-2">
              {businesses.length}{" "}
              {businesses.length === 1 ? "business" : "businesses"} found near
              Malpas, Newport
            </p>
          </div>
        </div>
      </div>

      {/* Business Listings */}
      {businessesWithDistance.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {businessesWithDistance.map((business) => (
            <BusinessCard
              key={business.id}
              business={business}
              distance={business.distance}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-foreground/60 text-lg">
            No businesses found in this category yet.
          </p>
          <Link
            href="/list-your-business"
            className="inline-flex items-center gap-2 text-primary hover:text-primary-light font-medium mt-4 transition-colors"
          >
            Be the first to list your business
          </Link>
        </div>
      )}
    </div>
  );
}
