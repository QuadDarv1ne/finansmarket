// Mock data for Russian financial marketplace

export interface Deposit {
  id: number;
  bank: string;
  bankLogo: string;
  name: string;
  rate: number;
  term: string;
  minAmount: string;
  capitalization: boolean;
  replenishment: boolean;
}

export interface Loan {
  id: number;
  bank: string;
  bankLogo: string;
  name: string;
  rateFrom: number;
  rateTo: number;
  amountFrom: string;
  amountTo: string;
  termMax: string;
  approvalTime: string;
}

export interface Mortgage {
  id: number;
  bank: string;
  bankLogo: string;
  name: string;
  rate: number;
  firstPayment: string;
  amountMax: string;
  termMax: string;
  program: string;
}

export interface CreditCard {
  id: number;
  bank: string;
  bankLogo: string;
  name: string;
  creditLimit: string;
  gracePeriod: string;
  cashback: string;
  annualFee: string;
  rate: number;
}

export interface Insurance {
  id: number;
  company: string;
  companyLogo: string;
  name: string;
  type: string;
  priceFrom: string;
  rating: number;
  reviews: number;
}

export interface BankRating {
  id: number;
  name: string;
  logo: string;
  rating: number;
  reviews: number;
  assets: string;
  deposits: string;
  creditRating: string;
  license: string;
}

export interface CurrencyRate {
  id: number;
  code: string;
  name: string;
  buy: number;
  sell: number;
  cbRate: number;
  change: number;
}

export interface NewsItem {
  id: number;
  title: string;
  source: string;
  time: string;
  category: string;
  summary: string;
}

export const deposits: Deposit[] = [
  { id: 1, bank: "Совкомбанк", bankLogo: "🟢", name: "Яркий процент", rate: 22.0, term: "6 мес", minAmount: "1 000 ₽", capitalization: true, replenishment: false },
  { id: 2, bank: "Альфа-Банк", bankLogo: "🔴", name: "Альфа-Вклад", rate: 21.5, term: "12 мес", minAmount: "10 000 ₽", capitalization: true, replenishment: false },
  { id: 3, bank: "Тинькофф", bankLogo: "🟡", name: "Вклад с начислением каждый день", rate: 21.0, term: "12 мес", minAmount: "50 000 ₽", capitalization: true, replenishment: false },
  { id: 4, bank: "Сбербанк", bankLogo: "🟢", name: "СберВклад Онлайн", rate: 20.5, term: "12 мес", minAmount: "100 000 ₽", capitalization: true, replenishment: true },
  { id: 5, bank: "ВТБ", bankLogo: "🔵", name: "Вклад ВТБ", rate: 20.0, term: "12 мес", minAmount: "30 000 ₽", capitalization: true, replenishment: true },
  { id: 6, bank: "Газпромбанк", bankLogo: "🟤", name: "Ваш успех", rate: 19.5, term: "12 мес", minAmount: "50 000 ₽", capitalization: true, replenishment: false },
  { id: 7, bank: "Россельхозбанк", bankLogo: "🟢", name: "Доходный онлайн", rate: 19.0, term: "12 мес", minAmount: "3 000 ₽", capitalization: false, replenishment: true },
  { id: 8, bank: "Банк Москвы", bankLogo: "🔵", name: "Максимальный доход", rate: 18.5, term: "6 мес", minAmount: "10 000 ₽", capitalization: true, replenishment: false },
  { id: 9, bank: "Райффайзенбанк", bankLogo: "🟡", name: "Фиксированный", rate: 18.0, term: "12 мес", minAmount: "50 000 ₽", capitalization: false, replenishment: false },
  { id: 10, bank: "МКБ", bankLogo: "🔴", name: "Мега-Вклад", rate: 18.0, term: "12 мес", minAmount: "1 000 ₽", capitalization: true, replenishment: true },
];

