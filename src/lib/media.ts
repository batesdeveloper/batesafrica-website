import "server-only";
import fs from "node:fs";
import path from "node:path";

/**
 * Finds owner-supplied images in /public by naming convention, at build/render time.
 * Drop a file in the right folder with the right name and the site uses it;
 * remove it and the site falls back to the Bates-designed tile. See public/cards/README.md.
 */
const EXTENSIONS = [".webp", ".png", ".jpg", ".jpeg", ".avif", ".svg"];
const publicDir = path.join(process.cwd(), "public");

export function findImage(baseWithoutExt: string): string | null {
  for (const ext of EXTENSIONS) {
    const rel = `${baseWithoutExt}${ext}`;
    if (fs.existsSync(path.join(publicDir, rel))) return `/${rel}`;
  }
  return null;
}

export const brandSlug = (brand: string) =>
  brand
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

/** Region-specific image first (cards/amazon-us.png), then a general one (cards/amazon.png). */
export function cardImage(brand: string, region: string): string | null {
  const slug = brandSlug(brand);
  return findImage(`cards/${slug}-${region}`) ?? findImage(`cards/${slug}`);
}

export const usdtLogo = () => findImage("brand/usdt");
export const heroCardImages = (): [string | null, string | null] => [
  findImage("hero/card-1"),
  findImage("hero/card-2"),
];
