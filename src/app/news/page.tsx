"use client";

import { useEffect, useState } from "react";
import { useLocation } from "@/lib/location-context";
import NewsCard from "@/components/NewsCard";
import type { RSSItem } from "@/lib/rss-parser";
import { Newspaper } from "lucide-react";

export default function NewsPage() {
  const { lat, lng, locationName, loading: locationLoading } = useLocation();
  const [articles, setArticles] = useState<RSSItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeSource, setActiveSource] = useState<string>("all");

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

  const sources = ["all", ...Array.from(new Set(articles.map((a) => a.source)))];
  const filtered =
    activeSource === "all"
      ? articles
      : articles.filter((a) => a.source === activeSource);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
          <Newspaper className="w-5 h-5 text-primary" />
        </div>
        <h1 className="text-3xl font-bold text-foreground">Local News</h1>
      </div>
      <p className="text-foreground/60 mb-8">
        Latest news for the {locationName} area
      </p>

      {/* Source filter tabs */}
      {articles.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-6">
          {sources.map((source) => (
            <button
              key={source}
              onClick={() => setActiveSource(source)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                activeSource === source
                  ? "bg-primary text-white"
                  : "bg-muted text-foreground/60 hover:text-foreground"
              }`}
            >
              {source === "all" ? "All Sources" : source}
            </button>
          ))}
        </div>
      )}

      {loading || locationLoading ? (
        <div className="space-y-4">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="bg-white rounded-xl border border-border p-4 animate-pulse">
              <div className="h-5 bg-muted rounded w-3/4 mb-3" />
              <div className="h-3 bg-muted rounded w-full mb-2" />
              <div className="h-3 bg-muted rounded w-1/3" />
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <p className="text-foreground/50 text-center py-12">
          No news articles available right now. Check back later.
        </p>
      ) : (
        <div className="space-y-4">
          {filtered.map((article, i) => (
            <NewsCard key={i} article={article} />
          ))}
        </div>
      )}
    </div>
  );
}
