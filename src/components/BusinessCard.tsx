import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { Business } from "@/lib/supabase";
import StarRating from "./StarRating";
import { getAverageRating, getReviewCount } from "@/lib/data";

interface BusinessCardProps {
  business: Business;
  distance?: number;
}

export default function BusinessCard({ business, distance }: BusinessCardProps) {
  const rating = getAverageRating(business.id);
  const reviewCount = getReviewCount(business.id);

  return (
    <Link
      href={`/business/${business.slug}`}
      className="group bg-white rounded-xl shadow-sm border border-border hover:shadow-md hover:border-primary/20 transition-all duration-200 overflow-hidden"
    >
      {/* Cover image placeholder */}
      <div className="h-40 bg-gradient-to-br from-primary/10 to-secondary/10 relative">
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-4xl font-bold text-primary/20">
            {business.name.charAt(0)}
          </span>
        </div>
        {business.featured && (
          <div className="absolute top-3 right-3 bg-secondary text-primary-dark text-xs font-semibold px-2 py-1 rounded-full">
            Featured
          </div>
        )}
        {business.categories && (
          <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm text-primary text-xs font-medium px-2 py-1 rounded-full">
            {business.categories.name}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors mb-1">
          {business.name}
        </h3>

        {rating > 0 && (
          <div className="mb-2">
            <StarRating
              rating={rating}
              size="sm"
              showCount
              count={reviewCount}
            />
          </div>
        )}

        <p className="text-sm text-foreground/60 line-clamp-2 mb-3">
          {business.description}
        </p>

        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-1 text-foreground/50">
            <MapPin className="w-3.5 h-3.5" />
            <span>{business.city}</span>
          </div>
          {distance !== undefined && (
            <span className="text-primary font-medium text-xs bg-primary/10 px-2 py-0.5 rounded-full">
              {distance < 1
                ? `${(distance * 5280).toFixed(0)} ft`
                : `${distance.toFixed(1)} mi`}
            </span>
          )}
        </div>

        {business.phone && (
          <div className="flex items-center gap-1 text-foreground/50 text-sm mt-2">
            <Phone className="w-3.5 h-3.5" />
            <span>{business.phone}</span>
          </div>
        )}
      </div>
    </Link>
  );
}
