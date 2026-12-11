/**
 * Gift cards shown on the website.
 *
 * STATUS: PROPOSED. This is the list Bates intends to support. The owner and the vendor
 * must confirm it (docs/AUDIT.md Q3, docs/VENDOR_INTEGRATION.md Q6) before public launch.
 * Remove any brand that will not be supported. Never add rates here: rates come from the API.
 *
 * Brand names are shown as plain text on neutral Bates-designed tiles. Do not add brand logos
 * or copy card artwork unless Bates has permission to use them.
 */
export type RegionId = "us" | "uk" | "ca" | "eu" | "au";

export interface Region {
  id: RegionId;
  label: string;
  currency: string;
}

export interface GiftCard {
  brand: string;
  category: "Shopping" | "Apps & media" | "Gaming" | "Prepaid";
  regions: RegionId[];
  buy: boolean;
  sell: boolean;
}

export const regions: Region[] = [
  { id: "us", label: "United States", currency: "USD" },
  { id: "uk", label: "United Kingdom", currency: "GBP" },
  { id: "ca", label: "Canada", currency: "CAD" },
  { id: "eu", label: "Europe", currency: "EUR" },
  { id: "au", label: "Australia", currency: "AUD" },
];

export const giftCards: GiftCard[] = [
  {
    brand: "Amazon",
    category: "Shopping",
    regions: ["us", "uk", "ca", "eu", "au"],
    buy: true,
    sell: true,
  },
  {
    brand: "Apple",
    category: "Apps & media",
    regions: ["us", "uk", "ca", "eu", "au"],
    buy: true,
    sell: true,
  },
  {
    brand: "Google Play",
    category: "Apps & media",
    regions: ["us", "uk", "ca", "eu", "au"],
    buy: true,
    sell: true,
  },
  {
    brand: "Steam",
    category: "Gaming",
    regions: ["us", "uk", "ca", "eu", "au"],
    buy: true,
    sell: true,
  },
  { brand: "Razer Gold", category: "Gaming", regions: ["us"], buy: true, sell: true },
  { brand: "Xbox", category: "Gaming", regions: ["us", "uk", "ca", "eu"], buy: true, sell: true },
  {
    brand: "PlayStation",
    category: "Gaming",
    regions: ["us", "uk", "ca", "eu", "au"],
    buy: true,
    sell: true,
  },
  {
    brand: "Nintendo eShop",
    category: "Gaming",
    regions: ["us", "uk", "eu"],
    buy: true,
    sell: false,
  },
  { brand: "Walmart", category: "Shopping", regions: ["us"], buy: false, sell: true },
  { brand: "Target", category: "Shopping", regions: ["us"], buy: false, sell: true },
  { brand: "Sephora", category: "Shopping", regions: ["us", "ca"], buy: false, sell: true },
  { brand: "Nike", category: "Shopping", regions: ["us", "uk"], buy: false, sell: true },
  {
    brand: "eBay",
    category: "Shopping",
    regions: ["us", "uk", "ca", "au"],
    buy: false,
    sell: true,
  },
  { brand: "Vanilla Visa", category: "Prepaid", regions: ["us"], buy: false, sell: true },
  { brand: "American Express", category: "Prepaid", regions: ["us"], buy: false, sell: true },
  { brand: "Argos", category: "Shopping", regions: ["uk"], buy: false, sell: true },
  {
    brand: "Netflix",
    category: "Apps & media",
    regions: ["us", "uk", "ca", "eu", "au"],
    buy: true,
    sell: false,
  },
  {
    brand: "Spotify",
    category: "Apps & media",
    regions: ["us", "uk", "eu", "au"],
    buy: true,
    sell: false,
  },
];

export const cardsForRegion = (id: RegionId) => giftCards.filter((c) => c.regions.includes(id));
