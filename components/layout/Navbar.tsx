"use client";

import Link from "next/link";
import { Menu, Moon, ShoppingBag, Sun, UserRound } from "lucide-react";
import { usePathname } from "next/navigation";
import { navLinks } from "@/constants";
import { useAuth } from "@/hooks/useAuth";
import { useCart } from "@/hooks/useCart";
import { useTheme } from "@/hooks/useTheme";

export function Navbar() {
  const pathname = usePathname();
  const { user, isAuthenticated, logout } = useAuth();
  const { itemCount } = useCart();
  const { mode, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3 text-lg font-semibold text-slate-950 dark:text-white">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-600 text-white">
            <ShoppingBag className="h-5 w-5" />
          </div>
          <div>
            <div>ElectroHub</div>
            <div className="text-xs font-medium uppercase tracking-[0.3em] text-slate-500">
              Electronics store
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary navigation">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition ${isActive ? "text-cyan-600" : "text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"}`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Toggle theme"
            onClick={toggleTheme}
            className="rounded-full border border-slate-300 p-2 text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {mode === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <Link
            href="/cart"
            className="relative rounded-full border border-slate-300 p-2 text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            aria-label={`View cart with ${itemCount} items`}
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-cyan-600 text-[10px] font-semibold text-white">
              {itemCount}
            </span>
          </Link>
          <Link
            href="/login"
            className="rounded-full border border-slate-300 p-2 text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            aria-label="Account"
          >
            <UserRound className="h-4 w-4" />
          </Link>
          {isAuthenticated ? (
            <button
              type="button"
              onClick={logout}
              className="hidden rounded-full border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 sm:block dark:border-slate-700 dark:text-slate-200"
            >
              Logout
            </button>
          ) : null}
          <button
            type="button"
            aria-label="Open menu"
            className="rounded-full border border-slate-300 p-2 text-slate-700 md:hidden dark:border-slate-700 dark:text-slate-200"
          >
            <Menu className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
