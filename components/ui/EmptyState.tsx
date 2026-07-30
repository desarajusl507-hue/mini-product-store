import Link from "next/link";
import { Button } from "@/components/ui/Button";

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
}

export function EmptyState({
  title,
  description,
  actionLabel,
  actionHref = "/products",
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white px-8 py-16 text-center shadow-sm dark:border-slate-700 dark:bg-slate-900">
      <h3 className="text-2xl font-semibold text-slate-950 dark:text-white">{title}</h3>
      <p className="mt-3 max-w-md text-slate-600 dark:text-slate-300">{description}</p>
      {actionLabel ? (
        <div className="mt-6">
          <Button href={actionHref} variant="primary">
            {actionLabel}
          </Button>
        </div>
      ) : null}
    </div>
  );
}
