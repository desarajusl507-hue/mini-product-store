import Image from "next/image";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { QuantitySelector } from "@/components/cart/QuantitySelector";
import type { CartItem as CartItemType } from "@/types";
import { formatPrice } from "@/utils/format";

interface CartItemProps {
  item: CartItemType;
  onIncrease: () => void;
  onDecrease: () => void;
  onRemove: () => void;
}

export function CartItem({ item, onIncrease, onDecrease, onRemove }: CartItemProps) {
  return (
    <div className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center gap-4">
        <Image src={item.image} alt={item.name} width={120} height={120} className="h-20 w-20 rounded-2xl object-cover" />
        <div>
          <Link href={`/products/${item.slug}`} className="text-lg font-semibold text-slate-950 hover:text-cyan-600 dark:text-white">
            {item.name}
          </Link>
          <p className="mt-1 text-sm text-slate-500">{item.brand}</p>
          <p className="mt-2 text-sm font-semibold text-slate-950 dark:text-white">{formatPrice(item.discountPrice)}</p>
        </div>
      </div>
      <div className="flex flex-col gap-3 sm:items-end">
        <QuantitySelector value={item.quantity} onIncrease={onIncrease} onDecrease={onDecrease} />
        <button
          type="button"
          onClick={onRemove}
          className="inline-flex items-center gap-2 text-sm font-medium text-rose-600"
        >
          <Trash2 className="h-4 w-4" /> Remove
        </button>
      </div>
    </div>
  );
}
