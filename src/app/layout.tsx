import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { BRAND } from "@/lib/constants";
import { Header, Footer } from "@/components/layout";

// ---------------------------------------------------------------------------
// Google Fonts - loaded locally via next/font (no external hotlinking)
// Heading Font: Plus Jakarta Sans - SemiBold (600), Bold (700), ExtraBold (800)
// Body Font: Inter - Regular (400), Medium (500)
// ---------------------------------------------------------------------------

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

// ---------------------------------------------------------------------------
// Root Layout Metadata Shell
// Individual pages will override title and description.
// ---------------------------------------------------------------------------

export const metadata: Metadata = {
  metadataBase: new URL(BRAND.DOMAIN),
  title: {
    default: `${BRAND.NAME_SHORT} - ${BRAND.TAGLINE}`,
    template: `%s | ${BRAND.NAME_SHORT} - ${BRAND.TAGLINE}`,
  },
  description: BRAND.CENTRAL_NARRATIVE,
  keywords: [
    "technology training",
    "corporate training",
    "data analytics",
    "artificial intelligence",
    "digital capacity development",
    "Symbraz Global",
    "Kaduna",
    "Nigeria",
  ],
  authors: [{ name: BRAND.NAME }],
  creator: BRAND.NAME,
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: BRAND.DOMAIN,
    siteName: BRAND.NAME_SHORT,
    title: `${BRAND.NAME_SHORT} - ${BRAND.TAGLINE}`,
    description: BRAND.CENTRAL_NARRATIVE,
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Symbraz Global",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND.NAME_SHORT} - ${BRAND.TAGLINE}`,
    description: BRAND.CENTRAL_NARRATIVE,
    images: ["/images/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/images/favicon.png",
    shortcut: "/images/favicon.png",
    apple: "/images/apple-touch-icon.png",
  },
};

// ---------------------------------------------------------------------------
// Root Layout
// ---------------------------------------------------------------------------

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakartaSans.variable}`}>
      <body className="flex min-h-screen flex-col bg-white text-[#0F172A] antialiased">
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
