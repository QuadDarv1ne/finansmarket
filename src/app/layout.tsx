import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ФинансМаркет — Финансовый маркетплейс России",
  description:
    "Сравните вклады, кредиты, ипотеку, кредитные карты и страхование от ведущих банков России. Лучшие предложения, курсы валют, финансовые калькуляторы и новости.",
  keywords: [
    "финансы",
    "вклады",
    "кредиты",
    "ипотека",
    "кредитные карты",
    "страхование",
    "курсы валют",
    "банки России",
    "финансовый маркетплейс",
  ],
  authors: [{ name: "ФинансМаркет" }],
  openGraph: {
    title: "ФинансМаркет — Финансовый маркетплейс России",
    description:
      "Сравните лучшие финансовые предложения от банков России",
    type: "website",
    siteName: "ФинансМаркет",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
