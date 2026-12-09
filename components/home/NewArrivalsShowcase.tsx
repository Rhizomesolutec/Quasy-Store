"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";
import { ProductCard } from "@/components/ui/ProductCard";
import type { Product } from "@/lib/types";

export function NewArrivalsShowcase({ products }: { products: Product[] }) {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: number) => {
    scrollerRef.current?.scrollBy({ left: dir * 320, behavior: "smooth" });
  };

  return (
    <section className="w-full py-12 md:py-16 border-t border-white/[0.05] overflow-hidden section-defer">
      <div className="max-w-7xl mx-auto px-4 md:px-12 lg:px-24">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
          <SectionHeader
            eyebrow="Just Restored"
            title="New Arrivals"
            description="Freshly cast, freshly catalogued. The newest relics to enter the vault."
            align="left"
            className="mb-0"
          />
          <div className="flex items-center gap-3 self-start md:self-end">
            <button
              onClick={() => scrollBy(-1)}
              aria-label="Scroll left"
              className="w-10 h-10 border-2 border-white/60 text-white hover:border-[#FF0055] hover:text-[#FF0055] transition-colors flex items-center justify-center font-pixel text-xs font-bold retro-box-shadow"
            >
              ◄
            </button>
            <button
              onClick={() => scrollBy(1)}
              aria-label="Scroll right"
              className="w-10 h-10 border-2 border-white/60 text-white hover:border-[#FF0055] hover:text-[#FF0055] transition-colors flex items-center justify-center font-pixel text-xs font-bold retro-box-shadow"
            >
              ►
            </button>
          </div>
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="flex gap-3 md:gap-4 overflow-x-auto px-4 md:px-12 lg:px-24 pb-3 snap-x snap-mandatory scrollbar-thin"
        style={{ scrollbarWidth: "none" }}
      >
        {products.map((product, idx) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex-shrink-0 w-[45vw] min-[480px]:w-[200px] md:w-[230px] lg:w-[250px] snap-start"
          >
            <ProductCard product={product} />
          </motion.div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-12 lg:px-24 mt-6 flex justify-center">
        <Link
          href="/new-arrivals"
          className="font-pixel text-[10px] uppercase font-bold tracking-widest text-[#E50914] border-b border-[#E50914]/50 pb-1.5 hover:text-white transition-colors"
        >
          View All New Arrivals ►
        </Link>
      </div>
    </section>
  );
}
