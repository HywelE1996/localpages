import { NextRequest, NextResponse } from "next/server";
import { getRegionFromCoords } from "@/lib/regions";
import { XMLParser } from "fast-xml-parser";

export interface TrafficIncident {
  title: string;
  description: string;
  severity: "low" | "medium" | "high";
  road: string;
  pubDate: string;
}

const parser = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: "@_" });

// Simple in-memory cache
let trafficCache: { key: string; data: TrafficIncident[]; expires: number } | null = null;

function classifySeverity(text: string): "low" | "medium" | "high" {
  const lower = text.toLowerCase();
  if (lower.includes("closed") || lower.includes("accident") || lower.includes("collision") || lower.includes("serious")) {
    return "high";
  }
  if (lower.includes("delay") || lower.includes("slow") || lower.includes("congestion") || lower.includes("roadworks")) {
    return "medium";
  }
  return "low";
}

function extractRoad(title: string): string {
  const match = title.match(/\b(M\d+|A\d+\(?[A-Z]?\)?|B\d+)\b/i);
  return match ? match[0].toUpperCase() : "Local Road";
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const lat = searchParams.get("lat");
  const lng = searchParams.get("lng");

  if (!lat || !lng) {
    return NextResponse.json({ error: "lat and lng are required" }, { status: 400 });
  }

  const region = getRegionFromCoords(parseFloat(lat), parseFloat(lng));
  const cacheKey = region.name;

  if (trafficCache && trafficCache.key === cacheKey && trafficCache.expires > Date.now()) {
    return NextResponse.json({ incidents: trafficCache.data, region: region.name });
  }

  try {
    const res = await fetch("https://traffic.wales/api/rss/all", {
      next: { revalidate: 600 },
    });

    if (!res.ok) {
      return NextResponse.json({ incidents: [], region: region.name });
    }

    const xml = await res.text();
    const parsed = parser.parse(xml);

    const channel = parsed?.rss?.channel;
    if (!channel) {
      return NextResponse.json({ incidents: [], region: region.name });
    }

    const items = Array.isArray(channel.item) ? channel.item : channel.item ? [channel.item] : [];

    const filtered: TrafficIncident[] = items
      .filter((item: Record<string, string>) => {
        const text = `${item.title || ""} ${item.description || ""}`.toLowerCase();
        return region.trafficRoads.some((road) => text.includes(road.toLowerCase()));
      })
      .map((item: Record<string, string>) => ({
        title: item.title || "",
        description: (item.description || "").replace(/<[^>]*>/g, "").trim(),
        severity: classifySeverity(`${item.title} ${item.description}`),
        road: extractRoad(item.title || ""),
        pubDate: item.pubDate || "",
      }));

    trafficCache = { key: cacheKey, data: filtered, expires: Date.now() + 600000 };

    return NextResponse.json({ incidents: filtered, region: region.name });
  } catch {
    return NextResponse.json({ incidents: [], region: region.name });
  }
}
