import type { Metadata } from "next";
import { DM_Sans, Manrope, Playfair_Display } from "next/font/google";
import "./globals.css";
import { JsonLd } from "@/components/JsonLd";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { PortfolioAssistant } from "@/components/PortfolioAssistant";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: "500",
  style: ["italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://giftmukhwana.co.ke"),
  title: "Gift Mukhwana | Software Developer & Systems Builder",
  description:
    "Gift Mukhwana is a mobile, location-independent Software Developer specializing in high-impact custom business systems, full-stack web applications, and frictionless payment integrations. Available for remote collaboration worldwide.",
  authors: [{ name: "Gift Mukhwana", url: "https://giftmukhwana.co.ke/" }],
  creator: "Gift Mukhwana",
  alternates: {
    canonical: "https://giftmukhwana.co.ke/",
  },
  icons: {
    icon: [{ url: "/logo.png", type: "image/png" }],
    apple: "/logo.png",
    shortcut: "/logo.png",
  },
  openGraph: {
    title: "Gift Mukhwana | Software Developer & Systems Builder",
    description:
      "Gift Mukhwana is a location-independent Software Developer building resilient custom business systems, full-stack web applications, and payment integrations.",
    url: "https://giftmukhwana.co.ke/",
    siteName: "Gift Mukhwana — Software Studio",
    images: [{ url: "/logo.png", width: 800, height: 800, alt: "Gift Mukhwana" }],
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "3COypc3x4WLEn88ql2QV6rHARy-EQv0HkqAeJ2x7LKg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${manrope.variable} ${playfair.variable} h-full antialiased`}
    >
      <head>
        <JsonLd />
      </head>
      <body className="min-h-full">
        <SmoothScrollProvider>
          {children}
          <PortfolioAssistant />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
