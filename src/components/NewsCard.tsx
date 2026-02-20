import { ExternalLink } from "lucide-react";
import type { RSSItem } from "@/lib/rss-parser";

function timeAgo(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  if (diffMins < 60) return `${diffMins}m ago`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  return `${diffDays}d ago`;
}

interface NewsCardProps {
  article: RSSItem;
  compact?: boolean;
}

export default function NewsCard({ article, compact = false }: NewsCardProps) {
  return (
    <a
      href={article.link}
      target="_blank"
      rel="noopener noreferrer"
      className="group block bg-white rounded-xl border border-border hover:border-primary/30 hover:shadow-md transition-all p-4"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h3
            className={`font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2 ${
              compact ? "text-sm" : "text-base"
            }`}
          >
            {article.title}
          </h3>
          {!compact && article.description && (
            <p className="text-foreground/60 text-sm mt-1.5 line-clamp-2">
              {article.description}
            </p>
          )}
          <div className="flex items-center gap-2 mt-2">
            <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full">
              {article.source}
            </span>
            {article.pubDate && (
              <span className="text-xs text-foreground/40">
                {timeAgo(article.pubDate)}
              </span>
            )}
          </div>
        </div>
        <ExternalLink className="w-4 h-4 text-foreground/30 group-hover:text-primary shrink-0 mt-1" />
      </div>
    </a>
  );
}
