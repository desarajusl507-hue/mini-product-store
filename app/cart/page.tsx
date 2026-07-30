import type { Metadata } from "next";
import { CartPageClient } from "@/components/cart/CartPageClient";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Cart",
  description: "Review your selected electronics and complete the checkout flow.",
  alternates: { canonical: "/cart" },
};

const cartJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "ElectroHub Cart",
  url: "https://example.com/cart",
};

export default function CartPage() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <JsonLd data={cartJsonLd} />
      <div className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-600">Cart</p>
        <h1 className="text-4xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
          Your selected products
        </h1>
        <p className="max-w-2xl text-lg text-slate-600 dark:text-slate-300">
          Manage quantity, remove products, and review your order before checking out.
        </p>
      </div>
      <CartPageClient />
    </div>
  );
}
