import { CheckCircle2, X } from "lucide-react";

interface ToastProps {
  title: string;
  description?: string;
  onClose: () => void;
}

export function Toast({ title, description, onClose }: ToastProps) {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex max-w-sm items-start gap-3 rounded-2xl border border-emerald-200 bg-white p-4 shadow-xl dark:border-emerald-900 dark:bg-slate-900">
      <CheckCircle2 className="mt-1 h-5 w-5 text-emerald-600" />
      <div className="flex-1">
        <p className="font-semibold text-slate-950 dark:text-white">{title}</p>
        {description ? (
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{description}</p>
        ) : null}
      </div>
      <button
        type="button"
        aria-label="Dismiss notification"
        className="rounded-full p-1 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
        onClick={onClose}
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
