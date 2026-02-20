"use client";

import { useEffect, useState } from "react";
import { useLocation } from "@/lib/location-context";
import { AlertTriangle, CheckCircle, Construction, CircleAlert } from "lucide-react";
import type { TrafficIncident } from "@/app/api/traffic/route";

const severityConfig = {
  high: { color: "bg-red-500/20 text-red-200 border-red-500/30", icon: AlertTriangle, label: "Severe" },
  medium: { color: "bg-amber-500/20 text-amber-200 border-amber-500/30", icon: Construction, label: "Moderate" },
  low: { color: "bg-green-500/20 text-green-200 border-green-500/30", icon: CircleAlert, label: "Minor" },
};

export default function TrafficWidget() {
  const { lat, lng, locationName, loading: locationLoading } = useLocation();
  const [incidents, setIncidents] = useState<TrafficIncident[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (locationLoading) return;

    fetch(`/api/traffic?lat=${lat}&lng=${lng}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.incidents) setIncidents(data.incidents);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [lat, lng, locationLoading]);

  if (loading || locationLoading) {
    return (
      <div className="bg-gray-800 rounded-2xl p-6 text-white animate-pulse">
        <div className="h-6 bg-white/10 rounded w-32 mb-4" />
        <div className="space-y-3">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-12 bg-white/10 rounded" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-800 rounded-2xl p-6 text-white">
      <h3 className="text-sm font-medium text-white/80 mb-3">
        Traffic near {locationName}
      </h3>

      {incidents.length === 0 ? (
        <div className="flex items-center gap-3 text-green-300">
          <CheckCircle className="w-5 h-5" />
          <span className="text-sm">No incidents reported — roads are clear</span>
        </div>
      ) : (
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {incidents.slice(0, 5).map((incident, i) => {
            const config = severityConfig[incident.severity];
            const Icon = config.icon;
            return (
              <div
                key={i}
                className={`flex items-start gap-3 p-2.5 rounded-lg border ${config.color}`}
              >
                <Icon className="w-4 h-4 mt-0.5 shrink-0" />
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold bg-white/10 px-1.5 py-0.5 rounded">
                      {incident.road}
                    </span>
                    <span className="text-xs opacity-70">{config.label}</span>
                  </div>
                  <p className="text-xs mt-1 opacity-80 line-clamp-2">
                    {incident.title}
                  </p>
                </div>
              </div>
            );
          })}
          {incidents.length > 5 && (
            <p className="text-xs text-white/50 text-center pt-1">
              + {incidents.length - 5} more incidents
            </p>
          )}
        </div>
      )}
    </div>
  );
}
