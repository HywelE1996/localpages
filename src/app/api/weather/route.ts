import { NextRequest, NextResponse } from "next/server";

interface WeatherDay {
  date: string;
  weatherCode: number;
  tempMax: number;
  tempMin: number;
  precipitationProbability: number;
  windSpeed: number;
}

interface WeatherCurrent {
  temperature: number;
  weatherCode: number;
  windSpeed: number;
  humidity: number;
}

export interface WeatherResponse {
  current: WeatherCurrent;
  daily: WeatherDay[];
  locationName: string;
}

// Simple in-memory cache
let cache: { key: string; data: WeatherResponse; expires: number } | null = null;

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const lat = searchParams.get("lat");
  const lng = searchParams.get("lng");

  if (!lat || !lng) {
    return NextResponse.json({ error: "lat and lng are required" }, { status: 400 });
  }

  const cacheKey = `${parseFloat(lat).toFixed(2)}_${parseFloat(lng).toFixed(2)}`;

  if (cache && cache.key === cacheKey && cache.expires > Date.now()) {
    return NextResponse.json(cache.data);
  }

  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max&timezone=Europe%2FLondon&forecast_days=7`;

    const res = await fetch(url);
    if (!res.ok) {
      return NextResponse.json({ error: "Weather API error" }, { status: 502 });
    }

    const data = await res.json();

    const response: WeatherResponse = {
      current: {
        temperature: Math.round(data.current.temperature_2m),
        weatherCode: data.current.weather_code,
        windSpeed: Math.round(data.current.wind_speed_10m),
        humidity: data.current.relative_humidity_2m,
      },
      daily: data.daily.time.map((date: string, i: number) => ({
        date,
        weatherCode: data.daily.weather_code[i],
        tempMax: Math.round(data.daily.temperature_2m_max[i]),
        tempMin: Math.round(data.daily.temperature_2m_min[i]),
        precipitationProbability: data.daily.precipitation_probability_max[i],
        windSpeed: Math.round(data.daily.wind_speed_10m_max[i]),
      })),
      locationName: "",
    };

    cache = { key: cacheKey, data: response, expires: Date.now() + 3600000 };

    return NextResponse.json(response);
  } catch {
    return NextResponse.json({ error: "Failed to fetch weather" }, { status: 500 });
  }
}