export const loans: Loan[] = [
  { id: 1, bank: "Тинькофф", bankLogo: "🟡", name: "Кредит наличными", rateFrom: 15.0, rateTo: 25.0, amountFrom: "50 000 ₽", amountTo: "2 000 000 ₽", termMax: "5 лет", approvalTime: "1 мин" },
  { id: 2, bank: "Альфа-Банк", bankLogo: "🔴", name: "Наличными", rateFrom: 15.5, rateTo: 24.9, amountFrom: "50 000 ₽", amountTo: "7 500 000 ₽", termMax: "7 лет", approvalTime: "2 мин" },
  { id: 3, bank: "Совкомбанк", bankLogo: "🟢", name: "Кредит под залог недвижимости", rateFrom: 14.9, rateTo: 22.0, amountFrom: "200 000 ₽", amountTo: "30 000 000 ₽", termMax: "15 лет", approvalTime: "1 день" },
  { id: 4, bank: "Сбербанк", bankLogo: "🟢", name: "Кредит на любые цели", rateFrom: 16.0, rateTo: 24.0, amountFrom: "30 000 ₽", amountTo: "5 000 000 ₽", termMax: "5 лет", approvalTime: "2 мин" },
  { id: 5, bank: "ВТБ", bankLogo: "🔵", name: "Кредит наличными", rateFrom: 16.5, rateTo: 23.5, amountFrom: "100 000 ₽", amountTo: "5 000 000 ₽", termMax: "7 лет", approvalTime: "5 мин" },
  { id: 6, bank: "Газпромбанк", bankLogo: "🟤", name: "Кредит наличными", rateFrom: 17.0, rateTo: 23.0, amountFrom: "100 000 ₽", amountTo: "5 000 000 ₽", termMax: "7 лет", approvalTime: "1 день" },
  { id: 7, bank: "Россельхозбанк", bankLogo: "🟢", name: "Потребительский кредит", rateFrom: 17.5, rateTo: 24.0, amountFrom: "10 000 ₽", amountTo: "3 000 000 ₽", termMax: "5 лет", approvalTime: "1 день" },
  { id: 8, bank: "Райффайзенбанк", bankLogo: "🟡", name: "Персональный кредит", rateFrom: 18.0, rateTo: 24.5, amountFrom: "90 000 ₽", amountTo: "2 000 000 ₽", termMax: "5 лет", approvalTime: "2 мин" },
];

export const mortgages: Mortgage[] = [
  { id: 1, bank: "Сбербанк", bankLogo: "🟢", name: "Готовое жильё", rate: 16.8, firstPayment: "от 15%", amountMax: "до 50 млн ₽", termMax: "30 лет", program: "Семейная ипотека" },
  { id: 2, bank: "ВТБ", bankLogo: "🔵", name: "Новостройка", rate: 16.5, firstPayment: "от 20%", amountMax: "до 60 млн ₽", termMax: "30 лет", program: "Льготная ипотека" },
  { id: 3, bank: "Газпромбанк", bankLogo: "🟤", name: "Ипотека на готовое жильё", rate: 17.0, firstPayment: "от 15%", amountMax: "до 55 млн ₽", termMax: "30 лет", program: "Семейная ипотека" },
  { id: 4, bank: "Альфа-Банк", bankLogo: "🔴", name: "Ипотека на вторичку", rate: 17.5, firstPayment: "от 15%", amountMax: "до 50 млн ₽", termMax: "30 лет", program: "Рыночная" },
  { id: 5, bank: "Тинькофф", bankLogo: "🟡", name: "Ипотека", rate: 17.2, firstPayment: "от 20%", amountMax: "до 50 млн ₽", termMax: "30 лет", program: "IT-ипотека" },
  { id: 6, bank: "Россельхозбанк", bankLogo: "🟢", name: "Ипотечное кредитование", rate: 16.9, firstPayment: "от 15%", amountMax: "до 50 млн ₽", termMax: "30 лет", program: "Сельская ипотека" },
  { id: 7, bank: "Совкомбанк", bankLogo: "🟢", name: "Ипотека с господдержкой", rate: 16.0, firstPayment: "от 20%", amountMax: "до 30 млн ₽", termMax: "30 лет", program: "Льготная ипотека" },
  { id: 8, bank: "Банк Дом.РФ", bankLogo: "🏠", name: "Ипотека на новостройки", rate: 15.8, firstPayment: "от 20%", amountMax: "до 36 млн ₽", termMax: "30 лет", program: "Льготная ипотека" },
];

