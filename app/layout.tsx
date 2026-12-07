import type { Metadata, Viewport } from "next";
import "./globals.css";
import { baseOpenGraph, siteDescription as description, siteTitle as title, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s | Coordination" },
  description,
  applicationName: "Coordination",
  authors: [{ name: "Coordination" }],
  creator: "Coordination",
  publisher: "Coordination",
  // No default canonical: pages set their own, and one inherited from here
  // would point the 404 page, /admin and error pages at the home page.
  openGraph: { ...baseOpenGraph, title, description },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [{ url: "/images/coordination-og.png", alt: "Coordination - rozwój firmy zaczyna się od dobrych decyzji" }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  icons: {
    icon: [{ url: "/assets/logo.svg", type: "image/svg+xml" }, { url: "/images/icon-32.png", sizes: "32x32", type: "image/png" }],
    apple: [{ url: "/images/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#012141", colorScheme: "light" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pl">
      <body>{children}</body>
    </html>
  );
}
