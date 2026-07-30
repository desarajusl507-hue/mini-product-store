import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductGallery } from "@/components/products/ProductGallery";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button } from "@/components/ui/Button";
import { Rating } from "@/components/ui/Rating";
import { Badge } from "@/components/ui/Badge";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ProductCard } from "@/components/products/ProductCard";
import { JsonLd } from "@/components/seo/JsonLd";
import productsData from "@/data/products.json";
import type { Product } from "@/types";
import { formatPrice } from "@/utils/format";
import { ShoppingCart, Warehouse, CheckCircle2 } from "lucide-react";
import { use } from "react";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

function getProduct(slug: string): Product | undefined {
  return (productsData as Product[]).find((product) => product.slug === slug);
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);

  if (!product) {
    return { title: "Product Not Found" };
  }

  return {
    title: product.name,
    description: product.description,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: product.name,
      description: product.description,
      images: [product.image],
    },
  };
}

export default function ProductDetailPage({ params }: ProductPageProps) {
  const resolvedParams = use(params);
  const product = getProduct(resolvedParams.slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = (productsData as Product[])
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 3);

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: product.gallery,
    description: product.description,
    brand: {
      "@type": "Brand",
      name: product.brand,
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      price: product.discountPrice,
      availability: product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    },
  };

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <JsonLd data={productJsonLd} />
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Products", href: "/products" }, { label: product.name }]} />
      <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <ProductGallery images={product.gallery} name={product.name} />
        <div className="space-y-6">
          <div className="flex flex-wrap gap-2">
            {product.featured ? <Badge label="Featured" tone="accent" /> : null}
            {product.newArrival ? <Badge label="New arrival" tone="success" /> : null}
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">{product.brand}</p>
            <h1 className="mt-2 text-4xl font-semibold tracking-tight text-slate-950 dark:text-white">{product.name}</h1>
          </div>
          <Rating value={product.rating} reviews={product.reviews} />
          <p className="text-lg text-slate-600 dark:text-slate-300">{product.description}</p>
          <div className="flex items-end gap-4">
            <div>
              <p className="text-3xl font-semibold text-slate-950 dark:text-white">{formatPrice(product.discountPrice)}</p>
              <p className="text-sm text-slate-500 line-through">{formatPrice(product.price)}</p>
            </div>
            <div className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
              In stock • {product.stock} available
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href="/cart" variant="primary" className="inline-flex gap-2"><ShoppingCart className="h-4 w-4" /> Add to cart</Button>
            <Button href="/products" variant="secondary">Continue shopping</Button>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" /> Free shipping over $150
            </div>
            <div className="mt-3 flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
              <Warehouse className="h-4 w-4 text-cyan-600" /> Ships within 24 hours
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-[1fr_0.85fr]">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <SectionTitle eyebrow="Features" title="What makes it shine" description="Designed to feel intuitive from setup to everyday use." />
          <ul className="mt-6 space-y-3 text-slate-600 dark:text-slate-300">
            {product.features.map((feature) => (
              <li key={feature} className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-cyan-600" /> {feature}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <SectionTitle eyebrow="Specifications" title="Technical details" description="Everything you need to know before buying." />
          <dl className="mt-6 space-y-4">
            {Object.entries(product.specifications).map(([key, value]) => (
              <div key={key} className="flex items-center justify-between gap-4 border-b border-slate-100 pb-3 text-sm dark:border-slate-800">
                <dt className="font-semibold text-slate-700 dark:text-slate-200">{key}</dt>
                <dd className="text-slate-600 dark:text-slate-300">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="space-y-8">
        <SectionTitle eyebrow="Related products" title="More great picks in this category" description="Explore complementary devices and accessories." />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {relatedProducts.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