export const creditCards: CreditCard[] = [
  { id: 1, bank: "Тинькофф", bankLogo: "🟡", name: "Tinkoff Platinum", creditLimit: "до 700 000 ₽", gracePeriod: "до 55 дней", cashback: "до 30%", annualFee: "0 ₽", rate: 12.0 },
  { id: 2, bank: "Альфа-Банк", bankLogo: "🔴", name: "Альфа 365", creditLimit: "до 1 000 000 ₽", gracePeriod: "до 60 дней", cashback: "до 33%", annualFee: "1 490 ₽", rate: 11.9 },
  { id: 3, bank: "Сбербанк", bankLogo: "🟢", name: "СберКарта", creditLimit: "до 1 000 000 ₽", gracePeriod: "до 120 дней", cashback: "до 30%", annualFee: "0 ₽", rate: 17.9 },
  { id: 4, bank: "ВТБ", bankLogo: "🔵", name: "Карта возможностей", creditLimit: "до 1 000 000 ₽", gracePeriod: "до 110 дней", cashback: "до 50%", annualFee: "0 ₽", rate: 14.6 },
  { id: 5, bank: "Газпромбанк", bankLogo: "🟤", name: "Умная карта", creditLimit: "до 600 000 ₽", gracePeriod: "до 60 дней", cashback: "до 25%", annualFee: "0 ₽", rate: 15.0 },
  { id: 6, bank: "Райффайзенбанк", bankLogo: "🟡", name: "110 дней", creditLimit: "до 600 000 ₽", gracePeriod: "до 110 дней", cashback: "до 5%", annualFee: "0 ₽", rate: 15.9 },
  { id: 7, bank: "МКБ", bankLogo: "🔴", name: "Кредитная МКБ", creditLimit: "до 800 000 ₽", gracePeriod: "до 55 дней", cashback: "до 25%", annualFee: "1 290 ₽", rate: 14.5 },
  { id: 8, bank: "Совкомбанк", bankLogo: "🟢", name: "Халва", creditLimit: "до 500 000 ₽", gracePeriod: "до 36 мес", cashback: "до 10%", annualFee: "0 ₽", rate: 0.0 },
];

export const insuranceProducts: Insurance[] = [
  { id: 1, company: "Согаз", companyLogo: "🛡️", name: "ОСАГО", type: "Автострахование", priceFrom: "от 2 500 ₽", rating: 4.7, reviews: 12580 },
  { id: 2, company: "Ингосстрах", companyLogo: "🛡️", name: "КАСКО Компакт", type: "Автострахование", priceFrom: "от 15 000 ₽", rating: 4.5, reviews: 8930 },
  { id: 3, company: "Росгосстрах", companyLogo: "🛡️", name: "Защита здоровья", type: "Медицинское", priceFrom: "от 3 000 ₽", rating: 4.3, reviews: 15620 },
  { id: 4, company: "АльфаСтрахование", companyLogo: "🛡️", name: "Защита квартиры", type: "Имущество", priceFrom: "от 1 500 ₽", rating: 4.4, reviews: 7840 },
  { id: 5, company: "Ресо-Гарантия", companyLogo: "🛡️", name: "Страхование путешественников", type: "Туристическое", priceFrom: "от 500 ₽", rating: 4.6, reviews: 9210 },
  { id: 6, company: "ВТБ Страхование", companyLogo: "🛡️", name: "Страхование жизни", type: "Жизнь", priceFrom: "от 2 000 ₽", rating: 4.2, reviews: 6350 },
  { id: 7, company: "Сбербанк Страхование", companyLogo: "🛡️", name: "Защита дохода", type: "Финансовое", priceFrom: "от 1 800 ₽", rating: 4.5, reviews: 11200 },
  { id: 8, company: "Тинькофф Страхование", companyLogo: "🛡️", name: "ОСАГО онлайн", type: "Автострахование", priceFrom: "от 2 200 ₽", rating: 4.8, reviews: 5890 },
];

