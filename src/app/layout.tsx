import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ClientBody from "@/components/ClientBody";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "VertexFleet – UK Fleet Management & Logistics",
  description:
    "VertexFleet is a leading UK logistics company providing fleet management, supply chain optimisation, and real-time tracking solutions for businesses of all sizes.",
  keywords: [
    "fleet management",
    "UK logistics",
    "supply chain",
    "real-time tracking",
    "transportation",
  ],
  openGraph: {
    title: "VertexFleet – UK Fleet Management & Logistics",
    description:
      "Leading UK logistics company providing fleet management and supply chain solutions.",
    type: "website",
    locale: "en_GB",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body className="min-h-screen flex flex-col">
        <ClientBody>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </ClientBody>
      </body>
    </html>
  );
}
