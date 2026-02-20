import { Star } from "lucide-react";

interface StarRatingProps {
  rating: number;
  size?: "sm" | "md" | "lg";
  showCount?: boolean;
  count?: number;
}

export default function StarRating({
  rating,
  size = "md",
  showCount = false,
  count = 0,
}: StarRatingProps) {
  const sizeClasses = {
    sm: "w-3.5 h-3.5",
    md: "w-4 h-4",
    lg: "w-5 h-5",
  };

  const textClasses = {
    sm: "text-xs",
    md: "text-sm",
    lg: "text-base",
  };

  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`${sizeClasses[size]} ${
            star <= Math.round(rating)
              ? "fill-secondary text-secondary"
              : "fill-none text-gray-300"
          }`}
        />
      ))}
      {showCount && count > 0 && (
        <span className={`${textClasses[size]} text-foreground/60 ml-1`}>
          ({count})
        </span>
      )}
    </div>
  );
}
