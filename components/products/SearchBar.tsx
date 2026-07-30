import { Search } from "lucide-react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function SearchBar({ value, onChange, placeholder = "Search products" }: SearchBarProps) {
  return (
    <label className="flex items-center gap-3 rounded-full border border-slate-300 bg-white px-4 py-3 text-sm text-slate-600 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
      <Search className="h-4 w-4 text-cyan-600" />
      <input
        aria-label="Search products"
        className="w-full bg-transparent outline-none"
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}
