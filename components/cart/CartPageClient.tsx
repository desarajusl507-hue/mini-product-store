"use client";

import { useMemo, useState } from "react";
import { CartItem } from "@/components/cart/CartItem";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Toast } from "@/components/ui/Toast";
import { useAuth } from "@/hooks/useAuth";
import { useCart } from "@/hooks/useCart";
import { formatPrice } from "@/utils/format";

export function CartPageClient() {
  const { items, updateQuantity, removeFromCart, subtotal, clearCart } = useCart();
  const { isAuthenticated } = useAuth();
  const [toast, setToast] = useState<string | null>(null);

  const shipping = subtotal > 150 ? 0 : 24;
  const total = subtotal + shipping;

  const summaryItems = useMemo(
    () => items.reduce((count, item) => count + item.quantity, 0),
    [items],
  );

  if (!isAuthenticated) {
    return (
      <div className="rounded-4xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">Login required to view your cart</h2>
        <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-300">
          Please sign in or continue as a guest before accessing your saved items and checkout summary.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button href="/login" variant="primary">Go to login</Button>
          <Button href="/products" variant="secondary">Browse products</Button>
        </div>
      </div>
    );
  }

  if (!items.length) {
    return <EmptyState title="Your cart is empty" description="Add a few favorite devices to build your dream setup." actionLabel="Browse products" actionHref="/products" />;
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
      <div className="space-y-4">
        {items.map((item) => (
          <CartItem
            key={item.id}
            item={item}
            onIncrease={() => {
              updateQuantity(item.id, item.quantity + 1);
              setToast(`${item.name} quantity increased`);
            }}
            onDecrease={() => {
              updateQuantity(item.id, item.quantity - 1);
              setToast(`${item.name} quantity decreased`);
            }}
            onRemove={() => {
              removeFromCart(item.id);
              setToast(`${item.name} removed from cart`);
            }}
          />
        ))}
      </div>

      <aside className="rounded-4xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">Order summary</h2>
        <div className="mt-6 space-y-4 text-sm text-slate-600 dark:text-slate-300">
          <div className="flex items-center justify-between">
            <span>{summaryItems} items</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span>Shipping</span>
            <span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
          </div>
          <div className="flex items-center justify-between border-t border-slate-200 pt-4 text-base font-semibold text-slate-950 dark:border-slate-800 dark:text-white">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
        </div>
        <div className="mt-8 flex flex-col gap-3">
          <Button variant="primary">Proceed to checkout</Button>
          <Button href="/products" variant="secondary">Continue shopping</Button>
          <button type="button" onClick={clearCart} className="text-sm font-medium text-slate-500 hover:text-rose-600">
            Clear cart
          </button>
        </div>
      </aside>
      {toast ? <Toast title={toast} onClose={() => setToast(null)} /> : null}
    </div>
  );
}
