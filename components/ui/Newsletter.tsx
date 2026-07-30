import { Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function Newsletter() {
  return (
    <section className="rounded-4xl border border-slate-200 bg-slate-950 px-6 py-12 text-white shadow-sm dark:border-slate-800 sm:px-10 lg:px-14">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm">
            <Mail className="h-4 w-4" />
            Stay in the loop
          </div>
          <h3 className="mt-4 text-3xl font-semibold">Join the Electro Insider list</h3>
          <p className="mt-3 text-slate-300">
            Receive launches, exclusive offers, and curated product drops straight to your inbox.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            aria-label="Email address"
            type="email"
            placeholder="you@example.com"
            className="min-w-65 rounded-full border border-white/10 bg-white/10 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-400 focus:border-cyan-400"
          />
          <Button variant="secondary" className="bg-white text-slate-950 hover:bg-slate-100">
            Subscribe
          </Button>
        </div>
      </div>
    </section>
  );
}
