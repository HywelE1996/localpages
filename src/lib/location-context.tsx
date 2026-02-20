"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { DEFAULT_LAT, DEFAULT_LNG, DEFAULT_LOCATION_NAME } from "@/lib/supabase";
import { getRegionFromCoords } from "@/lib/regions";

interface LocationState {
  lat: number;
  lng: number;
  locationName: string;
  loading: boolean;
  error: string | null;
}

const LocationContext = createContext<LocationState>({
  lat: DEFAULT_LAT,
  lng: DEFAULT_LNG,
  locationName: DEFAULT_LOCATION_NAME,
  loading: true,
  error: null,
});

export function LocationProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<LocationState>({
    lat: DEFAULT_LAT,
    lng: DEFAULT_LNG,
    locationName: DEFAULT_LOCATION_NAME,
    loading: true,
    error: null,
  });

  useEffect(() => {
    if (!navigator.geolocation) {
      setState((prev) => ({ ...prev, loading: false, error: "Geolocation not supported" }));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const region = getRegionFromCoords(latitude, longitude);
        setState({
          lat: latitude,
          lng: longitude,
          locationName: region.name,
          loading: false,
          error: null,
        });
      },
      () => {
        // Permission denied or error — use defaults
        setState((prev) => ({ ...prev, loading: false, error: "Location access denied" }));
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
    );
  }, []);

  return (
    <LocationContext.Provider value={state}>{children}</LocationContext.Provider>
  );
}

export function useLocation() {
  return useContext(LocationContext);
}
