import { XMLParser } from "fast-xml-parser";

export interface RSSItem {
  title: string;
  link: string;
  description: string;
  pubDate: string;
  source: string;
}

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: "@_",
});

export async function fetchRSSFeed(url: string, sourceName: string): Promise<RSSItem[]> {
  try {
    const res = await fetch(url, { next: { revalidate: 600 } });
    if (!res.ok) return [];

    const xml = await res.text();
    const parsed = parser.parse(xml);

    const channel = parsed?.rss?.channel;
    if (!channel) return [];

    const items = Array.isArray(channel.item) ? channel.item : channel.item ? [channel.item] : [];

    return items.map((item: Record<string, string>) => ({
      title: item.title || "",
      link: item.link || "",
      description: stripHtml(item.description || ""),
      pubDate: item.pubDate || "",
      source: sourceName,
    }));
  } catch {
    return [];
  }
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, "").trim();
}
