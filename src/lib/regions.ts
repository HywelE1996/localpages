export interface Region {
  name: string;
  lat: number;
  lng: number;
  newsFeeds: { name: string; url: string }[];
  trafficRoads: string[];
  eventFilterRadius: number; // miles
}

export const regions: Record<string, Region> = {
  newport: {
    name: "Newport",
    lat: 51.5882,
    lng: -2.9977,
    newsFeeds: [
      { name: "BBC Wales", url: "https://feeds.bbci.co.uk/news/wales/rss.xml" },
      {
        name: "South Wales Argus",
        url: "https://www.southwalesargus.co.uk/news/rss/",
      },
      { name: "WalesOnline", url: "https://www.walesonline.co.uk/news/?service=rss" },
    ],
    trafficRoads: ["M4 J23", "M4 J24", "M4 J25", "M4 J26", "M4 J27", "M4 J28", "A449", "A4042", "A48", "Newport"],
    eventFilterRadius: 15,
  },
  cardiff: {
    name: "Cardiff",
    lat: 51.4816,
    lng: -3.1791,
    newsFeeds: [
      { name: "BBC Wales", url: "https://feeds.bbci.co.uk/news/wales/rss.xml" },
      { name: "WalesOnline", url: "https://www.walesonline.co.uk/news/?service=rss" },
    ],
    trafficRoads: ["M4 J29", "M4 J30", "M4 J31", "M4 J32", "M4 J33", "A470", "A48(M)", "Cardiff"],
    eventFilterRadius: 15,
  },
  swansea: {
    name: "Swansea",
    lat: 51.6214,
    lng: -3.9436,
    newsFeeds: [
      { name: "BBC Wales", url: "https://feeds.bbci.co.uk/news/wales/rss.xml" },
      { name: "WalesOnline", url: "https://www.walesonline.co.uk/news/?service=rss" },
    ],
    trafficRoads: ["M4 J42", "M4 J43", "M4 J44", "M4 J45", "M4 J46", "M4 J47", "A483", "A484", "Swansea"],
    eventFilterRadius: 20,
  },
  bristol: {
    name: "Bristol",
    lat: 51.4545,
    lng: -2.5879,
    newsFeeds: [
      { name: "BBC Bristol", url: "https://feeds.bbci.co.uk/news/england/bristol/rss.xml" },
    ],
    trafficRoads: ["M4 J18", "M4 J19", "M4 J20", "M4 J21", "M4 J22", "M5", "M32", "A4", "A38", "Bristol"],
    eventFilterRadius: 15,
  },
};

export const DEFAULT_REGION = regions.newport;

function haversineDistance(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 3959;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export function getRegionFromCoords(lat: number, lng: number): Region {
  let closest: Region = DEFAULT_REGION;
  let minDist = Infinity;

  for (const region of Object.values(regions)) {
    const dist = haversineDistance(lat, lng, region.lat, region.lng);
    if (dist < minDist) {
      minDist = dist;
      closest = region;
    }
  }

  return closest;
}
