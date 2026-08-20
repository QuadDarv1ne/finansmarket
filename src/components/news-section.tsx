'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { newsItems } from '@/lib/data';
import { Clock, ArrowRight, Newspaper, Flame } from 'lucide-react';

const categoryColors: Record<string, string> = {
  Экономика: 'bg-amber-50 text-amber-700 border-amber-200',
  Банки: 'bg-violet-50 text-violet-700 border-violet-200',
  Валюта: 'bg-blue-50 text-blue-700 border-blue-200',
  Недвижимость: 'bg-orange-50 text-orange-700 border-orange-200',
};

const categoryIcons: Record<string, string> = {
  Экономика: '📈',
  Банки: '🏦',
  Валюта: '💱',
  Недвижимость: '🏠',
};

export function NewsSection() {
  return (
    <section id="news" className="py-10 sm:py-14 bg-gradient-to-b from-gray-50 to-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Flame className="h-6 w-6 text-orange-500" />
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                Финансовые новости
              </h2>
            </div>
            <p className="text-gray-500 mt-1">
              Последние новости экономики и финансов
            </p>
          </div>
          <Button variant="outline" className="hidden sm:flex border-violet-200 text-violet-700 hover:bg-violet-50">
            Все новости
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {/* Featured news - first 2 items */}
          {newsItems.slice(0, 2).map((news) => (
            <Card
              key={news.id}
              className="hover:shadow-lg transition-all border-gray-200 cursor-pointer hover:border-violet-200 sm:col-span-2 lg:col-span-1 xl:col-span-2 group"
            >
              <CardContent className="p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Badge
                    variant="outline"
                    className={`text-xs ${categoryColors[news.category] || 'bg-gray-50 text-gray-700 border-gray-200'}`}
                  >
                    <span className="mr-1">{categoryIcons[news.category]}</span>
                    {news.category}
                  </Badge>
                  <span className="text-xs text-gray-400 flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {news.time}
                  </span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2 leading-snug group-hover:text-violet-700 transition-colors">
                  {news.title}
                </h3>
                <p className="text-sm text-gray-500 line-clamp-2">
                  {news.summary}
                </p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-xs font-medium text-violet-700">{news.source}</span>
                  <ArrowRight className="h-4 w-4 text-gray-300 group-hover:text-violet-400 transition-colors" />
                </div>
              </CardContent>
            </Card>
          ))}

          {/* Rest of news */}
          {newsItems.slice(2).map((news) => (
            <Card
              key={news.id}
              className="hover:shadow-lg transition-all border-gray-200 cursor-pointer hover:border-violet-200 group"
            >
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Badge
                    variant="outline"
                    className={`text-xs ${categoryColors[news.category] || 'bg-gray-50 text-gray-700 border-gray-200'}`}
                  >
                    <span className="mr-1">{categoryIcons[news.category]}</span>
                    {news.category}
                  </Badge>
                  <span className="text-xs text-gray-400 flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {news.time}
                  </span>
                </div>
                <h3 className="font-medium text-sm text-gray-900 mb-1.5 leading-snug group-hover:text-violet-700 transition-colors">
                  {news.title}
                </h3>
                <p className="text-xs text-gray-500 line-clamp-2">
                  {news.summary}
                </p>
                <div className="mt-2">
                  <span className="text-xs font-medium text-violet-700">{news.source}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-6 text-center sm:hidden">
          <Button variant="outline" className="border-violet-200 text-violet-700 hover:bg-violet-50">
            <Newspaper className="h-4 w-4 mr-2" />
            Все новости
          </Button>
        </div>
      </div>
    </section>
  );
}
