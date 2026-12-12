import "server-only";

/**
 * Live gift-card rates come ONLY from the Bates backend (AGENTS.md: never hardcode rates).
 * Set RATES_API_URL to an endpoint returning:
 *   { "updatedAt": "2026-12-12T09:00:00Z",
 *     "rates": [{ "brand": "Amazon", "region": "us", "ngnPerUnit": "1350.00" }, ...] }
 * Until it is set, the rate table shows which countries are supported and "Live in app".
 */
export interface RateRow {
  brand: string;
  region: string;
  ngnPerUnit: string; // decimal string, never a float
}
export interface RatesPayload {
  updatedAt: string;
  rates: RateRow[];
}

export async function getRates(): Promise<RatesPayload | null> {
  const url = process.env.RATES_API_URL;
  if (!url) return null;
  try {
    const res = await fetch(url, { next: { revalidate: 300 }, signal: AbortSignal.timeout(4000) });
    if (!res.ok) return null;
    const data = (await res.json()) as RatesPayload;
    if (!Array.isArray(data.rates)) return null;
    return data;
  } catch {
    // Rates are optional on the marketing site; the table falls back to "Live in app".
    return null;
  }
}
