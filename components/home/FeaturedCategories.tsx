"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";
import { ProductImage } from "@/components/ui/ProductImage";
import { categoryToSlug } from "@/lib/products";
import { isShowcaseCategory } from "@/lib/showcase";
import type { Product } from "@/lib/types";

const PREFERRED_ORDER = [
  "Necklaces",
  "Glow Dark Necklace",
  "Bracelets",
  "Denim Sling Bag",
];

const FALLBACK_IMAGES: Record<string, string> = {
  Necklaces: encodeURI("/images/Nacklace/Spider Collection/vol 2/vol 2.webp"),
  "Glow Dark Necklace": encodeURI("/images/Nacklace/Glow dark nacklace/vol 11/vol 11.webp"),
  Bracelets: encodeURI("/images/Nacklace/Bracelet/Bracelet 1.webp"),
  "Denim Sling Bag": encodeURI("/images/Nacklace/Denim Sling Bag/Bag 1/Denim sling bag 1.webp"),
};

const DEFAULT_FALLBACK_IMAGE = "/images/spider-1.webp";

export function FeaturedCategories({
  products,
  categories = [],
}: {
  products: Product[];
  categories?: string[];
}) {
  const liveNames = (
    categories.length > 0
      ? categories
      : Array.from(new Set(products.map((p) => p.category).filter(Boolean)))
  ).filter((name) => !isShowcaseCategory(name));

  const ordered = [
    ...PREFERRED_ORDER.filter((name) =>
      liveNames.some((n) => n.toLowerCase() === name.toLowerCase())
    ),
    ...liveNames.filter(
      (name) =>
        !PREFERRED_ORDER.some((p) => p.toLowerCase() === name.toLowerCase())
    ),
  ].slice(0, 4);

  return (
    <section className="w-full px-4 md:px-12 lg:px-24 py-12 md:py-32 section-defer">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Browse by Type"
          title="Featured Categories"
          description="Core silhouettes and signature lines — each carrying the same gothic scrollwork and hand-finished detail."
          ctaHref="/categories"
          ctaLabel="View All Categories"
          className="mb-6 md:mb-16"
        />

        <div className="grid grid-cols-2 gap-3 md:gap-6">
          {ordered.map((category, idx) => {
            const latestWithImage = products.find(
              (p) =>
                p.category.toLowerCase() === category.toLowerCase() &&
                p.images.length > 0 &&
                Boolean(p.images[0])
            );
            const fallbackImage =
              FALLBACK_IMAGES[category] || DEFAULT_FALLBACK_IMAGE;
            const image = latestWithImage?.images[0] || fallbackImage;

            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link
                  href={`/categories/${categoryToSlug(category)}`}
                  className="group relative block aspect-square sm:aspect-[5/4] overflow-hidden rounded-sm bg-black border-2 border-[#ED5903]/70 retro-box-shadow transition-all duration-500 hover:border-[#FFD400]"
                >
                  <ProductImage
                    src={image}
                    fallbackSrc={fallbackImage}
                    alt={category}
                    fill
                    sizes="50vw"
                    className="object-cover opacity-85 transition-all duration-700 group-hover:opacity-100 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-vintage-bg via-vintage-bg/30 to-transparent" />
                  <div className="absolute inset-0 flex flex-col items-start justify-end p-3 sm:p-4 md:p-8">
                    <h3 className="font-heading hollow-cream-text text-sm sm:text-2xl md:text-4xl tracking-wide sm:tracking-wider whitespace-nowrap sm:whitespace-normal transition-all duration-300 group-hover:translate-x-1">
                      {category}
                    </h3>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
