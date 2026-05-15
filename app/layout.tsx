import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Footer } from "@/components/shared/Footer";
import { Header } from "@/components/shared/Header";
import { copy } from "@/content/copy";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const ogImage = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "2markdown.io PDF to Markdown converter",
};

export const metadata: Metadata = {
  applicationName: copy.global.siteName,
  metadataBase: new URL("https://2markdown.io"),
  title: {
    default: copy.pdfToMarkdown.meta.title,
    template: `%s | ${copy.global.siteName}`,
  },
  description: copy.pdfToMarkdown.meta.description,
  openGraph: {
    siteName: copy.global.siteName,
    type: "website",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    images: [ogImage],
  },
  icons: {
    icon: [
      {
        url: "/favicon.ico",
        sizes: "any",
      },
      {
        url: "/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png",
      },
      {
        url: "/favicon-16x16.png",
        sizes: "16x16",
        type: "image/png",
      },
    ],
    apple: [
      {
        url: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-slate-50 text-slate-950 antialiased`}
      >
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
