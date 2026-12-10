"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { ProductImage } from "@/components/ui/ProductImage";
import { productLineName } from "@/lib/showcase";
import type { Product } from "@/lib/types";

function isChainProduct(product: Product): boolean {
  const category = (product.category || "").toLowerCase();
  const name = (product.name || "").toLowerCase();
  if (category.includes("keychain") || category.includes("key chain")) return false;
  if (name.includes("keychain") || name.includes("key chain")) return false;
  return (
    category.includes("chain") ||
    category.includes("necklace") ||
    category.includes("pendant") ||
    name.includes("chain") ||
    name.includes("necklace")
  );
}

function isBraceletProduct(product: Product): boolean {
  const category = (product.category || "").toLowerCase();
  const name = (product.name || "").toLowerCase();
  return (
    category.includes("bracelet") ||
    category.includes("cuff") ||
    name.includes("bracelet") ||
    name.includes("cuff")
  );
}

export default function DetailsPricing({ products = [] }: { products?: Product[] }) {
  const { addItem } = useCart();
  const [addedToast, setAddedToast] = useState<string | null>(null);

  // Featured Shows: newest 12 admin-added products only; newly added items push oldest out automatically.
  const featuredShows = useMemo(() => {
    return products.slice(0, 12).map((p, idx) => ({
      id: p.id,
      channelNo: String(idx + 1).padStart(2, "0"),
      name: p.name,
      price: p.price,
      image: p.images[0] || "/images/spider-1.webp",
      slug: p.slug,
    }));
  }, [products]);

  // Spotlight: newest Chain/Necklace item + newest Bracelet/Cuff item from admin.
  const { chainSpotlight, braceletSpotlight } = useMemo(() => {
    const chainMatch = products.find(isChainProduct) || null;
    const braceletMatch =
      products.find(
        (p) => isBraceletProduct(p) && (!chainMatch || p.id !== chainMatch.id)
      ) || null;

    const chain = chainMatch
      ? {
          id: chainMatch.id,
          slug: chainMatch.slug,
          name: chainMatch.name,
          price: chainMatch.price,
          image: chainMatch.images[0] || "/images/backgrounds/spider-vol-1.webp",
          description:
            chainMatch.description ||
            chainMatch.tagline ||
            "Hand-finished chain piece from the latest Qusay Store drop.",
          variant: chainMatch.variantLabel || chainMatch.category || "Chain Edition",
          badge: chainMatch.category || "Chain Drop",
          line: productLineName(chainMatch) || "Handmade",
        }
      : null;

    const bracelet = braceletMatch
      ? {
          id: braceletMatch.id,
          slug: braceletMatch.slug,
          name: braceletMatch.name,
          price: braceletMatch.price,
          image: braceletMatch.images[0] || "/images/backgrounds/bracelet-1.webp",
          description:
            braceletMatch.description ||
            braceletMatch.tagline ||
            "Hand-finished bracelet crafted for everyday gothic statement wear.",
          variant:
            braceletMatch.variantLabel || braceletMatch.category || "Bracelet Edition",
          badge: braceletMatch.category || "Bracelet Drop",
          line: productLineName(braceletMatch) || "Hand Picked",
        }
      : null;

    return { chainSpotlight: chain, braceletSpotlight: bracelet };
  }, [products]);

  const handleAddToCart = (product: {
    id: string;
    slug: string;
    name: string;
    line?: string;
    category?: string;
    price: number;
    image: string;
    variant?: string;
  }) => {
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      line: product.line,
      category: product.category,
      price: product.price,
      image: product.image,
      variant: product.variant || "Signature Edition",
    });
    setAddedToast(`Added ${product.name} to vault!`);
    setTimeout(() => setAddedToast(null), 3000);
  };

  return (
    <section className="w-full md:min-h-screen py-10 md:py-24 px-4 md:px-12 lg:px-24 flex flex-col items-center border-t border-white/[0.05] section-defer">
      <div className="max-w-6xl w-full flex flex-col gap-10 md:gap-24">
        
        {/* -------------------------------------------------------------
            1. FEATURED SHOWS RETRO CARDS (8-BIT PIXEL RETRO FONT STYLING)
        ------------------------------------------------------------- */}
        <div className="w-full flex flex-col gap-4">
          
          {/* Header Bar */}
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-3">
              <h3 className="text-sm sm:text-base font-black text-[#00F0FF] tracking-widest uppercase font-pixel">
                FEATURED SHOWS
              </h3>
              <span className="text-[#FFE600] font-black text-lg select-none">〰〰</span>
            </div>

            {/* Top-Right Retro Boxed VIEW ALL Button */}
            <Link
              href="/shop"
              className="px-2.5 py-1 bg-black border-2 border-white/60 hover:border-[#FF0055] text-[9px] sm:text-[10px] font-pixel font-bold text-white uppercase tracking-wider flex items-center gap-1.5 transition-colors shadow-sm"
            >
              <span>VIEW ALL</span>
              <span className="text-[#FF0055] text-[8px]">▶</span>
            </Link>
          </div>

          {/* 6 Grid Cards on Mobile, 12 on Desktop (All 8-bit Pixel Font) */}
          <div className="grid grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-4">
            {featuredShows.map((ch, idx) => (
              <Link
                key={`${ch.id}-${idx}`}
                href={`/shop/${ch.slug}`}
                className={`group cursor-pointer bg-[#0a0a0c] border-2 border-[#333] hover:border-[#00FF66] overflow-hidden retro-box-shadow flex flex-col justify-between transition-all duration-300 ${
                  idx >= 6 ? "hidden lg:flex" : ""
                }`}
              >
                {/* Card Image */}
                <div className="relative aspect-square w-full bg-black overflow-hidden">
                  <ProductImage
                    src={ch.image}
                    alt={ch.name}
                    fill
                    sizes="(min-width: 1024px) 16vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* Footer Info */}
                <div className="p-1.5 sm:p-2 bg-[#121216] border-t border-[#222] flex flex-col gap-0.5 sm:gap-1">
                  <span className="text-[8px] sm:text-[10px] font-bold text-white truncate font-pixel">
                    {ch.name}
                  </span>
                  <div className="flex items-center justify-between text-[7px] sm:text-[9px]">
                    <span className="text-[#FFE600] font-bold font-pixel">₹{ch.price}</span>
                    <span className="text-[#00FF66] font-pixel">CH {ch.channelNo}</span>
                  </div>
                </div>

              </Link>
            ))}
          </div>

        </div>


        {/* -------------------------------------------------------------
            3. SIGNATURE VAULT DROPS SHOWCASE
        ------------------------------------------------------------- */}
        <div className="w-full flex flex-col gap-10 md:gap-24 border-t-2 border-[#222] pt-10 md:pt-16">
          
          {/* Section Header */}
          <div className="text-center">
            <span className="font-mono text-[10px] md:text-xs text-[#E50914] font-bold uppercase tracking-[0.3em] block mb-2 md:mb-3">
              ● LATEST FROM THE VAULT
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl md:text-5xl lg:text-6xl text-[#F5F2EF] mb-3 md:mb-6">
              Signature Vault Drops
            </h2>
            <div className="w-16 md:w-24 h-[2px] bg-gradient-to-r from-[#E50914] via-[#FF2A45] to-[#E50914] mx-auto mb-4 md:mb-8 shadow-[0_0_8px_rgba(229,9,20,0.4)]" />
            <p className="font-mono text-xs md:text-base text-[#F5F2EF]/70 max-w-2xl mx-auto leading-relaxed">
              Freshly released chains and bracelets from Qusay Store — updated automatically whenever new drops arrive.
            </p>
          </div>

          {/* First Product Showcase: Newest Chain Product */}
          {chainSpotlight && (
          <div className="flex flex-row gap-3 sm:gap-5 md:gap-8 lg:gap-20 items-center">
            <Link
              href={`/shop/${chainSpotlight.slug}`}
              className="relative w-1/2 aspect-square md:aspect-[4/3] lg:aspect-[4/5] bg-black rounded-sm overflow-hidden border-2 border-[#222] hover:border-[#ED5903] transition-colors retro-box-shadow"
            >
              <ProductImage
                src={chainSpotlight.image}
                alt={chainSpotlight.name}
                fill
                sizes="50vw"
                className="object-cover"
              />
            </Link>
            <div className="w-1/2 flex flex-col justify-center">
              <span className="font-pixel text-[8px] sm:text-[10px] uppercase font-bold tracking-wider text-[#E50914] mb-1 md:mb-2">
                CHAIN DROP
              </span>
              <Link href={`/shop/${chainSpotlight.slug}`}>
                <h3 className="font-heading text-base sm:text-xl md:text-3xl lg:text-4xl text-[#F5F2EF] hover:text-[#FFD400] transition-colors mb-1 md:mb-4">
                  {chainSpotlight.name}
                </h3>
              </Link>
              <p className="font-mono text-[10px] sm:text-xs md:text-sm text-[#F5F2EF]/70 leading-relaxed mb-2 md:mb-8 line-clamp-2 md:line-clamp-4">
                {chainSpotlight.description}
              </p>
              <div className="flex flex-col items-start gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-2 border-b border-[#222] pb-2 mb-2 md:pb-6 md:mb-8">
                <span className="font-pixel text-[11px] sm:text-lg md:text-2xl font-bold text-[#FFE600]">
                  ₹{chainSpotlight.price.toFixed(2)}
                </span>
                <span className="font-pixel text-[8px] sm:text-[10px] text-[#E50914] font-bold uppercase tracking-widest">
                  ● {chainSpotlight.badge}
                </span>
              </div>

              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() =>
                    handleAddToCart({
                      id: chainSpotlight.id,
                      slug: chainSpotlight.slug,
                      name: chainSpotlight.name,
                      line: chainSpotlight.line,
                      category: chainSpotlight.badge,
                      price: chainSpotlight.price,
                      image: chainSpotlight.image,
                      variant: chainSpotlight.variant,
                    })
                  }
                  className="bg-black hover:bg-[#00FF66] text-[#00FF66] hover:text-black font-pixel font-bold text-[8px] sm:text-[10px] px-3 py-2 md:px-5 md:py-3 uppercase tracking-wider border-2 border-white/60 hover:border-[#00FF66] retro-box-shadow transition-colors active:scale-95 flex items-center gap-2"
                >
                  <span>ACQUIRE RELIC ►</span>
                </button>
              </div>
            </div>
          </div>
          )}

          {/* Second Product Showcase: Newest Bracelet Product */}
          {braceletSpotlight && (
          <div className="flex flex-row-reverse gap-3 sm:gap-5 md:gap-8 lg:gap-20 items-center">
            <Link
              href={`/shop/${braceletSpotlight.slug}`}
              className="relative w-1/2 aspect-square md:aspect-[4/3] lg:aspect-[4/5] bg-black rounded-sm overflow-hidden border-2 border-[#222] hover:border-[#ED5903] transition-colors retro-box-shadow"
            >
              <ProductImage
                src={braceletSpotlight.image}
                alt={braceletSpotlight.name}
                fill
                sizes="50vw"
                className="object-cover"
              />
            </Link>
            <div className="w-1/2 flex flex-col justify-center">
              <span className="font-pixel text-[8px] sm:text-[10px] uppercase font-bold tracking-wider text-[#E50914] mb-1 md:mb-2">
                BRACELET DROP
              </span>
              <Link href={`/shop/${braceletSpotlight.slug}`}>
                <h3 className="font-heading text-base sm:text-xl md:text-3xl lg:text-4xl text-[#F5F2EF] hover:text-[#FFD400] transition-colors mb-1 md:mb-4">
                  {braceletSpotlight.name}
                </h3>
              </Link>
              <p className="font-mono text-[10px] sm:text-xs md:text-sm text-[#F5F2EF]/70 leading-relaxed mb-2 md:mb-8 line-clamp-2 md:line-clamp-4">
                {braceletSpotlight.description}
              </p>
              <div className="flex flex-col items-start gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-2 border-b border-[#222] pb-2 mb-2 md:pb-6 md:mb-8">
                <span className="font-pixel text-[11px] sm:text-lg md:text-2xl font-bold text-[#FFE600]">
                  ₹{braceletSpotlight.price.toFixed(2)}
                </span>
                <span className="font-pixel text-[8px] sm:text-[10px] text-[#E50914] font-bold uppercase tracking-widest">
                  ● {braceletSpotlight.badge}
                </span>
              </div>

              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() =>
                    handleAddToCart({
                      id: braceletSpotlight.id,
                      slug: braceletSpotlight.slug,
                      name: braceletSpotlight.name,
                      line: braceletSpotlight.line,
                      category: braceletSpotlight.badge,
                      price: braceletSpotlight.price,
                      image: braceletSpotlight.image,
                      variant: braceletSpotlight.variant,
                    })
                  }
                  className="bg-black hover:bg-[#00FF66] text-[#00FF66] hover:text-black font-pixel font-bold text-[8px] sm:text-[10px] px-3 py-2 md:px-5 md:py-3 uppercase tracking-wider border-2 border-white/60 hover:border-[#00FF66] retro-box-shadow transition-colors active:scale-95 flex items-center gap-2"
                >
                  <span>ACQUIRE RELIC ►</span>
                </button>
              </div>
            </div>
          </div>
          )}

        </div>

      </div>

      {/* Toast Notification */}
      {addedToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#00FF66] text-black font-mono font-black text-xs px-4 py-3 border-2 border-black retro-box-shadow animate-bounce">
          {addedToast}
        </div>
      )}

    </section>
  );
}
