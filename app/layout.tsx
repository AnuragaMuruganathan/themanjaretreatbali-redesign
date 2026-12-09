import type { Metadata, Viewport } from "next";
import { Jost } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

// Jost: the geometric sans of the "RETREAT LOVINA" lettering in the logo, used site-wide.
const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
  title: {
    default: "The Manja Retreat Lovina Bali | Wellness Retreat & Private Pool Villas",
    template: "%s | The Manja Retreat Lovina Bali",
  },
  description:
    "A wellness retreat between two hills in North Bali. Deluxe suites and private pool villas, a semi-infinity pool, hilltop restaurant and tours around Lovina.",
  openGraph: {
    title: "The Manja Retreat Lovina Bali",
    description: "Pampering with serenity and tranquility in North Bali.",
    images: ["/img/hero-bar-1280.webp"],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#fcf7ea",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${jost.variable} antialiased`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-green focus:px-5 focus:py-3 focus:text-cream">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