export const bankRatings: BankRating[] = [
  { id: 1, name: "Сбербанк", logo: "🟢", rating: 4.5, reviews: 45230, assets: "42 858 млрд ₽", deposits: "18 350 млрд ₽", creditRating: "AAA(RU)", license: "1481" },
  { id: 2, name: "ВТБ", logo: "🔵", rating: 4.2, reviews: 28450, assets: "18 920 млрд ₽", deposits: "7 820 млрд ₽", creditRating: "AAA(RU)", license: "1000" },
  { id: 3, name: "Газпромбанк", logo: "🟤", rating: 4.1, reviews: 15230, assets: "8 450 млрд ₽", deposits: "3 560 млрд ₽", creditRating: "AA+(RU)", license: "354" },
  { id: 4, name: "Тинькофф", logo: "🟡", rating: 4.7, reviews: 38920, assets: "2 180 млрд ₽", deposits: "1 250 млрд ₽", creditRating: "AA(RU)", license: "2673" },
  { id: 5, name: "Альфа-Банк", logo: "🔴", rating: 4.3, reviews: 22150, assets: "5 680 млрд ₽", deposits: "2 430 млрд ₽", creditRating: "AA+(RU)", license: "1326" },
  { id: 6, name: "Россельхозбанк", logo: "🟢", rating: 3.9, reviews: 11830, assets: "4 520 млрд ₽", deposits: "1 890 млрд ₽", creditRating: "AAA(RU)", license: "3349" },
  { id: 7, name: "Совкомбанк", logo: "🟢", rating: 4.0, reviews: 9840, assets: "1 920 млрд ₽", deposits: "890 млрд ₽", creditRating: "A+(RU)", license: "963" },
  { id: 8, name: "Райффайзенбанк", logo: "🟡", rating: 4.4, reviews: 13560, assets: "2 890 млрд ₽", deposits: "1 430 млрд ₽", creditRating: "AA(RU)", license: "3292" },
  { id: 9, name: "МКБ", logo: "🔴", rating: 4.1, reviews: 7620, assets: "1 120 млрд ₽", deposits: "520 млрд ₽", creditRating: "A+(RU)", license: "1978" },
  { id: 10, name: "Банк Дом.РФ", logo: "🏠", rating: 4.3, reviews: 5890, assets: "890 млрд ₽", deposits: "380 млрд ₽", creditRating: "AA(RU)", license: "2312" },
];

export const currencyRates: CurrencyRate[] = [
  { id: 1, code: "USD", name: "Доллар США", buy: 89.45, sell: 91.20, cbRate: 90.32, change: -0.85 },
  { id: 2, code: "EUR", name: "Евро", buy: 96.30, sell: 98.15, cbRate: 97.22, change: 0.42 },
  { id: 3, code: "GBP", name: "Фунт стерлингов", buy: 113.50, sell: 115.80, cbRate: 114.65, change: 1.25 },
  { id: 4, code: "CNY", name: "Юань", buy: 12.28, sell: 12.55, cbRate: 12.41, change: -0.03 },
  { id: 5, code: "CHF", name: "Швейцарский франк", buy: 101.20, sell: 103.50, cbRate: 102.35, change: 0.68 },
  { id: 6, code: "JPY", name: "Японская иена", buy: 0.592, sell: 0.610, cbRate: 0.601, change: -0.005 },
  { id: 7, code: "TRY", name: "Турецкая лира", buy: 2.61, sell: 2.72, cbRate: 2.66, change: 0.03 },
  { id: 8, code: "AED", name: "Дирхам ОАЭ", buy: 24.35, sell: 24.85, cbRate: 24.60, change: -0.15 },
];

