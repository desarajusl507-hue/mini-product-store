import type { Metadata } from "next";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "About",
  description: "Learn more about ElectroHub and the principles behind the shopping experience.",
  alternates: { canonical: "/about" },
};

const aboutJsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About ElectroHub",
  url: "https://example.com/about",
};

export default function AboutPage() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <JsonLd data={aboutJsonLd} />
      <section className="rounded-4xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="max-w-3xl space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-600">About ElectroHub</p>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
            A modern electronics store designed for clarity and confidence.
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-300">
            ElectroHub blends thoughtful UI, accessibility, and reliable product browsing into a polished experience for shoppers who care about both design and performance.
          </p>
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-2">
        <div className="rounded-4xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <SectionTitle
            eyebrow="Our philosophy"
            title="Made for modern consumers"
            description="We focus on useful features, responsible interactions, and product discovery that feels effortless."
          />
          <div className="mt-6 flex flex-wrap gap-3">
            {[
              "Accessibility first",
              "Fast navigation",
              "Premium design",
              "Reliable support",
            ].map((item) => (
              <span key={item} className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                {item}
              </span>
            ))}
          </div>
        </div>
        <div className="rounded-4xl border border-slate-200 bg-slate-50 p-8 shadow-sm dark:border-slate-800 dark:bg-slate-950">
          <SectionTitle eyebrow="What we stand for" title="Crafted for confidence" description="Every interaction is tuned to feel trustworthy, intuitive, and beautifully simple." />
          <p className="mt-6 text-slate-600 dark:text-slate-300">
            From the first landing screen to the final checkout step, ElectroHub is built to reduce friction and help shoppers feel informed at every turn.
          </p>
        </div>
      </section>
    </div>
  );
}
