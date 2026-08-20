'use client';

import { useState, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Calculator, Home, PiggyBank, Banknote, Sparkles } from 'lucide-react';

function formatNumber(num: number): string {
  return new Intl.NumberFormat('ru-RU', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Math.round(num));
}

function formatCurrency(num: number): string {
  return new Intl.NumberFormat('ru-RU', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(num) + ' ₽';
}

function CreditCalculator() {
  const [amount, setAmount] = useState(500000);
  const [term, setTerm] = useState(36);
  const [rate, setRate] = useState(18);

  const monthlyPayment = useCallback(() => {
    const monthlyRate = rate / 100 / 12;
    if (monthlyRate === 0) return amount / term;
    const payment =
      (amount * monthlyRate * Math.pow(1 + monthlyRate, term)) /
      (Math.pow(1 + monthlyRate, term) - 1);
    return payment;
  }, [amount, term, rate]);

  const totalPayment = monthlyPayment() * term;
  const overpayment = totalPayment - amount;

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-6">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label className="text-sm font-medium">Сумма кредита</Label>
            <span className="text-sm font-bold text-violet-700">{formatNumber(amount)} ₽</span>
          </div>
          <Slider
            value={[amount]}
            onValueChange={([v]) => setAmount(v)}
            min={30000}
            max={5000000}
            step={10000}
            className="[&_[role=slider]]:bg-violet-600"
          />
          <Input
            type="number"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="h-9 text-sm"
          />
          <div className="flex justify-between text-xs text-gray-400">
            <span>30 000 ₽</span>
            <span>5 000 000 ₽</span>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label className="text-sm font-medium">Срок кредита</Label>
            <span className="text-sm font-bold text-violet-700">
              {term} мес. ({Math.floor(term / 12)} лет {term % 12 ? `${term % 12} мес.` : ''})
            </span>
          </div>
          <Slider
            value={[term]}
            onValueChange={([v]) => setTerm(v)}
            min={3}
            max={84}
            step={1}
            className="[&_[role=slider]]:bg-violet-600"
          />
          <Input
            type="number"
            value={term}
            onChange={(e) => setTerm(Number(e.target.value))}
            className="h-9 text-sm"
          />
          <div className="flex justify-between text-xs text-gray-400">
            <span>3 мес.</span>
            <span>7 лет</span>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label className="text-sm font-medium">Процентная ставка</Label>
            <span className="text-sm font-bold text-violet-700">{rate}%</span>
          </div>
          <Slider
            value={[rate]}
            onValueChange={([v]) => setRate(v)}
            min={5}
            max={35}
            step={0.1}
            className="[&_[role=slider]]:bg-violet-600"
          />
          <Input
            type="number"
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            step={0.1}
            className="h-9 text-sm"
          />
          <div className="flex justify-between text-xs text-gray-400">
            <span>5%</span>
            <span>35%</span>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="space-y-4">
        <Card className="bg-gradient-to-br from-violet-50 to-indigo-50 border-violet-200">
          <CardContent className="p-6 text-center">
            <p className="text-sm text-violet-600 mb-1">Ежемесячный платёж</p>
            <p className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-violet-700 to-blue-600 bg-clip-text text-transparent">
              {formatCurrency(monthlyPayment())}
            </p>
          </CardContent>
        </Card>

        <div className="grid grid-cols-2 gap-4">
          <Card>
            <CardContent className="p-4">
              <p className="text-xs text-gray-500 mb-1">Общая сумма</p>
              <p className="text-lg font-bold">{formatCurrency(totalPayment)}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <p className="text-xs text-gray-500 mb-1">Переплата</p>
              <p className="text-lg font-bold text-orange-600">{formatCurrency(overpayment)}</p>
            </CardContent>
          </Card>
        </div>

        {/* Visual bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs text-gray-500">
            <span>Основной долг: {formatCurrency(amount)}</span>
            <span>Переплата: {formatCurrency(overpayment)}</span>
          </div>
          <div className="h-3 bg-gray-100 rounded-full overflow-hidden flex">
            <div
              className="bg-gradient-to-r from-violet-500 to-blue-500 rounded-l-full"
              style={{ width: `${(amount / totalPayment) * 100}%` }}
            />
            <div
              className="bg-gradient-to-r from-orange-400 to-amber-400 rounded-r-full"
              style={{ width: `${(overpayment / totalPayment) * 100}%` }}
            />
          </div>
        </div>

        <Button className="w-full bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-700 hover:to-blue-700 shadow-lg shadow-violet-500/20">
          Подобрать кредит
        </Button>
      </div>
    </div>
  );
}

function MortgageCalculator() {
  const [propertyPrice, setPropertyPrice] = useState(8000000);
  const [downPayment, setDownPayment] = useState(1600000);
  const [term, setTerm] = useState(240);
  const [rate, setRate] = useState(17);

  const loanAmount = propertyPrice - downPayment;
  const monthlyRate = rate / 100 / 12;
  const monthlyPayment =
    monthlyRate === 0
      ? loanAmount / term
      : (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, term)) /
        (Math.pow(1 + monthlyRate, term) - 1);
  const totalPayment = monthlyPayment * term;
  const overpayment = totalPayment - loanAmount;
  const downPaymentPercent = (downPayment / propertyPrice) * 100;

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-6">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label className="text-sm font-medium">Стоимость недвижимости</Label>
            <span className="text-sm font-bold text-blue-700">{formatNumber(propertyPrice)} ₽</span>
          </div>
          <Slider
            value={[propertyPrice]}
            onValueChange={([v]) => setPropertyPrice(v)}
            min={500000}
            max={50000000}
            step={100000}
            className="[&_[role=slider]]:bg-blue-600"
          />
          <Input
            type="number"
            value={propertyPrice}
            onChange={(e) => setPropertyPrice(Number(e.target.value))}
            className="h-9 text-sm"
          />
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label className="text-sm font-medium">Первоначальный взнос</Label>
            <span className="text-sm font-bold text-blue-700">
              {formatNumber(downPayment)} ₽ ({downPaymentPercent.toFixed(0)}%)
            </span>
          </div>
          <Slider
            value={[downPayment]}
            onValueChange={([v]) => setDownPayment(v)}
            min={0}
            max={propertyPrice * 0.9}
            step={50000}
            className="[&_[role=slider]]:bg-blue-600"
          />
          <Input
            type="number"
            value={downPayment}
            onChange={(e) => setDownPayment(Number(e.target.value))}
            className="h-9 text-sm"
          />
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label className="text-sm font-medium">Срок ипотеки</Label>
            <span className="text-sm font-bold text-blue-700">
              {term} мес. ({Math.floor(term / 12)} лет)
            </span>
          </div>
          <Slider
            value={[term]}
            onValueChange={([v]) => setTerm(v)}
            min={12}
            max={360}
            step={12}
            className="[&_[role=slider]]:bg-blue-600"
          />
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label className="text-sm font-medium">Процентная ставка</Label>
            <span className="text-sm font-bold text-blue-700">{rate}%</span>
          </div>
          <Slider
            value={[rate]}
            onValueChange={([v]) => setRate(v)}
            min={5}
            max={25}
            step={0.1}
            className="[&_[role=slider]]:bg-blue-600"
          />
        </div>
      </div>

      <div className="space-y-4">
        <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
          <CardContent className="p-6 text-center">
            <p className="text-sm text-blue-600 mb-1">Ежемесячный платёж</p>
            <p className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-blue-700 to-indigo-600 bg-clip-text text-transparent">
              {formatCurrency(monthlyPayment)}
            </p>
          </CardContent>
        </Card>

        <div className="grid grid-cols-2 gap-4">
          <Card>
            <CardContent className="p-4">
              <p className="text-xs text-gray-500 mb-1">Сумма кредита</p>
              <p className="text-lg font-bold">{formatCurrency(loanAmount)}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <p className="text-xs text-gray-500 mb-1">Переплата</p>
              <p className="text-lg font-bold text-orange-600">{formatCurrency(overpayment)}</p>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-xs text-gray-500">
            <span>Кредит: {formatCurrency(loanAmount)}</span>
            <span>Переплата: {formatCurrency(overpayment)}</span>
          </div>
          <div className="h-3 bg-gray-100 rounded-full overflow-hidden flex">
            <div
              className="bg-gradient-to-r from-blue-500 to-indigo-500 rounded-l-full"
              style={{ width: `${(loanAmount / totalPayment) * 100}%` }}
            />
            <div
              className="bg-gradient-to-r from-orange-400 to-amber-400 rounded-r-full"
              style={{ width: `${(overpayment / totalPayment) * 100}%` }}
            />
          </div>
        </div>

        <Button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg shadow-blue-500/20">
          Подобрать ипотеку
        </Button>
      </div>
    </div>
  );
}

function DepositCalculator() {
  const [amount, setAmount] = useState(1000000);
  const [term, setTerm] = useState(12);
  const [rate, setRate] = useState(20);
  const [capitalization, setCapitalization] = useState(true);

  const income = capitalization
    ? amount * (Math.pow(1 + rate / 100 / 12, term) - 1)
    : (amount * rate * term) / (100 * 12);

  const totalReturn = amount + income;
  const effectiveRate = capitalization
    ? (Math.pow(1 + rate / 100 / 12, 12) - 1) * 100
    : rate;

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-6">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label className="text-sm font-medium">Сумма вклада</Label>
            <span className="text-sm font-bold text-orange-600">{formatNumber(amount)} ₽</span>
          </div>
          <Slider
            value={[amount]}
            onValueChange={([v]) => setAmount(v)}
            min={10000}
            max={50000000}
            step={10000}
            className="[&_[role=slider]]:bg-orange-500"
          />
          <Input
            type="number"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="h-9 text-sm"
          />
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label className="text-sm font-medium">Срок вклада</Label>
            <span className="text-sm font-bold text-orange-600">{term} мес.</span>
          </div>
          <Slider
            value={[term]}
            onValueChange={([v]) => setTerm(v)}
            min={1}
            max={60}
            step={1}
            className="[&_[role=slider]]:bg-orange-500"
          />
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label className="text-sm font-medium">Процентная ставка</Label>
            <span className="text-sm font-bold text-orange-600">{rate}%</span>
          </div>
          <Slider
            value={[rate]}
            onValueChange={([v]) => setRate(v)}
            min={5}
            max={25}
            step={0.1}
            className="[&_[role=slider]]:bg-orange-500"
          />
        </div>

        <div className="flex items-center justify-between rounded-xl border p-4 bg-gray-50/50">
          <div>
            <Label className="text-sm font-medium">Капитализация процентов</Label>
            <p className="text-xs text-gray-500 mt-0.5">
              Проценты прибавляются к вкладу
            </p>
          </div>
          <Switch
            checked={capitalization}
            onCheckedChange={setCapitalization}
            className="data-[state=checked]:bg-orange-500"
          />
        </div>
      </div>

      <div className="space-y-4">
        <Card className="bg-gradient-to-br from-orange-50 to-amber-50 border-orange-200">
          <CardContent className="p-6 text-center">
            <p className="text-sm text-orange-600 mb-1">Ваш доход</p>
            <p className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-orange-600 to-amber-500 bg-clip-text text-transparent">
              +{formatCurrency(income)}
            </p>
          </CardContent>
        </Card>

        <div className="grid grid-cols-2 gap-4">
          <Card>
            <CardContent className="p-4">
              <p className="text-xs text-gray-500 mb-1">К возврату</p>
              <p className="text-lg font-bold">{formatCurrency(totalReturn)}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <p className="text-xs text-gray-500 mb-1">Эффект. ставка</p>
              <p className="text-lg font-bold text-orange-600">{effectiveRate.toFixed(2)}%</p>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-xs text-gray-500">
            <span>Вклад: {formatCurrency(amount)}</span>
            <span>Доход: +{formatCurrency(income)}</span>
          </div>
          <div className="h-3 bg-gray-100 rounded-full overflow-hidden flex">
            <div
              className="bg-gradient-to-r from-orange-400 to-amber-400 rounded-l-full"
              style={{ width: `${(amount / totalReturn) * 100}%` }}
            />
            <div
              className="bg-gradient-to-r from-violet-400 to-purple-400 rounded-r-full"
              style={{ width: `${(income / totalReturn) * 100}%` }}
            />
          </div>
        </div>

        <Button className="w-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 shadow-lg shadow-orange-500/20">
          Найти лучший вклад
        </Button>
      </div>
    </div>
  );
}

export function Calculators() {
  return (
    <section id="calculators" className="py-10 sm:py-14 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="h-6 w-6 text-violet-500" />
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Финансовые калькуляторы
            </h2>
          </div>
          <p className="text-gray-500 mt-1">
            Рассчитайте ежемесячный платёж, доход по вкладу или ипотеку
          </p>
        </div>

        <Tabs defaultValue="credit" className="w-full">
          <TabsList className="w-full flex flex-wrap h-auto gap-1 bg-gray-50 p-1.5 rounded-xl mb-6">
            <TabsTrigger value="credit" className="flex-1 min-w-0 data-[state=active]:bg-gradient-to-r data-[state=active]:from-violet-600 data-[state=active]:to-blue-600 data-[state=active]:text-white data-[state=active]:shadow-md text-sm rounded-lg">
              <Banknote className="h-4 w-4 mr-1" />
              Кредит
            </TabsTrigger>
            <TabsTrigger value="mortgage" className="flex-1 min-w-0 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-indigo-600 data-[state=active]:text-white data-[state=active]:shadow-md text-sm rounded-lg">
              <Home className="h-4 w-4 mr-1" />
              Ипотека
            </TabsTrigger>
            <TabsTrigger value="deposit" className="flex-1 min-w-0 data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-amber-500 data-[state=active]:text-white data-[state=active]:shadow-md text-sm rounded-lg">
              <PiggyBank className="h-4 w-4 mr-1" />
              Вклад
            </TabsTrigger>
          </TabsList>

          <TabsContent value="credit">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Calculator className="h-5 w-5 text-violet-600" />
                  Кредитный калькулятор
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CreditCalculator />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="mortgage">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Calculator className="h-5 w-5 text-blue-600" />
                  Ипотечный калькулятор
                </CardTitle>
              </CardHeader>
              <CardContent>
                <MortgageCalculator />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="deposit">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Calculator className="h-5 w-5 text-orange-500" />
                  Калькулятор вкладов
                </CardTitle>
              </CardHeader>
              <CardContent>
                <DepositCalculator />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
