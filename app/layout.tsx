import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vikaliendry-portfolio.vercel.app"),
  title: "Vikaliendry Nathayana | Frontend Developer",
  description:
    "Portfolio of Vikaliendry Nathayana, a Frontend Developer building web and mobile applications with React.js, Next.js, and React Native.",
  openGraph: {
    title: "Vikaliendry Nathayana | Frontend Developer",
    description:
      "Frontend Developer building web and mobile applications with React.js, Next.js, and React Native.",
    type: "website",
    siteName: "Vikaliendry Nathayana",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
