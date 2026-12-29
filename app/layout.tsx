import type React from "react";
import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import CustomThemeProvider from "@/components/theme-provider";
import { cn } from "@/lib/utils";
import type { Viewport } from "next";
import { ToastProvider } from "@/components/ui/toast";
import { ThemeColor } from "@/components/ui/theme-color";

// Pinch zoom stays available: no maximumScale or userScalable here.
export const viewport: Viewport = {
  themeColor: "#ffffff", // Light is the default theme; <ThemeColor /> updates it.
  width: "device-width",
  initialScale: 1,
};

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
});

const galanoGrotesque = localFont({
  src: [
    {
      path: "../public/fonts/GalanoGrotesqueRegular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/GalanoGrotesqueMedium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/GalanoGrotesqueBold.otf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-galano",
  display: "swap",
});

const title = "Sundial: Institutional Grade Bitcoin Infrastructure";
const description =
  "Sundial is the first Layer-2 to natively unlock and put trillions of dollars of Bitcoin to work through smart contracts and yield generation.";

const shareImage = {
  url: "/social/sundial-share.png",
  width: 1200,
  height: 630,
  alt: title,
};

export const metadata: Metadata = {
  title,
  description,
  // "./" resolves against metadataBase to each page's own address.
  alternates: { canonical: "./" },
  openGraph: {
    title,
    description,
    url: `https://${process.env.NEXT_PUBLIC_SITE_URL}/`,
    siteName: "Sundial",
    images: [shareImage],
    locale: "en_US",
    type: "website",
  },
  metadataBase: new URL(`https://${process.env.NEXT_PUBLIC_SITE_URL}`),
  twitter: {
    card: "summary_large_image",
    site: "@sundial",
    title,
    creator: "@sundialprotocol",
    description,
    images: [shareImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn(roboto.variable, galanoGrotesque.variable)}>
        <CustomThemeProvider>
          <ThemeColor />
          <ToastProvider>
            <Navbar />
            <main className="pt-24">{children}</main>
            <Footer />
          </ToastProvider>
        </CustomThemeProvider>
      </body>
    </html>
  );
}
