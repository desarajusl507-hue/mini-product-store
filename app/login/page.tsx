import type { Metadata } from "next";
import { LoginPageClient } from "@/components/auth/LoginPageClient";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Login",
  description: "Sign in or continue as a guest to access your cart and account features.",
  alternates: { canonical: "/login" },
};

const loginJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "ElectroHub Login",
  url: "https://example.com/login",
};

export default function LoginPage() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <JsonLd data={loginJsonLd} />
      <div className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-600">Account</p>
        <h1 className="text-4xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
          Welcome back to ElectroHub
        </h1>
        <p className="max-w-2xl text-lg text-slate-600 dark:text-slate-300">
          Create a mock account, continue as a guest, and keep your cart safely available in local storage.
        </p>
      </div>
      <LoginPageClient />
    </div>
  );
}
