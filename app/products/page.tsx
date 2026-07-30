import type { Metadata } from "next";
import { ProductsPageClient } from "@/components/products/ProductsPageClient";
import { JsonLd } from "@/components/seo/JsonLd";
import productsData from "@/data/products.json";
import type { Product } from "@/types";

export const metadata: Metadata = {
  title: "Products",
  description: "Browse premium electronics with search, filtering, sorting, and a responsive product grid.",
  alternates: { canonical: "/products" },
};

const productsJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: (productsData as Product[]).slice(0, 5).map((product, index) => ({
    "@type": "ListItem",
    position: index + 1,
    url: `https://example.com/products/${product.slug}`,
    name: product.name,
  })),
};

export default function ProductsPage() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <JsonLd data={productsJsonLd} />
      <div className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-600">Products</p>
        <h1 className="text-4xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
          Discover our full electronics collection
        </h1>
        <p className="max-w-2xl text-lg text-slate-600 dark:text-slate-300">
          Search the catalog, narrow by brand and category, and compare the latest premium devices.
        </p>
      </div>
      <ProductsPageClient products={productsData as Product[]} />
    </div>
  );
}
