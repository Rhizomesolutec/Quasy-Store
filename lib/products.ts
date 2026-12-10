import { Product } from "./types";
import { SHARED_SPIDER_SET } from "./sharedImages";

const IMG = [...SHARED_SPIDER_SET];

export const CATEGORIES = [
  "Necklaces",
  "Glow Dark Necklace",
  "Resin necklace",
  "Bracelets",
  "Pant Hook Chain",
  "Denim Sling Bag",
  "Key Chain",
  "Jacket Pin",
  "Metal Hook Bookmark",
  "Pendant",
  "Jacket",
  "Ring",
  "Watch",
  "Cap",
  "T shirt",
  "Shirt",
  "Hoodie",
  "Pant",
  "Perfume",
  "Mhr merch",
  "Action figure",
  "Metal cars",
  "Games",
  "Crystals",
] as const;

export const COLLECTIONS = [
  {
    slug: "arachnid-requiem",
    name: "The Arachnid Requiem",
    description:
      "The founding collection. Gothic cathedral silhouettes cast in tarnished silver, built around the spider as a symbol of patience and quiet menace.",
    image: "/images/backgrounds/spider-vol-1.webp",
  },
  {
    slug: "midnight-coven",
    name: "Midnight Coven",
    description:
      "A darker register — obsidian tones, glow-in-the-dark inlays, and severe geometry for pieces meant to be worn after sundown.",
    image: "/images/backgrounds/glow-vol-2.webp",
  },
  {
    slug: "gilded-relics",
    name: "Gilded Relics",
    description:
      "Warmer, antiqued gold tones softening the brand's gothic edge. Restored-catalog pieces reissued in limited runs.",
    image: IMG[0],
  },
];

/** Storefront only serves real admin-added products from Supabase (no demo products). */
export const PRODUCTS: Product[] = [];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return PRODUCTS.filter(
    (p) => p.id !== product.id && (p.category === product.category || p.collection === product.collection)
  ).slice(0, limit);
}

export function getBestSellers(limit?: number): Product[] {
  const items = PRODUCTS.filter((p) => p.isBestSeller);
  return limit ? items.slice(0, limit) : items;
}

export function getNewArrivals(limit?: number): Product[] {
  const items = PRODUCTS.filter((p) => p.isNew);
  return limit ? items.slice(0, limit) : items;
}

export function getProductsByCategory(category: string): Product[] {
  return PRODUCTS.filter((p) => p.category.toLowerCase() === category.toLowerCase());
}

export function getProductsByCollection(collectionSlug: string): Product[] {
  return PRODUCTS.filter((p) => p.collection === collectionSlug);
}

export function getCollectionBySlug(slug: string) {
  return COLLECTIONS.find((c) => c.slug === slug);
}

export function categoryToSlug(category: string) {
  return category.toLowerCase().replace(/\s+/g, "-");
}

export function resolveCategoryFromSlug(slug: string) {
  const normalized = decodeURIComponent(slug).toLowerCase();
  return CATEGORIES.find(
    (c) => categoryToSlug(c) === normalized || c.toLowerCase() === normalized
  );
}
