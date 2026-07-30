import type { Metadata } from "next";
import { ContactPageClient } from "@/components/contact/ContactPageClient";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the ElectroHub team and send a message using our accessible contact form.",
  alternates: { canonical: "/contact" },
};

const contactJsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact ElectroHub",
  url: "https://example.com/contact",
};

export default function ContactPage() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <JsonLd data={contactJsonLd} />
      <div className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-600">Contact</p>
        <h1 className="text-4xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
          Let’s talk about your next setup
        </h1>
        <p className="max-w-2xl text-lg text-slate-600 dark:text-slate-300">
          Need help choosing a device or have a question about shipping? Our team is here to help.
        </p>
      </div>
      <ContactPageClient />
    </div>
  );
}
