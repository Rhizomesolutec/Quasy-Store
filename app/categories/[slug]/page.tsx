import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { PageHero } from "@/components/ui/PageHero";
import { ShopExplorer } from "@/components/shop/ShopExplorer";
import {
  filterByCategory,
  getCatalogCategories,
  getCatalogProducts,
  isShowcaseCategory,
  resolveCatalogCategoryFromSlug,
} from "@/lib/catalog";

export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  const { categories } = await getCatalogCategories();
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = await resolveCatalogCategoryFromSlug(slug);
  if (!category) return { title: "Category Not Found" };
  return {
    title: category.name,
    description: category.description || `Shop ${category.name} at Qusay Store.`,
  };
}

function getCategoryBgImage(category: string): string {
  switch (category) {
    case "Necklaces":
      return "/images/backgrounds/spider-vol-2.webp";
    case "Glow Dark Necklace":
      return "/images/backgrounds/glow-vol-11.webp";
    case "Resin necklace":
      return "/images/showcase/Hand Made/handmade-resin-necklace.webp";
    case "Hoodie":
      return "/images/showcase/Hand Picked/hoodi.webp";
    case "Bracelets":
      return "/images/backgrounds/bracelet-1.webp";
    case "Denim Sling Bag":
      return "/images/showcase/Hand Made/bag.webp";
    case "Pant Hook Chain":
      return "/images/showcase/Hand Made/handmade-pant-chain.webp";
    default:
      return "/images/spider-1.webp";
  }
}

export default async function CategoryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = await resolveCatalogCategoryFromSlug(slug);
  if (!category) notFound();
  if (isShowcaseCategory(category.name)) {
    const value = category.name.toLowerCase();
    redirect(
      value.includes("pick")
        ? "/hand-picked"
        : value.includes("qusay")
          ? "/qusay-made"
          : value.includes("toy")
            ? "/toys"
            : value.includes("crystal")
              ? "/crystals"
              : "/handmade"
    );
  }

  const [{ products: all }, { categories }] = await Promise.all([
    getCatalogProducts(),
    getCatalogCategories(),
  ]);
  const products = filterByCategory(all, category.name);
  const categoryNames = categories.map((c) => c.name);

  return (
    <main className="relative w-full flex flex-col items-center">
      <div className="bg-noise" />
      <PageHero
        eyebrow="Category"
        title={category.name}
        description={
          category.description ||
          `Every ${category.name.toLowerCase()} piece currently available in the vault.`
        }
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Categories", href: "/categories" },
          { label: category.name },
        ]}
        bgImage={encodeURI(getCategoryBgImage(category.name))}
      />
      <ShopExplorer products={products} categories={categoryNames} />
    </main>
  );
}
