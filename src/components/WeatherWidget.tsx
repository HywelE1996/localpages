"use client";

import { useEffect, useState } from "react";
import { useLocation } from "@/lib/location-context";
import WeatherIcon, { getWeatherLabel } from "@/components/WeatherIcon";
import { Droplets, Wind } from "lucide-react";
import type { WeatherResponse } from "@/app/api/weather/route";

export default function WeatherWidget() {
  const { lat, lng, locationName, loading: locationLoading } = useLocation();
  const [weather, setWeather] = useState<WeatherResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (locationLoading) return;

    fetch(`/api/weather?lat=${lat}&lng=${lng}`)
      .then((res) => res.json())
      .then((data) => {
        if (!data.error) setWeather(data);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [lat, lng, locationLoading]);

  if (loading || locationLoading) {
    return (
      <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white animate-pulse">
        <div className="h-6 bg-white/20 rounded w-32 mb-4" />
        <div className="h-16 bg-white/20 rounded w-24 mb-4" />
        <div className="flex gap-3">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-16 bg-white/20 rounded flex-1" />
          ))}
        </div>
      </div>
    );
  }

  if (!weather) {
    return (
      <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white">
        <p className="text-white/70">Weather unavailable</p>
      </div>
    );
  }

  const today = weather.daily[0];
  const forecast = weather.daily.slice(1);
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white">
      <h3 className="text-sm font-medium text-white/80 mb-3">
        Weather in {locationName}
      </h3>

      {/* Current / Today */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-4">
          <WeatherIcon code={weather.current.weatherCode} className="w-14 h-14" />
          <div>
            <div className="text-4xl font-bold">{weather.current.temperature}&deg;C</div>
            <div className="text-white/80 text-sm">{getWeatherLabel(weather.current.weatherCode)}</div>
          </div>
        </div>
        <div className="text-right text-sm space-y-1">
          <div className="flex items-center gap-1.5 justify-end text-white/80">
            <Wind className="w-4 h-4" />
            <span>{weather.current.windSpeed} km/h</span>
          </div>
          <div className="flex items-center gap-1.5 justify-end text-white/80">
            <Droplets className="w-4 h-4" />
            <span>{weather.current.humidity}%</span>
          </div>
          <div className="text-white/60 text-xs">
            H: {today.tempMax}&deg; L: {today.tempMin}&deg;
          </div>
        </div>
      </div>

      {/* 6-day forecast */}
      <div className="grid grid-cols-6 gap-2">
        {forecast.map((day) => {
          const date = new Date(day.date);
          return (
            <div
              key={day.date}
              className="bg-white/10 rounded-xl p-2 text-center"
            >
              <div className="text-xs text-white/70 mb-1">
                {dayNames[date.getDay()]}
              </div>
              <WeatherIcon code={day.weatherCode} className="w-6 h-6 mx-auto mb-1" />
              <div className="text-xs font-medium">
                {day.tempMax}&deg;
              </div>
              <div className="text-xs text-white/60">
                {day.tempMin}&deg;
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
