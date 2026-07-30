import Image from "next/image";
import { ArrowRight, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="grid gap-10 rounded-4xl border border-slate-200 bg-linear-to-br from-cyan-50 via-white to-slate-100 px-6 py-12 shadow-sm dark:border-slate-800 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900 lg:grid-cols-[1.1fr_0.9fr] lg:px-10 lg:py-16">
      <div className="flex flex-col justify-center">
        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-cyan-200 bg-white/80 px-3 py-1 text-sm text-cyan-700 shadow-sm dark:border-cyan-950 dark:bg-slate-900/80">
          <Sparkles className="h-4 w-4" />
          New season launches now live
        </div>
        <h1 className="mt-6 text-4xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
          Elevate your everyday with beautifully engineered tech.
        </h1>
        <p className="mt-5 max-w-xl text-lg text-slate-600 dark:text-slate-300">
          Discover premium headphones, lighting, mobile gear, and smart home essentials designed to perform beautifully.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button href="/products" variant="primary">
            Explore products
          </Button>
          <Button href="/about" variant="secondary">
            Learn more
          </Button>
        </div>
        <div className="mt-8 flex flex-wrap gap-4 text-sm text-slate-600 dark:text-slate-300">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-cyan-600" /> 2-year warranty
          </div>
          <div className="flex items-center gap-2">
            <Truck className="h-4 w-4 text-cyan-600" /> Free delivery over $150
          </div>
        </div>
      </div>
      <div className="relative overflow-hidden rounded-4xl bg-slate-950 p-4 shadow-xl">
        <Image
          src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80"
          alt="Premium electronics and gadgets displayed on a modern desk"
          width={900}
          height={900}
          priority
          className="h-full min-h-80 w-full rounded-3xl object-cover"
        />
      </div>
    </section>
  );
}
