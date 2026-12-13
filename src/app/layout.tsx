import type { Metadata, Viewport } from "next";
import { Manrope, Syne } from "next/font/google";
import { Providers } from "@/components/providers";
import { site } from "@/lib/data";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const title = "Zhir Taha — Mobile App Developer";
const description =
  "Zhir Taha is a mobile app developer building fast, polished apps for iOS and Android with Flutter, Dart and SwiftUI.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s · Zhir Taha" },
  description,
  applicationName: "Zhir Taha",
  authors: [{ name: "Zhir Taha", url: site.url }],
  creator: "Zhir Taha",
  keywords: [
    "Zhir Taha",
    "Mobile App Developer",
    "Flutter Developer",
    "Dart",
    "SwiftUI",
    "iOS",
    "Android",
    "Portfolio",
    "Iraq",
    "Kurdistan",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: "Zhir Taha",
    title,
    description,
    locale: "en_US",
    firstName: "Zhir",
    lastName: "Taha",
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f0eee9" },
    { media: "(prefers-color-scheme: dark)", color: "#0f1720" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${syne.variable} ${manrope.variable} overflow-x-clip antialiased`}
    >
      {/* suppressHydrationWarning: browser extensions (e.g. ColorZilla) add attributes to <body> before React loads */}
      <body suppressHydrationWarning className="min-h-full overflow-x-clip bg-bg font-sans text-ink">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
