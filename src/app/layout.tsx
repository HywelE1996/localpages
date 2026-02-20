import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { LocationProvider } from "@/lib/location-context";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LocalPages - Your Local Community Hub",
  description:
    "Find trusted local businesses, news, events, weather and traffic for your area. Browse 13 categories of local services.",
  keywords:
    "local businesses, Newport, Cardiff, Wales, business directory, local news, local events, weather",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        <LocationProvider>
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </LocationProvider>
      </body>
    </html>
  );
}
