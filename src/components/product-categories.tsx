'use client';

import { useState, useMemo } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  deposits,
  loans,
  mortgages,
  creditCards,
  insuranceProducts,
} from '@/lib/data';
import {
  ArrowUpDown,
  TrendingUp,
  Check,
  X,
  Shield,
  Banknote,
  Home,
  CreditCard,
  Star,
  Flame,
} from 'lucide-react';

type SortField = 'rate' | 'name';

function DepositsTab() {
  const [sortField, setSortField] = useState<SortField>('rate');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [filterTerm, setFilterTerm] = useState<string>('all');

  const filtered = useMemo(() => {
    let data = [...deposits];
    if (filterTerm !== 'all') {
      data = data.filter((d) => d.term.includes(filterTerm));
    }
    data.sort((a, b) => {
      const valA = sortField === 'rate' ? a.rate : a.name;
      const valB = sortField === 'rate' ? b.rate : b.name;
      if (typeof valA === 'number' && typeof valB === 'number') {
        return sortDir === 'desc' ? valB - valA : valA - valB;
      }
      return sortDir === 'desc'
        ? String(valB).localeCompare(String(valA))
        : String(valA).localeCompare(String(valB));
    });
    return data;
  }, [sortField, sortDir, filterTerm]);

  const toggleSort = (field: SortField) => {
    if (sortField === field) setSortDir(sortDir === 'desc' ? 'asc' : 'desc');
    else { setSortField(field); setSortDir('desc'); }
  };

  return (
    <div>
      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-4">
        <div className="flex items-center gap-2">
          <Label className="text-sm text-gray-600">Срок:</Label>
          <Select value={filterTerm} onValueChange={setFilterTerm}>
            <SelectTrigger className="w-36 h-9 text-sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Все сроки</SelectItem>
              <SelectItem value="6">6 месяцев</SelectItem>
              <SelectItem value="12">12 месяцев</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-xl border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-violet-50/50">
              <TableHead className="w-12">#</TableHead>
              <TableHead>Банк / Вклад</TableHead>
              <TableHead className="cursor-pointer text-center" onClick={() => toggleSort('rate')}>
                <span className="inline-flex items-center gap-1">
                  Ставка <ArrowUpDown className="h-3 w-3" />
                </span>
              </TableHead>
              <TableHead className="text-center hidden sm:table-cell">Срок</TableHead>
              <TableHead className="text-center hidden md:table-cell">Мин. сумма</TableHead>
              <TableHead className="text-center hidden lg:table-cell">Капитализация</TableHead>
              <TableHead className="text-center hidden lg:table-cell">Пополнение</TableHead>
              <TableHead className="text-right">Действие</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((d, i) => (
              <TableRow key={d.id} className="hover:bg-violet-50/30 transition-colors">
                <TableCell className="font-medium text-gray-400">{i + 1}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{d.bankLogo}</span>
                    <div>
                      <div className="font-medium text-sm">{d.bank}</div>
                      <div className="text-xs text-gray-500">{d.name}</div>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-center">
                  <span className="text-lg font-bold bg-gradient-to-r from-orange-600 to-amber-500 bg-clip-text text-transparent">{d.rate}%</span>
                </TableCell>
                <TableCell className="text-center hidden sm:table-cell text-sm">{d.term}</TableCell>
                <TableCell className="text-center hidden md:table-cell text-sm">{d.minAmount}</TableCell>
                <TableCell className="text-center hidden lg:table-cell">
                  {d.capitalization ? (
                    <Check className="h-4 w-4 text-violet-600 mx-auto" />
                  ) : (
                    <X className="h-4 w-4 text-gray-300 mx-auto" />
                  )}
                </TableCell>
                <TableCell className="text-center hidden lg:table-cell">
                  {d.replenishment ? (
                    <Check className="h-4 w-4 text-violet-600 mx-auto" />
                  ) : (
                    <X className="h-4 w-4 text-gray-300 mx-auto" />
                  )}
                </TableCell>
                <TableCell className="text-right">
                  <Button size="sm" variant="outline" className="h-8 text-xs border-violet-200 text-violet-700 hover:bg-violet-50">
                    Подробнее
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

function LoansTab() {
  const [sortField, setSortField] = useState<'rateFrom' | 'name'>('rateFrom');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');

  const sorted = useMemo(() => {
    const data = [...loans];
    data.sort((a, b) => {
      const valA = sortField === 'rateFrom' ? a.rateFrom : a.name;
      const valB = sortField === 'rateFrom' ? b.rateFrom : b.name;
      if (typeof valA === 'number' && typeof valB === 'number') {
        return sortDir === 'desc' ? valB - valA : valA - valB;
      }
      return sortDir === 'desc'
        ? String(valB).localeCompare(String(valA))
        : String(valA).localeCompare(String(valB));
    });
    return data;
  }, [sortField, sortDir]);

  const toggleSort = (field: 'rateFrom' | 'name') => {
    if (sortField === field) setSortDir(sortDir === 'desc' ? 'asc' : 'desc');
    else { setSortField(field); setSortDir('asc'); }
  };

  return (
    <div className="rounded-xl border overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-blue-50/50">
            <TableHead className="w-12">#</TableHead>
            <TableHead>Банк / Кредит</TableHead>
            <TableHead className="cursor-pointer text-center" onClick={() => toggleSort('rateFrom')}>
              <span className="inline-flex items-center gap-1">
                Ставка от <ArrowUpDown className="h-3 w-3" />
              </span>
            </TableHead>
            <TableHead className="text-center hidden sm:table-cell">Сумма</TableHead>
            <TableHead className="text-center hidden md:table-cell">Макс. срок</TableHead>
            <TableHead className="text-center hidden lg:table-cell">Одобрение</TableHead>
            <TableHead className="text-right">Действие</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sorted.map((l, i) => (
            <TableRow key={l.id} className="hover:bg-blue-50/30 transition-colors">
              <TableCell className="font-medium text-gray-400">{i + 1}</TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <span className="text-lg">{l.bankLogo}</span>
                  <div>
                    <div className="font-medium text-sm">{l.bank}</div>
                    <div className="text-xs text-gray-500">{l.name}</div>
                  </div>
                </div>
              </TableCell>
              <TableCell className="text-center">
                <span className="text-lg font-bold text-blue-700">от {l.rateFrom}%</span>
                <span className="text-xs text-gray-400 block">до {l.rateTo}%</span>
              </TableCell>
              <TableCell className="text-center hidden sm:table-cell text-sm">
                {l.amountFrom} — {l.amountTo}
              </TableCell>
              <TableCell className="text-center hidden md:table-cell text-sm">{l.termMax}</TableCell>
              <TableCell className="text-center hidden lg:table-cell">
                <Badge variant="secondary" className="text-xs bg-orange-50 text-orange-700 border border-orange-200">
                  {l.approvalTime}
                </Badge>
              </TableCell>
              <TableCell className="text-right">
                <Button size="sm" variant="outline" className="h-8 text-xs border-blue-200 text-blue-700 hover:bg-blue-50">
                  Подать заявку
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

function MortgagesTab() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {mortgages.map((m) => (
        <Card key={m.id} className="hover:shadow-lg transition-all border-gray-200 hover:border-violet-200 group">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <span className="text-xl">{m.bankLogo}</span>
              <div>
                <CardTitle className="text-sm font-semibold">{m.bank}</CardTitle>
                <p className="text-xs text-gray-500">{m.name}</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold text-violet-700">{m.rate}%</span>
              <span className="text-sm text-gray-500">годовых</span>
            </div>
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Первый взнос</span>
                <span className="font-medium">{m.firstPayment}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Макс. сумма</span>
                <span className="font-medium">{m.amountMax}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Макс. срок</span>
                <span className="font-medium">{m.termMax}</span>
              </div>
            </div>
            <Badge className="w-full justify-center bg-gradient-to-r from-orange-50 to-amber-50 text-orange-700 hover:from-orange-100 hover:to-amber-100 border border-orange-200 text-xs">
              {m.program}
            </Badge>
            <Button className="w-full bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-700 hover:to-blue-700 text-sm h-9 shadow-md shadow-violet-500/10">
              Рассчитать
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function CreditCardsTab() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {creditCards.map((c) => (
        <Card key={c.id} className="hover:shadow-lg transition-all border-gray-200 hover:border-blue-200 group">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <span className="text-xl">{c.bankLogo}</span>
              <div>
                <CardTitle className="text-sm font-semibold">{c.bank}</CardTitle>
                <p className="text-xs text-gray-500">{c.name}</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Кредитный лимит</span>
                <span className="font-medium text-xs">{c.creditLimit}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Без % период</span>
                <span className="font-medium">{c.gracePeriod}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Кэшбэк</span>
                <span className="font-medium text-orange-600">{c.cashback}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Обслуживание</span>
                <span className="font-medium">{c.annualFee}</span>
              </div>
            </div>
            {c.rate > 0 && (
              <div className="text-xs text-gray-400">
                Ставка: {c.rate}% годовых
              </div>
            )}
            <Button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-sm h-9 shadow-md shadow-blue-500/10">
              Оформить карту
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function InsuranceTab() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {insuranceProducts.map((ins) => (
        <Card key={ins.id} className="hover:shadow-lg transition-all border-gray-200 hover:border-orange-200 group">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <span className="text-xl">{ins.companyLogo}</span>
              <div>
                <CardTitle className="text-sm font-semibold">{ins.company}</CardTitle>
                <p className="text-xs text-gray-500">{ins.name}</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <Badge variant="outline" className="text-xs border-orange-200 text-orange-700 bg-orange-50/50">
              <Shield className="h-3 w-3 mr-1" />
              {ins.type}
            </Badge>
            <div className="flex items-baseline gap-1">
              <span className="text-lg font-bold text-orange-600">{ins.priceFrom}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className={`h-4 w-4 ${idx < Math.floor(ins.rating) ? 'fill-amber-400 text-amber-400' : 'text-gray-200'}`}
                  />
                ))}
              </div>
              <span className="text-sm text-gray-600">{ins.rating}</span>
              <span className="text-xs text-gray-400">({ins.reviews.toLocaleString()})</span>
            </div>
            <Button className="w-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-sm h-9 shadow-md shadow-orange-500/10">
              Рассчитать
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export function ProductCategories() {
  return (
    <section id="products" className="py-10 sm:py-14 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Сравните финансовые продукты
          </h2>
          <p className="text-gray-500 mt-2">
            Лучшие предложения от ведущих банков России
          </p>
        </div>

        <Tabs defaultValue="deposits" className="w-full">
          <TabsList className="w-full flex flex-wrap h-auto gap-1 bg-gray-50 p-1.5 rounded-xl mb-6">
            <TabsTrigger value="deposits" className="flex-1 min-w-0 data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-amber-500 data-[state=active]:text-white data-[state=active]:shadow-md data-[state=active]:shadow-orange-500/20 text-sm rounded-lg">
              <TrendingUp className="h-4 w-4 mr-1 hidden sm:inline" />
              Вклады
            </TabsTrigger>
            <TabsTrigger value="loans" className="flex-1 min-w-0 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-indigo-600 data-[state=active]:text-white data-[state=active]:shadow-md data-[state=active]:shadow-blue-500/20 text-sm rounded-lg">
              <Banknote className="h-4 w-4 mr-1 hidden sm:inline" />
              Кредиты
            </TabsTrigger>
            <TabsTrigger value="mortgages" className="flex-1 min-w-0 data-[state=active]:bg-gradient-to-r data-[state=active]:from-violet-600 data-[state=active]:to-purple-600 data-[state=active]:text-white data-[state=active]:shadow-md data-[state=active]:shadow-violet-500/20 text-sm rounded-lg">
              <Home className="h-4 w-4 mr-1 hidden sm:inline" />
              Ипотека
            </TabsTrigger>
            <TabsTrigger value="cards" className="flex-1 min-w-0 data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-500 data-[state=active]:to-blue-500 data-[state=active]:text-white data-[state=active]:shadow-md data-[state=active]:shadow-indigo-500/20 text-sm rounded-lg">
              <CreditCard className="h-4 w-4 mr-1 hidden sm:inline" />
              Карты
            </TabsTrigger>
            <TabsTrigger value="insurance" className="flex-1 min-w-0 data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-red-500 data-[state=active]:text-white data-[state=active]:shadow-md data-[state=active]:shadow-orange-500/20 text-sm rounded-lg">
              <Shield className="h-4 w-4 mr-1 hidden sm:inline" />
              Страхование
            </TabsTrigger>
          </TabsList>

          <TabsContent value="deposits">
            <DepositsTab />
          </TabsContent>
          <TabsContent value="loans">
            <LoansTab />
          </TabsContent>
          <TabsContent value="mortgages">
            <MortgagesTab />
          </TabsContent>
          <TabsContent value="cards">
            <CreditCardsTab />
          </TabsContent>
          <TabsContent value="insurance">
            <InsuranceTab />
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
