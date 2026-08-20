'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { currencyRates } from '@/lib/data';
import { TrendingUp, TrendingDown, Minus, Building2, BarChart3 } from 'lucide-react';

export function CurrencyRates() {
  return (
    <section id="currency" className="py-10 sm:py-14 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Курсы валют
          </h2>
          <p className="text-gray-500 mt-2">
            Актуальные курсы основных мировых валют к рублю
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main table */}
          <div className="lg:col-span-2 rounded-xl border overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-gradient-to-r from-blue-50/80 to-indigo-50/80">
                  <TableHead>Валюта</TableHead>
                  <TableHead className="text-center">Код</TableHead>
                  <TableHead className="text-right">Покупка</TableHead>
                  <TableHead className="text-right">Продажа</TableHead>
                  <TableHead className="text-right hidden sm:table-cell">ЦБ РФ</TableHead>
                  <TableHead className="text-center">Изм.</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {currencyRates.map((c) => (
                  <TableRow key={c.id} className="hover:bg-blue-50/30 transition-colors">
                    <TableCell>
                      <div className="font-medium text-sm">{c.name}</div>
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge variant="outline" className="text-xs font-mono border-blue-200 text-blue-700 bg-blue-50/50">
                        {c.code}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right font-mono text-sm">
                      {c.buy.toFixed(c.code === 'JPY' ? 3 : 2)}
                    </TableCell>
                    <TableCell className="text-right font-mono text-sm">
                      {c.sell.toFixed(c.code === 'JPY' ? 3 : 2)}
                    </TableCell>
                    <TableCell className="text-right hidden sm:table-cell font-mono text-sm text-gray-600">
                      {c.cbRate.toFixed(c.code === 'JPY' ? 3 : 2)}
                    </TableCell>
                    <TableCell className="text-center">
                      <span
                        className={`inline-flex items-center gap-0.5 text-sm font-medium px-2 py-0.5 rounded-full ${
                          c.change > 0
                            ? 'text-emerald-700 bg-emerald-50'
                            : c.change < 0
                              ? 'text-red-600 bg-red-50'
                              : 'text-gray-500 bg-gray-50'
                        }`}
                      >
                        {c.change > 0 ? (
                          <TrendingUp className="h-3 w-3" />
                        ) : c.change < 0 ? (
                          <TrendingDown className="h-3 w-3" />
                        ) : (
                          <Minus className="h-3 w-3" />
                        )}
                        {c.change > 0 ? '+' : ''}
                        {c.change.toFixed(c.code === 'JPY' ? 3 : 2)}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Sidebar info */}
          <div className="space-y-4">
            <Card className="border-violet-200 bg-gradient-to-br from-violet-50 to-indigo-50">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center gap-2 text-violet-800">
                  <Building2 className="h-4 w-4" />
                  Ключевая ставка ЦБ РФ
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold bg-gradient-to-r from-violet-700 to-blue-600 bg-clip-text text-transparent">21%</div>
                <p className="text-xs text-violet-600 mt-1">
                  Решение от 26.05.2026 · Следующее: 25.07.2026
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center gap-2">
                  <BarChart3 className="h-4 w-4 text-blue-600" />
                  Популярные пары
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { pair: 'USD/EUR', value: '0.929', change: '+0.002' },
                  { pair: 'USD/CNY', value: '7.28', change: '-0.01' },
                  { pair: 'EUR/GBP', value: '0.847', change: '+0.001' },
                  { pair: 'USD/TRY', value: '34.25', change: '+0.15' },
                ].map((item) => (
                  <div key={item.pair} className="flex items-center justify-between text-sm">
                    <span className="font-mono text-gray-600">{item.pair}</span>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-medium">{item.value}</span>
                      <span className={`text-xs px-1.5 py-0.5 rounded ${item.change.startsWith('+') ? 'text-emerald-700 bg-emerald-50' : 'text-red-600 bg-red-50'}`}>
                        {item.change}
                      </span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">Динамика USD/RUB</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-end gap-1.5 h-24">
                  {[92, 91, 93, 90, 89, 91, 90, 89, 90, 89].map((val, i) => (
                    <div
                      key={i}
                      className={`flex-1 rounded-sm min-w-0 transition-colors ${i === 9 ? 'bg-orange-400' : 'bg-gradient-to-t from-blue-300 to-violet-300'}`}
                      style={{ height: `${((val - 85) / 10) * 100}%` }}
                    />
                  ))}
                </div>
                <div className="flex justify-between text-xs text-gray-400 mt-2">
                  <span>10 дней</span>
                  <span className="font-medium text-orange-600">89.45 ₽</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
