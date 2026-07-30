"use client";

import { Button } from "@/components/ui/Button";

export default function Error({ reset }: { reset: () => void }) {
  return (
    <main className="flex flex-1 items-center justify-center px-4 py-24">
      <div className="max-w-xl rounded-4xl border border-slate-200 bg-white p-10 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-rose-600">Error</p>
        <h1 className="mt-4 text-4xl font-semibold text-slate-950 dark:text-white">Something went wrong</h1>
        <p className="mt-4 text-slate-600 dark:text-slate-300">
          We could not load this section. Please try again.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Button onClick={reset} variant="primary">
            Try again
          </Button>
          <Button href="/" variant="secondary">
            Return home
          </Button>
        </div>
      </div>
    </main>
  );
}
