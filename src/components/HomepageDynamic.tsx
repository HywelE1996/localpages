"use client";

import { useLocation } from "@/lib/location-context";
import WeatherWidget from "@/components/WeatherWidget";
import TrafficWidget from "@/components/TrafficWidget";
import NewsSection from "@/components/NewsSection";
import EventsSection from "@/components/EventsSection";
import { MapPin } from "lucide-react";

export default function HomepageDynamic() {
  const { locationName, loading } = useLocation();

  return (
    <>
      {/* Location indicator */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-2">
        <div className="inline-flex items-center gap-2 text-sm text-foreground/60">
          <MapPin className="w-4 h-4 text-primary" />
          {loading ? (
            <span className="animate-pulse bg-muted rounded w-40 h-4 inline-block" />
          ) : (
            <span>Showing results for <strong className="text-foreground">{locationName}</strong></span>
          )}
        </div>
      </div>

      {/* Weather + Traffic Row */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <WeatherWidget />
          <TrafficWidget />
        </div>
      </section>

      {/* Local News */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <NewsSection limit={4} showViewAll />
      </section>

      {/* Upcoming Events */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-10">
        <EventsSection limit={4} showViewAll />
      </section>
    </>
  );
}
