export interface LocalEvent {
  id: number;
  name: string;
  date: string; // ISO date
  time: string;
  venue: string;
  lat: number;
  lng: number;
  description: string;
  category: "music" | "food" | "sport" | "community" | "arts" | "market" | "festival";
  url?: string;
}

export const events: LocalEvent[] = [
  {
    id: 1,
    name: "Newport Farmers Market",
    date: "2026-03-07",
    time: "09:00 - 14:00",
    venue: "Newport Market, Upper Dock Street",
    lat: 51.5875,
    lng: -2.9981,
    description: "Fresh local produce, artisan breads, Welsh cheeses, and seasonal vegetables from local farms.",
    category: "market",
    url: "https://www.newportliveevents.com",
  },
  {
    id: 2,
    name: "Cardiff Half Marathon",
    date: "2026-03-22",
    time: "10:00",
    venue: "Cardiff City Centre",
    lat: 51.4816,
    lng: -3.1791,
    description: "One of the UK's biggest and best half marathons, winding through the heart of the Welsh capital.",
    category: "sport",
    url: "https://www.cardiffhalfmarathon.co.uk",
  },
  {
    id: 3,
    name: "WalesOnline Food Festival",
    date: "2026-03-14",
    time: "10:00 - 18:00",
    venue: "Bute Park, Cardiff",
    lat: 51.4873,
    lng: -3.1905,
    description: "Celebrate Welsh food and drink with over 100 stalls, live cooking demos, and family activities.",
    category: "food",
  },
  {
    id: 4,
    name: "Newport Live Comedy Night",
    date: "2026-03-06",
    time: "19:30",
    venue: "The Riverfront, Newport",
    lat: 51.5842,
    lng: -2.9920,
    description: "An evening of stand-up comedy featuring top Welsh comedians and emerging talent.",
    category: "arts",
    url: "https://www.newportlive.co.uk",
  },
  {
    id: 5,
    name: "Caerleon Arts Festival",
    date: "2026-04-18",
    time: "10:00 - 17:00",
    venue: "Caerleon Town Centre",
    lat: 51.6113,
    lng: -2.9527,
    description: "A celebration of local arts and crafts in the historic Roman town of Caerleon.",
    category: "arts",
  },
  {
    id: 6,
    name: "Tredegar Park Parkrun",
    date: "2026-03-07",
    time: "09:00",
    venue: "Tredegar Park, Newport",
    lat: 51.5717,
    lng: -3.0297,
    description: "Free weekly 5k run in the beautiful grounds of Tredegar Park. All abilities welcome.",
    category: "sport",
    url: "https://www.parkrun.org.uk/tredegar-park/",
  },
  {
    id: 7,
    name: "Swansea Bay 10K",
    date: "2026-04-05",
    time: "10:00",
    venue: "Swansea Bay Waterfront",
    lat: 51.6145,
    lng: -3.9398,
    description: "A scenic 10K run along the stunning Swansea Bay promenade.",
    category: "sport",
  },
  {
    id: 8,
    name: "Newport Medieval Ship Talk",
    date: "2026-03-20",
    time: "14:00",
    venue: "Newport Museum & Art Gallery",
    lat: 51.5879,
    lng: -2.9985,
    description: "Learn about the 15th-century Newport Ship — one of the most important maritime finds in the UK.",
    category: "community",
  },
  {
    id: 9,
    name: "Celtic Manor Food & Drink Festival",
    date: "2026-04-25",
    time: "11:00 - 20:00",
    venue: "Celtic Manor Resort, Newport",
    lat: 51.6095,
    lng: -2.9701,
    description: "Premium food and drink festival at the world-famous Celtic Manor Resort.",
    category: "food",
  },
  {
    id: 10,
    name: "Cardiff Bay Music Festival",
    date: "2026-05-02",
    time: "12:00 - 22:00",
    venue: "Cardiff Bay, Roald Dahl Plass",
    lat: 51.4654,
    lng: -3.1634,
    description: "Open-air music festival featuring Welsh bands and international artists on the waterfront.",
    category: "music",
  },
  {
    id: 11,
    name: "Abergavenny Spring Market",
    date: "2026-03-28",
    time: "09:00 - 16:00",
    venue: "Abergavenny Market Hall",
    lat: 51.8242,
    lng: -3.0173,
    description: "Seasonal market celebrating spring produce from the Brecon Beacons region.",
    category: "market",
  },
  {
    id: 12,
    name: "Newport Community Clean-Up",
    date: "2026-03-15",
    time: "10:00 - 13:00",
    venue: "Belle Vue Park, Newport",
    lat: 51.5813,
    lng: -2.9820,
    description: "Join your neighbours to help keep Newport beautiful. Litter picks, planting, and refreshments provided.",
    category: "community",
  },
  {
    id: 13,
    name: "Rodney Parade Rugby: Dragons v Scarlets",
    date: "2026-03-13",
    time: "19:35",
    venue: "Rodney Parade, Newport",
    lat: 51.5860,
    lng: -2.9856,
    description: "United Rugby Championship clash under the Friday night lights at Rodney Parade.",
    category: "sport",
  },
  {
    id: 14,
    name: "Bristol Harbour Festival",
    date: "2026-05-16",
    time: "10:00 - 21:00",
    venue: "Bristol Harbour",
    lat: 51.4494,
    lng: -2.5966,
    description: "One of Europe's largest free outdoor events, with boats, music, dance, and food.",
    category: "festival",
  },
  {
    id: 15,
    name: "Usk Castle Spring Fair",
    date: "2026-04-11",
    time: "10:00 - 16:00",
    venue: "Usk Castle, Monmouthshire",
    lat: 51.7021,
    lng: -2.9015,
    description: "Family-friendly spring fair at the stunning medieval castle grounds with craft stalls and live music.",
    category: "festival",
  },
  {
    id: 16,
    name: "Newport Craft Beer Festival",
    date: "2026-04-04",
    time: "12:00 - 22:00",
    venue: "Tiny Rebel Brewery, Newport",
    lat: 51.5788,
    lng: -3.0058,
    description: "Sample over 50 craft beers from Welsh breweries and street food vendors.",
    category: "food",
  },
];

export function getUpcomingEvents(): LocalEvent[] {
  const now = new Date();
  return events
    .filter((e) => new Date(e.date) >= now)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
}

export function getNearbyEvents(lat: number, lng: number, radiusMiles: number = 20): LocalEvent[] {
  const upcoming = getUpcomingEvents();
  return upcoming.filter((event) => {
    const dist = haversine(lat, lng, event.lat, event.lng);
    return dist <= radiusMiles;
  });
}

function haversine(lat1: number, lng1: number, lat2: number, lng2: number): number {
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

const categoryLabels: Record<LocalEvent["category"], string> = {
  music: "Music",
  food: "Food & Drink",
  sport: "Sport",
  community: "Community",
  arts: "Arts & Culture",
  market: "Markets",
  festival: "Festival",
};

export function getCategoryLabel(category: LocalEvent["category"]): string {
  return categoryLabels[category];
}
