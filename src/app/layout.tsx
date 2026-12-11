import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { LanguageProvider } from "@/i18n/LanguageProvider";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

const sora = localFont({
  src: "./fonts/sora.woff2",
  weight: "100 800",
  variable: "--font-sora",
  display: "swap",
});

const dmSans = localFont({
  src: "./fonts/dm-sans.woff2",
  weight: "100 900",
  variable: "--font-dm-sans",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "./fonts/jetbrains-mono.woff2",
  weight: "100 800",
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const instrumentSerif = localFont({
  src: [
    { path: "./fonts/instrument-serif-regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/instrument-serif-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-instrument-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://deducia.com"),
  title: {
    default: "Deducia — Native Windows AI & Autonomous App Infrastructure",
    template: "%s · Deducia",
  },
  description:
    "Deducia Inc. builds native Windows AI software (Deducia AI, DED Studio, Agent DED) on the Microsoft Store alongside sovereign autonomous white-label infrastructure.",
  openGraph: {
    type: "website",
    url: "https://deducia.com",
    siteName: "Deducia, Inc.",
    title: "Deducia — Native Windows AI & Autonomous App Infrastructure",
    description:
      "Build locally. Deploy globally. Explore Deducia AI, DED Studio, Agent DED, and Deducia Autonomous Builder.",
    images: [
      {
        url: "/brand/og-deducia-2026.png",
        width: 1200,
        height: 630,
        alt: "Deducia Inc. Flagship Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Deducia — Native Windows AI & Autonomous App Infrastructure",
    description: "Explore Deducia AI, DED Studio, Agent DED, and Deducia Autonomous Builder.",
    images: ["/brand/og-deducia-2026.png"],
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
      className={`${sora.variable} ${dmSans.variable} ${jetbrainsMono.variable} ${instrumentSerif.variable} dark`}
    >
      <body className="bg-[#000000] text-[#F5F5F7] antialiased selection:bg-blue-600/40 selection:text-white">
        <LanguageProvider>
          <div className="relative flex min-h-screen flex-col overflow-x-clip bg-[#000000]">
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <SiteFooter />
          </div>
        </LanguageProvider>
      </body>
    </html>
  );
}
