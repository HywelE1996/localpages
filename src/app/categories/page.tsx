import type { Metadata } from "next";
import CategoryCard from "@/components/CategoryCard";
import { getCategories, getBusinessesByCategory } from "@/lib/data";

export const metadata: Metadata = {
  title: "Browse Categories - LocalPages",
  description:
    "Browse all 13 categories of local business services in Newport and surrounding areas.",
};

export default function CategoriesPage() {
  const categories = getCategories();
  const categoriesWithCount = categories.map((cat) => ({
    ...cat,
    count: getBusinessesByCategory(cat.slug).length,
  }));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-foreground mb-3">
          All Categories
        </h1>
        <p className="text-foreground/60 max-w-2xl">
          Browse all 13 categories of local services available in Malpas,
          Newport and surrounding areas within 10 miles.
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
    </div>
  );
}
