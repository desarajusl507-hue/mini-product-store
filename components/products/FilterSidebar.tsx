import { categories, featuredBrands } from "@/constants";

interface FilterSidebarProps {
  category: string;
  brand: string;
  maxPrice: number;
  minRating: number;
  onCategoryChange: (value: string) => void;
  onBrandChange: (value: string) => void;
  onPriceChange: (value: number) => void;
  onRatingChange: (value: number) => void;
}

export function FilterSidebar({
  category,
  brand,
  maxPrice,
  minRating,
  onCategoryChange,
  onBrandChange,
  onPriceChange,
  onRatingChange,
}: FilterSidebarProps) {
  return (
    <aside className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div>
        <h3 className="text-lg font-semibold text-slate-950 dark:text-white">Filters</h3>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Refine the catalog to match your needs.</p>
      </div>

      <div>
        <label className="text-sm font-semibold text-slate-700 dark:text-slate-200">Category</label>
        <select
          aria-label="Filter by category"
          className="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none dark:border-slate-700 dark:bg-slate-950"
          value={category}
          onChange={(event) => onCategoryChange(event.target.value)}
        >
          <option value="All">All categories</option>
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="text-sm font-semibold text-slate-700 dark:text-slate-200">Brand</label>
        <select
          aria-label="Filter by brand"
          className="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none dark:border-slate-700 dark:bg-slate-950"
          value={brand}
          onChange={(event) => onBrandChange(event.target.value)}
        >
          <option value="All">All brands</option>
          {featuredBrands.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="text-sm font-semibold text-slate-700 dark:text-slate-200">Max price</label>
        <input
          aria-label="Filter by maximum price"
          type="range"
          min="200"
          max="3000"
          step="50"
          value={maxPrice}
          onChange={(event) => onPriceChange(Number(event.target.value))}
          className="mt-3 w-full accent-cyan-600"
        />
        <p className="mt-2 text-sm text-slate-500">Up to ${maxPrice}</p>
      </div>

      <div>
        <label className="text-sm font-semibold text-slate-700 dark:text-slate-200">Minimum rating</label>
        <select
          aria-label="Filter by minimum rating"
          className="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none dark:border-slate-700 dark:bg-slate-950"
          value={minRating}
          onChange={(event) => onRatingChange(Number(event.target.value))}
        >
          <option value={0}>Any rating</option>
          <option value={4}>4 stars and up</option>
          <option value={4.5}>4.5 stars and up</option>
        </select>
      </div>
    </aside>
  );
}
