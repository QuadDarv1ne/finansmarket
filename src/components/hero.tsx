'use client';

import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { quickCategories } from '@/lib/data';
import {
  Search,
  PiggyBank,
  Banknote,
  Home,
  CreditCard,
  Shield,
  TrendingUp,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  PiggyBank,
  Banknote,
  Home,
  CreditCard,
  Shield,
  TrendingUp,
};

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-violet-900 via-blue-800 to-indigo-900">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }} />
      </div>
      {/* Decorative blobs */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-orange-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-violet-500/20 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-400/10 rounded-full blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-18 lg:py-24">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 backdrop-blur-sm rounded-full text-sm text-orange-300 mb-6 border border-white/10">
            <Sparkles className="h-4 w-4" />
            Лучшие предложения обновлены сегодня
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">
            Найдите лучший
            <span className="bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent"> финансовый продукт</span>
          </h1>
          <p className="text-blue-100/80 text-base sm:text-lg mb-8 max-w-2xl mx-auto">
            Сравните предложения от ведущих банков России. Вклады, кредиты, ипотека, карты — всё в одном месте.
          </p>

          {/* Search box */}
          <div className="relative max-w-2xl mx-auto mb-8">
            <div className="flex gap-2 p-2 bg-white rounded-2xl shadow-2xl shadow-violet-900/30">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                  placeholder="Вклад, кредит, ипотека, карта..."
                  className="pl-10 h-12 text-base border-0 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-violet-400"
                />
              </div>
              <Button size="lg" className="h-12 px-6 bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-700 hover:to-blue-700 text-base shadow-lg shadow-violet-500/30">
                Найти
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </div>

          {/* Quick category buttons */}
          <div className="flex flex-wrap justify-center gap-3">
            {quickCategories.map((cat) => {
              const IconComponent = iconMap[cat.icon];
              return (
                <a
                  key={cat.label}
                  href={cat.href}
                  className="flex items-center gap-2 px-4 py-2.5 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white rounded-xl text-sm font-medium transition-all border border-white/5 hover:border-white/20"
                >
                  {IconComponent && <IconComponent className="h-4 w-4" />}
                  {cat.label}
                </a>
              );
            })}
          </div>
        </div>

        {/* Stats */}
        <div className="mt-12 sm:mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-w-3xl mx-auto">
          {[
            { value: '50+', label: 'Банков-партнёров', color: 'text-orange-300' },
            { value: '1 200+', label: 'Финансовых продуктов', color: 'text-blue-300' },
            { value: '2.5 млн', label: 'Пользователей', color: 'text-violet-300' },
            { value: '₽15 млрд', label: 'Одобрено кредитов', color: 'text-amber-300' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className={`text-xl sm:text-2xl font-bold ${stat.color}`}>{stat.value}</div>
              <div className="text-xs sm:text-sm text-blue-200/60 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
