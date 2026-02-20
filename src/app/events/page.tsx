"use client";

import { useMemo, useState } from "react";
import { useLocation } from "@/lib/location-context";
import { getNearbyEvents, getCategoryLabel, type LocalEvent } from "@/lib/events";
import EventCard from "@/components/EventCard";
import { CalendarDays } from "lucide-react";

const allCategories: LocalEvent["category"][] = [
  "music",
  "food",
  "sport",
  "community",
  "arts",
  "market",
  "festival",
];

export default function EventsPage() {
  const { lat, lng, locationName } = useLocation();
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const nearbyEvents = useMemo(
    () => getNearbyEvents(lat, lng, 30),
    [lat, lng]
  );

  const filtered =
    activeCategory === "all"
      ? nearbyEvents
      : nearbyEvents.filter((e) => e.category === activeCategory);

  // Only show category tabs that have events
  const activeCats = allCategories.filter((cat) =>
    nearbyEvents.some((e) => e.category === cat)
  );

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
          <CalendarDays className="w-5 h-5 text-primary" />
        </div>
        <h1 className="text-3xl font-bold text-foreground">Local Events</h1>
      </div>
      <p className="text-foreground/60 mb-8">
        Upcoming events near {locationName}
      </p>

      {/* Category filter tabs */}
      {activeCats.length > 1 && (
        <div className="flex flex-wrap gap-2 mb-6">
          <button
            onClick={() => setActiveCategory("all")}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
              activeCategory === "all"
                ? "bg-primary text-white"
                : "bg-muted text-foreground/60 hover:text-foreground"
            }`}
          >
            All Events
          </button>
          {activeCats.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                activeCategory === cat
                  ? "bg-primary text-white"
                  : "bg-muted text-foreground/60 hover:text-foreground"
              }`}
            >
              {getCategoryLabel(cat)}
            </button>
          ))}
        </div>
      )}

      {filtered.length === 0 ? (
        <p className="text-foreground/50 text-center py-12">
          No upcoming events found nearby. Check back soon!
        </p>
      ) : (
        <div className="space-y-4">
          {filtered.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      )}
    </div>
  );
}
