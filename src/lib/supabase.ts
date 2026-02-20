import { createClient, SupabaseClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

// Only create the client if credentials are configured
export const supabase: SupabaseClient | null =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

export type Category = {
  id: number;
  name: string;
  slug: string;
  description: string;
  icon: string;
  image_url: string;
};

export type Business = {
  id: number;
  name: string;
  slug: string;
  description: string;
  category_id: number;
  address: string;
  city: string;
  postcode: string;
  phone: string;
  email: string;
  website: string;
  lat: number;
  lng: number;
  logo_url: string;
  cover_image_url: string;
  services: string[];
  featured: boolean;
  created_at: string;
  categories?: Category;
};

export type Review = {
  id: number;
  business_id: number;
  reviewer_name: string;
  rating: number;
  comment: string;
  created_at: string;
};

export type BusinessHours = {
  id: number;
  business_id: number;
  day_of_week: number;
  open_time: string;
  close_time: string;
};

// Default location: Malpas, Newport
export const DEFAULT_LAT = 51.6004;
export const DEFAULT_LNG = -3.0214;
export const DEFAULT_LOCATION_NAME = "Malpas, Newport";

export function calculateDistance(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const R = 3959; // Earth's radius in miles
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