export const newsItems: NewsItem[] = [
  { id: 1, title: "Центробанк сохранил ключевую ставку на уровне 21%", source: "РБК", time: "2 часа назад", category: "Экономика", summary: "Совет директоров Банка России решил сохранить ключевую ставку на уровне 21% годовых. Регулятор отметил стабилизацию инфляционных процессов." },
  { id: 2, title: "Сбербанк запустил новый вклад со ставкой 21% годовых", source: "Коммерсантъ", time: "3 часа назад", category: "Банки", summary: "Сбербанк представил новый сезонный вклад «СберВклад Онлайн» с максимальной ставкой 21% годовых при оформлении через мобильное приложение." },
  { id: 3, title: "Курс доллара снизился ниже 90 рублей", source: "Ведомости", time: "4 часа назад", category: "Валюта", summary: "На торгах Московской биржи курс доллара опустился ниже отметки 90 рублей. Аналитики связывают это с ростом цен на нефть и притоком валютной выручки." },
  { id: 4, title: "Программа льготной ипотеки продлена до 2027 года", source: "ТАСС", time: "5 часов назад", category: "Недвижимость", summary: "Правительство продлило действие программы льготной ипотеки для семей с детьми до конца 2027 года. Ставка по программе составит от 6%." },
  { id: 5, title: "Тинькофф увеличил лимиты по кредитным картам", source: "Известия", time: "6 часов назад", category: "Банки", summary: "Тинькофф Банк увеличил максимальный кредитный лимит по картам Tinkoff Platinum до 1,5 млн рублей для клиентов с хорошей кредитной историей." },
  { id: 6, title: "Инфляция в России замедлилась до 8.5% в годовом выражении", source: "РБК", time: "8 часов назад", category: "Экономика", summary: "По данным Росстата, годовая инфляция в России замедлилась до 8.5% с 9.1% месяцем ранее. Ценовой рост замедлился в большинстве категорий товаров." },
  { id: 7, title: "Газпромбанк предложил IT-ипотеку по ставке от 5%", source: "Коммерсантъ", time: "10 часов назад", category: "Недвижимость", summary: "Газпромбанк запустил программу IT-ипотеки с минимальной ставкой 5% для сотрудников аккредитованных IT-компаний." },
  { id: 8, title: "Евро вырос к рублю на фоне данных по инфляции ЕС", source: "Ведомости", time: "12 часов назад", category: "Валюта", summary: "Курс евро вырос к рублю после публикации данных по инфляции в Евросоюзе, которые оказались выше ожиданий аналитиков." },
];

export const navLinks = [
  { label: "Вклады", href: "#products" },
  { label: "Кредиты", href: "#products" },
  { label: "Ипотека", href: "#products" },
  { label: "Карты", href: "#products" },
  { label: "Страхование", href: "#products" },
  { label: "Курсы валют", href: "#currency" },
  { label: "Новости", href: "#news" },
];

export const quickCategories = [
  { label: "Вклады", icon: "PiggyBank", href: "#products" },
  { label: "Кредиты", icon: "Banknote", href: "#products" },
  { label: "Ипотека", icon: "Home", href: "#products" },
  { label: "Карты", icon: "CreditCard", href: "#products" },
  { label: "Страхование", icon: "Shield", href: "#products" },
  { label: "Курсы валют", icon: "TrendingUp", href: "#currency" },
];

export const footerLinks = {
  products: [
    { label: "Вклады", href: "#" },
    { label: "Кредиты", href: "#" },
    { label: "Ипотека", href: "#" },
    { label: "Кредитные карты", href: "#" },
    { label: "Дебетовые карты", href: "#" },
    { label: "Страхование", href: "#" },
  ],
  information: [
    { label: "О проекте", href: "#" },
    { label: "Рейтинг банков", href: "#" },
    { label: "Курсы валют", href: "#" },
    { label: "Калькуляторы", href: "#" },
    { label: "Новости", href: "#" },
    { label: "Отзывы", href: "#" },
  ],
  support: [
    { label: "Помощь", href: "#" },
    { label: "Обратная связь", href: "#" },
    { label: "Рекламодателям", href: "#" },
    { label: "Партнёрам", href: "#" },
    { label: "Вакансии", href: "#" },
    { label: "Правила сайта", href: "#" },
  ],
};
