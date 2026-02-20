import Link from "next/link";
import { Category } from "@/lib/supabase";
import CategoryIcon from "./CategoryIcon";

interface CategoryCardProps {
  category: Category;
  businessCount?: number;
}

export default function CategoryCard({
  category,
  businessCount,
}: CategoryCardProps) {
  return (
    <Link
      href={`/category/${category.slug}`}
      className="group bg-white rounded-xl p-6 shadow-sm border border-border hover:shadow-md hover:border-primary/20 transition-all duration-200"
    >
      <div className="flex flex-col items-center text-center gap-3">
        <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
          <CategoryIcon
            name={category.icon}
            className="w-7 h-7 text-primary"
          />
        </div>
        <div>
          <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
            {category.name}
          </h3>
          {businessCount !== undefined && (
            <p className="text-sm text-foreground/50 mt-1">
              {businessCount} {businessCount === 1 ? "business" : "businesses"}
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}
