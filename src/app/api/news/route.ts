import { NextRequest, NextResponse } from "next/server";
import { getRegionFromCoords } from "@/lib/regions";
import { fetchRSSFeed, RSSItem } from "@/lib/rss-parser";

// Simple in-memory cache
const newsCache = new Map<string, { data: RSSItem[]; expires: number }>();

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const lat = searchParams.get("lat");
  const lng = searchParams.get("lng");

  if (!lat || !lng) {
    return NextResponse.json({ error: "lat and lng are required" }, { status: 400 });
  }

  const region = getRegionFromCoords(parseFloat(lat), parseFloat(lng));
  const cacheKey = region.name;

  const cached = newsCache.get(cacheKey);
  if (cached && cached.expires > Date.now()) {
    return NextResponse.json({ articles: cached.data, region: region.name });
  }

  try {
    const feedPromises = region.newsFeeds.map((feed) =>
      fetchRSSFeed(feed.url, feed.name)
    );

    const results = await Promise.all(feedPromises);
    const allArticles = results
      .flat()
      .sort((a, b) => new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime());

    newsCache.set(cacheKey, { data: allArticles, expires: Date.now() + 600000 });

    return NextResponse.json({ articles: allArticles, region: region.name });
  } catch {
    return NextResponse.json({ error: "Failed to fetch news" }, { status: 500 });
  }
}
