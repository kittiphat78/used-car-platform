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
    default: "AutoHub — รถยนต์มือสองคุณภาพดี ราคาเป็นธรรม",
    template: "%s — AutoHub",
  },
  description:
    "แหล่งรวมรถยนต์มือสองคุณภาพดี ราคาเป็นธรรม พร้อมเครื่องคำนวณค่างวดไฟแนนซ์และบริการจัดไฟแนนซ์ทุกรูปแบบ",
  keywords: ["รถมือสอง", "รถยนต์มือสอง", "ซื้อรถ", "จัดไฟแนนซ์", "ค่างวดรถ", "AutoHub"],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "th_TH",
    siteName: "AutoHub",
    title: "AutoHub — รถยนต์มือสองคุณภาพดี ราคาเป็นธรรม",
    description:
      "แหล่งรวมรถยนต์มือสองคุณภาพดี ราคาเป็นธรรม พร้อมเครื่องคำนวณค่างวดไฟแนนซ์",
  },
};

// Organization JSON-LD
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoDealer",
  name: "AutoHub",
  description: "แหล่งรวมรถยนต์มือสองคุณภาพดี ราคาเป็นธรรม",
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
