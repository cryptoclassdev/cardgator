import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CardGator - Compare Crypto Cards",
  description:
    "Compare crypto debit and credit cards from Crypto.com, Coinbase, Binance, and more. Find the best rewards, lowest fees, and perfect card for your country.",
  keywords: [
    "crypto card",
    "crypto debit card",
    "bitcoin rewards",
    "crypto.com card",
    "coinbase card",
    "crypto rewards",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#F0F0F0]`}
      >
        <Header />
        {children}
      </body>
    </html>
  );
}
