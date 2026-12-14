import type { Metadata, Viewport } from "next";
import {
  Geist,
  Syne,
  Instrument_Serif,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jbmono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "gitwrapped — your code has a story",
  description:
    "A cinematic, scroll-driven Wrapped experience for any public GitHub profile. Seven acts. Zero auth. Zero tracking. Open source.",
  keywords: [
    "gitwrapped",
    "github wrapped",
    "year in review",
    "developer stats",
    "open source",
    "next.js",
  ],
  authors: [{ name: "laganinii" }],
  openGraph: {
    title: "gitwrapped — your code has a story",
    description:
      "Spotify Wrapped for GitHub. Type a username, watch it become cinema.",
    siteName: "gitwrapped",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "gitwrapped — your code has a story",
    description:
      "Spotify Wrapped for GitHub. Type a username, watch it become cinema.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0c",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${syne.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} font-sans antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster theme="dark" position="bottom-center" />
      </body>
    </html>
  );
}
