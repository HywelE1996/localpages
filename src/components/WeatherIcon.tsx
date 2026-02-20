import {
  Sun,
  Cloud,
  CloudRain,
  CloudDrizzle,
  CloudSnow,
  CloudLightning,
  CloudFog,
  CloudSun,
  type LucideIcon,
} from "lucide-react";

// WMO Weather interpretation codes → Lucide icons
const weatherCodeMap: Record<number, { icon: LucideIcon; label: string }> = {
  0: { icon: Sun, label: "Clear sky" },
  1: { icon: Sun, label: "Mainly clear" },
  2: { icon: CloudSun, label: "Partly cloudy" },
  3: { icon: Cloud, label: "Overcast" },
  45: { icon: CloudFog, label: "Fog" },
  48: { icon: CloudFog, label: "Depositing rime fog" },
  51: { icon: CloudDrizzle, label: "Light drizzle" },
  53: { icon: CloudDrizzle, label: "Moderate drizzle" },
  55: { icon: CloudDrizzle, label: "Dense drizzle" },
  56: { icon: CloudDrizzle, label: "Freezing drizzle" },
  57: { icon: CloudDrizzle, label: "Dense freezing drizzle" },
  61: { icon: CloudRain, label: "Slight rain" },
  63: { icon: CloudRain, label: "Moderate rain" },
  65: { icon: CloudRain, label: "Heavy rain" },
  66: { icon: CloudRain, label: "Freezing rain" },
  67: { icon: CloudRain, label: "Heavy freezing rain" },
  71: { icon: CloudSnow, label: "Slight snow" },
  73: { icon: CloudSnow, label: "Moderate snow" },
  75: { icon: CloudSnow, label: "Heavy snow" },
  77: { icon: CloudSnow, label: "Snow grains" },
  80: { icon: CloudRain, label: "Slight showers" },
  81: { icon: CloudRain, label: "Moderate showers" },
  82: { icon: CloudRain, label: "Violent showers" },
  85: { icon: CloudSnow, label: "Slight snow showers" },
  86: { icon: CloudSnow, label: "Heavy snow showers" },
  95: { icon: CloudLightning, label: "Thunderstorm" },
  96: { icon: CloudLightning, label: "Thunderstorm with hail" },
  99: { icon: CloudLightning, label: "Thunderstorm with heavy hail" },
};

interface WeatherIconProps {
  code: number;
  className?: string;
}

export default function WeatherIcon({ code, className = "w-6 h-6" }: WeatherIconProps) {
  const mapping = weatherCodeMap[code] || { icon: Cloud, label: "Unknown" };
  const Icon = mapping.icon;
  return <Icon className={className} aria-label={mapping.label} />;
}

export function getWeatherLabel(code: number): string {
  return weatherCodeMap[code]?.label || "Unknown";
}
