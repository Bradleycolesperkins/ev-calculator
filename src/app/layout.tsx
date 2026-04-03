import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "EV Charge Calculator",
  description: "Instant EV charging cost and time estimates. Designed for Tesla Model Y and other EVs.",
  keywords: ["EV", "electric vehicle", "charging", "calculator", "Tesla", "Model Y", "cost", "kWh"],
  authors: [{ name: "EV Charge Calculator" }],
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "EV Calc",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#0a0a0a",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-background text-text-primary font-sans min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
