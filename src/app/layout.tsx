import type { Metadata } from "next";
import { Inter, Oswald } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const oswald = Oswald({
  variable: "--font-heading",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tools & Die Manufacturing Company | High-Precision Engineering",
  description: "Leading manufacturer of high-precision dies, moulds, press tools, jigs, and fixtures. Trusted by automotive, electrical, and aerospace industries.",
  icons: {
    icon: "/sr_Transparent.png",
  },
  verification: {
    google: "YOUR_GOOGLE_SEARCH_CONSOLE_VERIFICATION_CODE_HERE",
  },
};

import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${oswald.variable} antialiased bg-slate-50 text-slate-900`}
      >
        <Header />
        <div className="pt-20"> {/* Offset for fixed header */}
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
