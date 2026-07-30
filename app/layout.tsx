import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Providers } from "@/context/Providers";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: {
    default: "ElectroHub | Premium Electronics Store",
    template: "%s | ElectroHub",
  },
  description:
    "Discover premium electronics, smart devices, and accessories at ElectroHub with a polished shopping experience.",
  keywords: [
    "electronics store",
    "premium gadgets",
    "smart home",
    "headphones",
    "laptops",
    "smartphones",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "ElectroHub | Premium Electronics Store",
    description: "Explore a curated catalog of premium electronics and accessories.",
    url: "https://example.com",
    siteName: "ElectroHub",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ElectroHub | Premium Electronics Store",
    description: "Explore a curated catalog of premium electronics and accessories.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0f172a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full bg-slate-50 text-slate-950 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-50">
        <Providers>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
