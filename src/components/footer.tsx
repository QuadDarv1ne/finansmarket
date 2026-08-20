'use client';

import { footerLinks } from '@/lib/data';
import { Separator } from '@/components/ui/separator';
import { Zap, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-gray-950 text-gray-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-blue-600 text-white font-bold text-lg shadow-lg shadow-violet-500/20">
                <Zap className="h-5 w-5" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
                ФинансМаркет
              </span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-4">
              Финансовый маркетплейс России. Сравниваем предложения от ведущих банков, помогаем найти лучшие условия по вкладам, кредитам, ипотеке и страхованию.
            </p>
            <div className="flex gap-3">
              {['VK', 'TG', 'YT', 'OK'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-gray-800 hover:bg-gradient-to-r hover:from-violet-600 hover:to-blue-600 text-gray-400 hover:text-white text-xs font-bold transition-all hover:shadow-lg hover:shadow-violet-500/20"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Продукты</h3>
            <ul className="space-y-2.5">
              {footerLinks.products.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-gray-400 hover:text-violet-400 transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Information */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Информация</h3>
            <ul className="space-y-2.5">
              {footerLinks.information.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-gray-400 hover:text-blue-400 transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Поддержка</h3>
            <ul className="space-y-2.5">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-gray-400 hover:text-orange-400 transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-5 space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <Phone className="h-4 w-4 text-violet-400" />
                <span className="text-gray-300">8 (800) 555-35-35</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Mail className="h-4 w-4 text-blue-400" />
                <span className="text-gray-400">info@finansmarket.ru</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="h-4 w-4 text-orange-400" />
                <span className="text-gray-400">Москва, Россия</span>
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-gray-800" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">
            © 2026 ФинансМаркет. Все права защищены. Информация на сайте носит справочный характер и не является публичной офертой.
          </p>
          <div className="flex gap-4 text-xs text-gray-500">
            <a href="#" className="hover:text-violet-400 transition-colors">Политика конфиденциальности</a>
            <a href="#" className="hover:text-violet-400 transition-colors">Пользовательское соглашение</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
