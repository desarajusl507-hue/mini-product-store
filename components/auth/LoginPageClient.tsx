"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useAuth } from "@/hooks/useAuth";

export function LoginPageClient() {
  const { user, isAuthenticated, login, guestLogin, logout } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  if (isAuthenticated && user) {
    return (
      <div className="rounded-4xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">You are signed in</h2>
        <p className="mt-3 text-slate-600 dark:text-slate-300">
          Welcome back, {user.name}. Your account is stored locally and ready for a fast checkout experience.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button href="/cart" variant="primary">Go to cart</Button>
          <Button onClick={logout} variant="secondary">Logout</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr]">
      <form
        className="rounded-4xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900"
        onSubmit={(event) => {
          event.preventDefault();
          login(name, email);
        }}
      >
        <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">Mock login</h2>
        <p className="mt-3 text-slate-600 dark:text-slate-300">Use any name and email to simulate a sign-in.</p>
        <div className="mt-6 space-y-4">
          <Input label="Full name" value={name} onChange={(event) => setName(event.target.value)} required />
          <Input label="Email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
        </div>
        <div className="mt-6">
          <Button type="submit" variant="primary">Sign in</Button>
        </div>
      </form>
      <div className="rounded-4xl border border-slate-200 bg-slate-50 p-8 shadow-sm dark:border-slate-800 dark:bg-slate-950">
        <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">Guest login</h2>
        <p className="mt-3 text-slate-600 dark:text-slate-300">Continue as a guest to browse and check out without an account.</p>
        <div className="mt-6">
          <Button onClick={guestLogin} variant="secondary">Continue as guest</Button>
        </div>
      </div>
    </div>
  );
}
