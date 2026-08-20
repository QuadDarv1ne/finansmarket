'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { bankRatings } from '@/lib/data';
import { Star, ExternalLink, Trophy, Crown, Medal } from 'lucide-react';

function getRankIcon(index: number) {
  if (index === 0) return <Crown className="h-5 w-5 text-amber-400" />;
  if (index === 1) return <Medal className="h-5 w-5 text-gray-400" />;
  if (index === 2) return <Medal className="h-5 w-5 text-amber-700" />;
  return <span className="text-sm font-bold text-gray-400">{index + 1}</span>;
}

export function BankRatings() {
  return (
    <section id="banks" className="py-10 sm:py-14 bg-gradient-to-b from-gray-50 to-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Trophy className="h-6 w-6 text-amber-500" />
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                Рейтинг банков России
              </h2>
            </div>
            <p className="text-gray-500 mt-1">
              Топ банков по рейтингу пользователей и финансовым показателям
            </p>
          </div>
          <Button variant="outline" className="hidden sm:flex border-violet-200 text-violet-700 hover:bg-violet-50">
            Полный рейтинг
            <ExternalLink className="h-4 w-4 ml-2" />
          </Button>
        </div>

        <div className="rounded-xl border bg-white overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-gradient-to-r from-violet-50/80 to-blue-50/80">
                  <TableHead className="w-12 text-center">#</TableHead>
                  <TableHead>Банк</TableHead>
                  <TableHead className="text-center">Рейтинг</TableHead>
                  <TableHead className="text-center hidden sm:table-cell">Отзывы</TableHead>
                  <TableHead className="text-right hidden md:table-cell">Активы</TableHead>
                  <TableHead className="text-right hidden lg:table-cell">Вклады</TableHead>
                  <TableHead className="text-center hidden lg:table-cell">Кр. рейтинг</TableHead>
                  <TableHead className="text-center hidden xl:table-cell">Лицензия</TableHead>
                  <TableHead className="text-right">Действие</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {bankRatings.map((bank, i) => (
                  <TableRow key={bank.id} className={`hover:bg-violet-50/30 transition-colors ${i < 3 ? 'bg-gradient-to-r from-amber-50/30 via-transparent to-transparent' : ''}`}>
                    <TableCell className="text-center">
                      <div className="flex items-center justify-center">
                        {getRankIcon(i)}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-50 to-blue-50 border border-violet-100 text-lg shrink-0">
                          {bank.logo}
                        </div>
                        <div>
                          <div className="font-semibold text-sm">{bank.name}</div>
                          <div className="flex items-center gap-1 sm:hidden">
                            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                            <span className="text-xs font-medium">{bank.rating}</span>
                            <span className="text-xs text-gray-400">({bank.reviews.toLocaleString()})</span>
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-center">
                      <div className="flex flex-col items-center gap-1">
                        <div className="flex">
                          {Array.from({ length: 5 }).map((_, idx) => (
                            <Star
                              key={idx}
                              className={`h-4 w-4 ${
                                idx < Math.floor(bank.rating)
                                  ? 'fill-amber-400 text-amber-400'
                                  : idx < bank.rating
                                    ? 'fill-amber-400/50 text-amber-400'
                                    : 'text-gray-200'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-sm font-semibold hidden sm:inline">{bank.rating}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-center hidden sm:table-cell">
                      <span className="text-sm">{bank.reviews.toLocaleString()}</span>
                    </TableCell>
                    <TableCell className="text-right hidden md:table-cell text-sm font-medium">
                      {bank.assets}
                    </TableCell>
                    <TableCell className="text-right hidden lg:table-cell text-sm">
                      {bank.deposits}
                    </TableCell>
                    <TableCell className="text-center hidden lg:table-cell">
                      <Badge variant="outline" className="text-xs font-mono border-violet-200 text-violet-700 bg-violet-50/50">
                        {bank.creditRating}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-center hidden xl:table-cell text-sm text-gray-500">
                      {bank.license}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button size="sm" variant="ghost" className="h-8 text-xs text-violet-700 hover:text-violet-800 hover:bg-violet-50">
                        <ExternalLink className="h-3 w-3 mr-1" />
                        Отзывы
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>
    </section>
  );
}
