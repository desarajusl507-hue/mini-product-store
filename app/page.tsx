import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Newsletter } from "@/components/ui/Newsletter";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { TestimonialCard } from "@/components/ui/TestimonialCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { categories, testimonials } from "@/constants";
import productsData from "@/data/products.json";
import { ProductCard } from "@/components/products/ProductCard";
import type { Product } from "@/types";
import { ArrowRight, Headphones, ShieldCheck, Sparkles } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Home",
  description: "Discover premium electronics and accessories at ElectroHub.",
  alternates: { canonical: "/" },
};

const featuredProducts = (productsData as Product[]).filter((product) => product.featured).slice(0, 6);

const homeJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "ElectroHub",
  url: "https://example.com",
  description: "Premium electronics and accessories curated for modern living.",
};

export default function Home() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <JsonLd data={homeJsonLd} />
      <Hero />

      <section className="space-y-8">
        <SectionTitle
          eyebrow="Featured picks"
          title="Popular devices chosen for everyday excellence"
          description="From immersive audio to home office essentials, these bestsellers combine design and performance."
        />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="grid gap-8 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:grid-cols-[0.7fr_1fr]">
        <div>
          <SectionTitle eyebrow="Categories" title="Shop by need" description="Find the right gear for work, play, and everyday life." />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {categories.map((category) => (
            <Link key={category} href="/products" className="rounded-2xl border border-slate-200 bg-slate-50 p-5 transition hover:border-cyan-500 hover:bg-cyan-50 dark:border-slate-800 dark:bg-slate-950 dark:hover:border-cyan-500">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-cyan-100 p-2 text-cyan-700 dark:bg-cyan-950 dark:text-cyan-300">
                  <Headphones className="h-4 w-4" />
                </div>
                <span className="font-semibold text-slate-950 dark:text-white">{category}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-3">
        {[
          { icon: ShieldCheck, title: "Expertly curated", description: "Only dependable devices with premium finishes." },
          { icon: Sparkles, title: "Fast delivery", description: "Transparent shipping and easy returns built in." },
          { icon: ArrowRight, title: "Friendly support", description: "Real humans help with every purchase and setup." },
        ].map((item, index) => (
          <div key={index} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-100 text-cyan-700 dark:bg-cyan-950 dark:text-cyan-300">
              <item.icon className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-xl font-semibold text-slate-950 dark:text-white">{item.title}</h3>
            <p className="mt-3 text-slate-600 dark:text-slate-300">{item.description}</p>
          </div>
        ))}
      </section>

      <section className="space-y-8">
        <SectionTitle
          eyebrow="Loved by customers"
          title="Stories from our community"
          description="What shoppers say after experiencing the ElectroHub difference."
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.name} {...testimonial} />
          ))}
        </div>
      </section>

      <Newsletter />
    </div>
  );
}
