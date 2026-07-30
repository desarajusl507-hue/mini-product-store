import { Star } from "lucide-react";

interface RatingProps {
  value: number;
  reviews?: number;
}

export function Rating({ value, reviews }: RatingProps) {
  return (
    <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
      <div className="flex items-center gap-1 text-amber-500">
        {Array.from({ length: 5 }).map((_, index) => (
          <Star
            key={index}
            className={`h-4 w-4 ${index < Math.round(value) ? "fill-current" : "opacity-50"}`}
          />
        ))}
      </div>
      <span>{value.toFixed(1)}</span>
      {reviews ? <span className="text-slate-500">({reviews})</span> : null}
    </div>
  );
}
