"use client";

import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import { FilterSidebar } from "@/components/products/FilterSidebar";
import { SearchBar } from "@/components/products/SearchBar";
import { Button } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";
import type { Product } from "@/types";

const ProductGrid = dynamic(() => import("@/components/products/ProductGrid").then((mod) => mod.ProductGrid), {
  loading: () => <Skeleton count={3} />,
});

interface ProductsPageClientProps {
  products: Product[];
}

export function ProductsPageClient({ products }: ProductsPageClientProps) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [brand, setBrand] = useState("All");
  const [maxPrice, setMaxPrice] = useState(3000);
  const [minRating, setMinRating] = useState(0);
  const [sort, setSort] = useState("featured");
  const [page, setPage] = useState(1);
  const pageSize = 6;

  const filteredProducts = useMemo(() => {
    const normalizedSearch = search.toLowerCase();

    const result = products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(normalizedSearch) ||
        product.description.toLowerCase().includes(normalizedSearch) ||
        product.brand.toLowerCase().includes(normalizedSearch);
      const matchesCategory = category === "All" || product.category === category;
      const matchesBrand = brand === "All" || product.brand === brand;
      const matchesPrice = product.discountPrice <= maxPrice;
      const matchesRating = product.rating >= minRating;

      return matchesSearch && matchesCategory && matchesBrand && matchesPrice && matchesRating;
    });

    return result.sort((left, right) => {
      if (sort === "price-low") {
        return left.discountPrice - right.discountPrice;
      }
      if (sort === "price-high") {
        return right.discountPrice - left.discountPrice;
      }
      if (sort === "rating") {
        return right.rating - left.rating;
      }
      if (sort === "newest") {
        return Number(right.newArrival) - Number(left.newArrival);
      }
      return Number(right.featured) - Number(left.featured);
    });
  }, [brand, category, maxPrice, minRating, products, search, sort]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / pageSize));
  const paginatedProducts = filteredProducts.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
      <FilterSidebar
        category={category}
        brand={brand}
        maxPrice={maxPrice}
        minRating={minRating}
        onCategoryChange={setCategory}
        onBrandChange={setBrand}
        onPriceChange={setMaxPrice}
        onRatingChange={setMinRating}
      />
      <div className="space-y-6">
        <div className="flex flex-col gap-4 rounded-4xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">Curated electronics</h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Browse {filteredProducts.length} products tailored to your preferences.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <SearchBar value={search} onChange={setSearch} />
            <label className="flex items-center gap-3 rounded-full border border-slate-300 bg-white px-4 py-3 text-sm text-slate-600 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
              <span className="font-medium">Sort</span>
              <select
                aria-label="Sort products"
                className="bg-transparent outline-none"
                value={sort}
                onChange={(event) => setSort(event.target.value)}
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: low to high</option>
                <option value="price-high">Price: high to low</option>
                <option value="rating">Highest rated</option>
                <option value="newest">Newest arrivals</option>
              </select>
            </label>
          </div>
        </div>
        <ProductGrid products={paginatedProducts} />
        {filteredProducts.length > pageSize ? (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-4xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Showing {(page - 1) * pageSize + 1}-{Math.min(page * pageSize, filteredProducts.length)} of {filteredProducts.length} products
            </p>
            <div className="flex gap-3">
              <Button onClick={() => setPage((current) => Math.max(1, current - 1))} variant="secondary" disabled={page === 1}>
                Previous
              </Button>
              <Button onClick={() => setPage((current) => Math.min(totalPages, current + 1))} variant="secondary" disabled={page === totalPages}>
                Next
              </Button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
