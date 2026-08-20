'use client';

import { Header } from '@/components/header';
import { Hero } from '@/components/hero';
import { ProductCategories } from '@/components/product-categories';
import { BankRatings } from '@/components/bank-ratings';
import { CurrencyRates } from '@/components/currency-rates';
import { NewsSection } from '@/components/news-section';
import { Calculators } from '@/components/calculators';
import { Footer } from '@/components/footer';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <ProductCategories />
        <BankRatings />
        <CurrencyRates />
        <NewsSection />
        <Calculators />
      </main>
      <Footer />
    </div>
  );
}
