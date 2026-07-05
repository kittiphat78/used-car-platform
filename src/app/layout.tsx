import type { Metadata, Viewport } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AuthListener from "@/components/AuthListener";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const viewport: Viewport = {
  themeColor: "#0f1b2d",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: {
    default: "Cars Center HUB — รถยนต์มือสองคุณภาพดี ราคาเป็นธรรม",
    template: "%s — Cars Center HUB",
  },
  description: "แพลตฟอร์มซื้อขายรถยนต์มือสองคุณภาพดี พร้อมบริการจัดไฟแนนซ์และรับประกันหลังการขาย",
  keywords: ["รถมือสอง", "รถยนต์มือสอง", "ซื้อรถ", "จัดไฟแนนซ์", "ค่างวดรถ", "Cars Center HUB"],
  authors: [{ name: "AutoHub Team" }],
  openGraph: {
    type: "website",
    locale: "th_TH",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://autohub.co.th",
    siteName: "Cars Center HUB",
    title: "Cars Center HUB — รถยนต์มือสองคุณภาพดี ราคาเป็นธรรม",
    description: "แพลตฟอร์มซื้อขายรถยนต์มือสองคุณภาพดี พร้อมบริการจัดไฟแนนซ์และรับประกันหลังการขาย",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Cars Center HUB",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cars Center HUB — รถยนต์มือสองคุณภาพดี ราคาเป็นธรรม",
    description: "แพลตฟอร์มซื้อขายรถยนต์มือสองคุณภาพดี พร้อมบริการจัดไฟแนนซ์และรับประกันหลังการขาย",
    images: ["/og-image.jpg"],
  },
  manifest: "/site.webmanifest",
  applicationName: "Cars Center HUB",
};

// Organization JSON-LD
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoDealer",
  name: "Cars Center HUB",
  description: "แพลตฟอร์มซื้อขายรถยนต์มือสองคุณภาพดี พร้อมบริการจัดไฟแนนซ์และรับประกันหลังการขาย",
  address: {
    "@type": "PostalAddress",
    addressLocality: "กรุงเทพมหานคร",
    addressCountry: "TH",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" className={`${inter.variable} ${outfit.variable} h-full antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans">
        <AuthListener />
        <Navbar />
        <main className="flex-1" id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
