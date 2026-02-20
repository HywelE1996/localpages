"use client";

import { useEffect, useState } from "react";
import { useLocation } from "@/lib/location-context";
import NewsCard from "@/components/NewsCard";
import type { RSSItem } from "@/lib/rss-parser";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface NewsSectionProps {
  limit?: number;
  showViewAll?: boolean;
}

export default function NewsSection({ limit = 4, showViewAll = true }: NewsSectionProps) {
  const { lat, lng, locationName, loading: locationLoading } = useLocation();
  const [articles, setArticles] = useState<RSSItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (locationLoading) return;

    fetch(`/api/news?lat=${lat}&lng=${lng}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.articles) setArticles(data.articles);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [lat, lng, locationLoading]);

  if (loading || locationLoading) {
    return (
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-6">Local News</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[...Array(limit)].map((_, i) => (
            <div key={i} className="bg-white rounded-xl border border-border p-4 animate-pulse">
              <div className="h-5 bg-muted rounded w-3/4 mb-3" />
              <div className="h-3 bg-muted rounded w-full mb-2" />
              <div className="h-3 bg-muted rounded w-1/3" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (articles.length === 0) return null;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-foreground">
          Local News — {locationName}
        </h2>
        {showViewAll && (
          <Link
            href="/news"
            className="inline-flex items-center gap-1.5 text-primary hover:text-primary-light font-medium text-sm transition-colors"
          >
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        )}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {articles.slice(0, limit).map((article, i) => (
          <NewsCard key={i} article={article} compact={limit <= 4} />
        ))}
      </div>
    </div>
  );
}
