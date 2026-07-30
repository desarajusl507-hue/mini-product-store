interface TestimonialCardProps {
  quote: string;
  name: string;
  role: string;
}

export function TestimonialCard({ quote, name, role }: TestimonialCardProps) {
  return (
    <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <p className="text-lg text-slate-700 dark:text-slate-300">“{quote}”</p>
      <div className="mt-6">
        <p className="font-semibold text-slate-950 dark:text-white">{name}</p>
        <p className="text-sm text-slate-500">{role}</p>
      </div>
    </article>
  );
}
