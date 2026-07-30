"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Rating } from "@/components/ui/Rating";
import type { Product } from "@/types";
import { formatPrice, getDiscountPercent } from "@/utils/format";
import { useCart } from "@/hooks/useCart";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <article className="group flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900">
      <div className="relative overflow-hidden rounded-[1.2rem]">
        <Image
          src={product.image}
          alt={product.name}
          width={480}
          height={320}
          className="h-48 w-full object-cover transition duration-300 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          {product.featured ? <Badge label="Featured" tone="accent" /> : null}
          {product.newArrival ? <Badge label="New" tone="success" /> : null}
        </div>
      </div>
      <div className="mt-4 flex flex-1 flex-col">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">{product.brand}</p>
          <p className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800">
            {product.category}
          </p>
        </div>
        <Link href={`/products/${product.slug}`} className="mt-2">
          <h3 className="text-xl font-semibold text-slate-950 transition hover:text-cyan-600 dark:text-white">
            {product.name}
          </h3>
        </Link>
        <p className="mt-3 line-clamp-2 text-sm text-slate-600 dark:text-slate-300">{product.description}</p>
        <div className="mt-4">
          <Rating value={product.rating} reviews={product.reviews} />
        </div>
        <div className="mt-4 flex items-center justify-between">
          <div>
            <p className="text-lg font-semibold text-slate-950 dark:text-white">{formatPrice(product.discountPrice)}</p>
            <p className="text-sm text-slate-500 line-through">{formatPrice(product.price)}</p>
          </div>
          <span className="text-sm font-semibold text-emerald-600">-{getDiscountPercent(product.price, product.discountPrice)}%</span>
        </div>
        <div className="mt-5 flex gap-2">
          <Button href={`/products/${product.slug}`} variant="secondary" className="flex-1">
            View details
          </Button>
          <button
            type="button"
            aria-label={`Add ${product.name} to cart`}
            onClick={() => addToCart(product)}
            className="rounded-full border border-slate-300 p-3 text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200"
          >
            <ShoppingCart className="h-4 w-4" />
          </button>
        </div>
      </div>
    </article>
  );
}
