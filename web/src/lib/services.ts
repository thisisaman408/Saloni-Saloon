/**
 * Service catalogue. Real (non-promo) prices.
 * Source: PRODUCT_SPEC.md §2 + cross-referenced with MakeoverZ, MagicPin.
 */

export type ServiceCategory =
  | "hair"
  | "color"
  | "skin"
  | "nails"
  | "waxing"
  | "makeup"
  | "bridal";

export interface Service {
  id: string;
  name: string;
  category: ServiceCategory;
  price: number; // INR — undiscounted
  durationMin: number;
  description?: string;
  popular?: boolean;
}

export const CATEGORIES: { id: ServiceCategory; label: string; icon: string }[] = [
  { id: "hair", label: "Hair", icon: "scissors" },
  { id: "color", label: "Colour & Treatments", icon: "palette" },
  { id: "skin", label: "Skin & Facials", icon: "sparkles" },
  { id: "nails", label: "Nails", icon: "hand" },
  { id: "waxing", label: "Waxing", icon: "leaf" },
  { id: "makeup", label: "Makeup", icon: "wand" },
  { id: "bridal", label: "Bridal", icon: "heart" },
];

export const SERVICES: Service[] = [
  // Hair
  { id: "h-men", name: "Men's haircut + wash", category: "hair", price: 500, durationMin: 30, popular: true },
  { id: "h-women", name: "Women's cut + wash + blow-dry", category: "hair", price: 800, durationMin: 60, popular: true },
  { id: "h-spa", name: "Hair spa + cut", category: "hair", price: 1500, durationMin: 90 },
  { id: "h-blow", name: "Blow-dry & styling", category: "hair", price: 600, durationMin: 30 },

  // Colour & treatments
  { id: "c-global", name: "Global colour", category: "color", price: 4000, durationMin: 120, popular: true, description: "L'Oréal Professional" },
  { id: "c-highlight", name: "Highlights / balayage", category: "color", price: 4500, durationMin: 150 },
  { id: "c-keratin", name: "Keratin treatment", category: "color", price: 8000, durationMin: 180, description: "Long-lasting frizz control" },
  { id: "c-smooth", name: "Smoothening", category: "color", price: 7000, durationMin: 180 },
  { id: "c-rebond", name: "Rebonding", category: "color", price: 5000, durationMin: 180 },

  // Skin
  { id: "s-gold", name: "Gold facial", category: "skin", price: 1800, durationMin: 60, popular: true },
  { id: "s-diamond", name: "Diamond facial", category: "skin", price: 2200, durationMin: 75 },
  { id: "s-clean", name: "Cleanup", category: "skin", price: 800, durationMin: 45 },
  { id: "s-bleach", name: "Bleach + de-tan", category: "skin", price: 700, durationMin: 30 },

  // Nails
  { id: "n-mp", name: "Manicure + pedicure", category: "nails", price: 1000, durationMin: 90, popular: true },
  { id: "n-mani", name: "Manicure", category: "nails", price: 500, durationMin: 30 },
  { id: "n-pedi", name: "Pedicure", category: "nails", price: 600, durationMin: 45 },
  { id: "n-art", name: "Nail art (per nail)", category: "nails", price: 80, durationMin: 5 },

  // Waxing
  { id: "w-fal", name: "Full arms + legs (standard)", category: "waxing", price: 700, durationMin: 60 },
  { id: "w-fal-rica", name: "Full arms + legs (Rica)", category: "waxing", price: 1500, durationMin: 60, description: "Premium, painless" },
  { id: "w-face", name: "Face threading + upper lip", category: "waxing", price: 200, durationMin: 15 },

  // Makeup
  { id: "m-party", name: "Party makeup + hair styling", category: "makeup", price: 4000, durationMin: 90, popular: true },
  { id: "m-engage", name: "Engagement makeup + saree drape", category: "makeup", price: 6500, durationMin: 120 },

  // Bridal
  { id: "b-recep", name: "Reception bridal makeup", category: "bridal", price: 18000, durationMin: 180 },
  { id: "b-day", name: "Bridal day-of (full)", category: "bridal", price: 35000, durationMin: 240, popular: true, description: "Includes saree drape, hair, jewellery setting" },
  { id: "b-prebridal", name: "Pre-bridal package (4 sessions)", category: "bridal", price: 12000, durationMin: 240, description: "Facials, body polish, mani-pedi, hair spa" },
];

export const POPULAR = SERVICES.filter((s) => s.popular);
