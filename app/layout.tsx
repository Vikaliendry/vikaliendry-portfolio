import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

// Menerapkan tema tersimpan sebelum halaman tampil, supaya tidak berkedip
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}`;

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
    images: [
      {
        url: "/portfolio-thumbnail.png",
        width: 1200,
        height: 627,
        alt: "Vikaliendry Nathayana, Frontend Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vikaliendry Nathayana | Frontend Developer",
    description:
      "Frontend Developer building web and mobile applications with React.js, Next.js, and React Native.",
    images: ["/portfolio-thumbnail.png"],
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
    <html lang="en" className={jakarta.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body suppressHydrationWarning>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
