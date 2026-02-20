"use client";

import { useMemo } from "react";
import { useLocation } from "@/lib/location-context";
import { getNearbyEvents } from "@/lib/events";
import EventCard from "@/components/EventCard";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface EventsSectionProps {
  limit?: number;
  showViewAll?: boolean;
}

export default function EventsSection({ limit = 4, showViewAll = true }: EventsSectionProps) {
  const { lat, lng, locationName } = useLocation();

  const nearbyEvents = useMemo(
    () => getNearbyEvents(lat, lng, 25),
    [lat, lng]
  );

  if (nearbyEvents.length === 0) return null;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-foreground">
          Upcoming Events near {locationName}
        </h2>
        {showViewAll && (
          <Link
            href="/events"
            className="inline-flex items-center gap-1.5 text-primary hover:text-primary-light font-medium text-sm transition-colors"
          >
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        )}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {nearbyEvents.slice(0, limit).map((event) => (
          <EventCard key={event.id} event={event} compact={limit <= 4} />
        ))}
      </div>
    </div>
  );
}
