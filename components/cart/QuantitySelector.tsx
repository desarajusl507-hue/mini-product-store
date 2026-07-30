interface QuantitySelectorProps {
  value: number;
  onIncrease: () => void;
  onDecrease: () => void;
}

export function QuantitySelector({ value, onIncrease, onDecrease }: QuantitySelectorProps) {
  return (
    <div className="flex items-center rounded-full border border-slate-300 dark:border-slate-700">
      <button
        type="button"
        onClick={onDecrease}
        className="px-3 py-2 text-lg text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
        aria-label="Decrease quantity"
      >
        −
      </button>
      <span className="min-w-10 text-center text-sm font-semibold text-slate-950 dark:text-white">{value}</span>
      <button
        type="button"
        onClick={onIncrease}
        className="px-3 py-2 text-lg text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}
