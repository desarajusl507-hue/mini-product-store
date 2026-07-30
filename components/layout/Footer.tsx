import Link from "next/link";
import { ArrowRight, Globe, MessageCircle, Send } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white/70 py-12 dark:border-slate-800 dark:bg-slate-950/70">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.4fr_0.6fr_0.6fr] lg:px-8">
        <div>
          <h2 className="text-xl font-semibold text-slate-950 dark:text-white">ElectroHub</h2>
          <p className="mt-4 max-w-md text-slate-600 dark:text-slate-300">
            Discover premium electronics curated for modern living, thoughtful design, and dependable performance.
          </p>
          <div className="mt-6 flex gap-3">
            {[Globe, MessageCircle, Send].map((Icon, index) => (
              <a
                key={index}
                href="#"
                aria-label="Social link"
                className="rounded-full border border-slate-300 p-2 text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Explore</h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
            <li><Link href="/products" className="hover:text-cyan-600">Products</Link></li>
            <li><Link href="/about" className="hover:text-cyan-600">About</Link></li>
            <li><Link href="/contact" className="hover:text-cyan-600">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Support</h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
            <li><Link href="/cart" className="hover:text-cyan-600">View Cart</Link></li>
            <li><Link href="/login" className="hover:text-cyan-600">Account</Link></li>
            <li><a href="#" className="flex items-center gap-2 hover:text-cyan-600">Shipping & Returns <ArrowRight className="h-4 w-4" /></a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
