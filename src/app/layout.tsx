import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { SkipLink } from "@/components/layout/skip-link";
import { MAIN_CONTENT_ID, SITE_CONFIG } from "@/config/site";
import { siteContent } from "@/content/site";
import { cn } from "@/lib/utils";
import "@/styles/tailwind.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: siteContent.title,
    template: siteContent.titleTemplate,
  },
  description: siteContent.description,
  keywords: siteContent.keywords,
  applicationName: SITE_CONFIG.name,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    title: siteContent.title,
    description: siteContent.description,
    images: [{ url: SITE_CONFIG.ogImage, width: 1200, height: 630, alt: siteContent.ogImageAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteContent.title,
    description: siteContent.description,
    images: [{ url: SITE_CONFIG.ogImage, alt: siteContent.ogImageAlt }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#020617" },
  ],
};

export interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={cn(inter.variable, "scheme-light-dark motion-safe:scroll-smooth")}
    >
      <body className="min-h-dvh bg-background font-sans text-foreground antialiased">
        <SkipLink label={siteContent.skipLinkLabel} />
        <SiteHeader />
        <main id={MAIN_CONTENT_ID} tabIndex={-1} className="focus:outline-none">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
