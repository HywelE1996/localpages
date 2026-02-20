import { Calendar, Clock, MapPin, ExternalLink } from "lucide-react";
import type { LocalEvent } from "@/lib/events";
import { getCategoryLabel } from "@/lib/events";

const categoryColors: Record<string, string> = {
  music: "bg-purple-100 text-purple-700",
  food: "bg-orange-100 text-orange-700",
  sport: "bg-green-100 text-green-700",
  community: "bg-blue-100 text-blue-700",
  arts: "bg-pink-100 text-pink-700",
  market: "bg-amber-100 text-amber-700",
  festival: "bg-red-100 text-red-700",
};

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

interface EventCardProps {
  event: LocalEvent;
  compact?: boolean;
}

export default function EventCard({ event, compact = false }: EventCardProps) {
  const Wrapper = event.url ? "a" : "div";
  const wrapperProps = event.url
    ? { href: event.url, target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <Wrapper
      {...wrapperProps}
      className={`group block bg-white rounded-xl border border-border hover:border-primary/30 hover:shadow-md transition-all p-4 ${
        event.url ? "cursor-pointer" : ""
      }`}
    >
      <div className="flex items-start gap-4">
        {/* Date badge */}
        <div className="bg-primary/5 rounded-lg p-2.5 text-center shrink-0 min-w-[56px]">
          <div className="text-xs text-primary font-medium uppercase">
            {new Date(event.date).toLocaleDateString("en-GB", { month: "short" })}
          </div>
          <div className="text-xl font-bold text-primary">
            {new Date(event.date).getDate()}
          </div>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <h3
              className={`font-semibold text-foreground group-hover:text-primary transition-colors ${
                compact ? "text-sm line-clamp-1" : "text-base"
              }`}
            >
              {event.name}
            </h3>
            {event.url && (
              <ExternalLink className="w-4 h-4 text-foreground/30 group-hover:text-primary shrink-0 mt-0.5" />
            )}
          </div>

          {!compact && event.description && (
            <p className="text-foreground/60 text-sm mt-1 line-clamp-2">
              {event.description}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2">
            <span
              className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                categoryColors[event.category] || "bg-gray-100 text-gray-700"
              }`}
            >
              {getCategoryLabel(event.category)}
            </span>
            <span className="text-xs text-foreground/50 flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {formatDate(event.date)}
            </span>
            <span className="text-xs text-foreground/50 flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {event.time}
            </span>
            {!compact && (
              <span className="text-xs text-foreground/50 flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                {event.venue}
              </span>
            )}
          </div>
        </div>
      </div>
    </Wrapper>
  );
}
