'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { navLinks } from '@/lib/data';
import { Search, Menu, User, LogIn, Zap } from 'lucide-react';

export function Header() {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 shrink-0">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-blue-600 text-white font-bold text-lg shadow-lg shadow-violet-500/20">
              <Zap className="h-5 w-5" />
            </div>
            <span className="hidden sm:inline-block text-xl font-bold bg-gradient-to-r from-violet-700 to-blue-600 bg-clip-text text-transparent">
              ФинансМаркет
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-3 py-2 text-sm font-medium text-gray-600 hover:text-violet-700 hover:bg-violet-50 rounded-lg transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Search + Auth */}
          <div className="flex items-center gap-2">
            {/* Search */}
            <div className="hidden md:flex items-center relative">
              <Input
                placeholder="Поиск продуктов..."
                className="w-48 lg:w-56 h-9 text-sm bg-gray-50 border-gray-200 focus:bg-white focus:border-violet-300 focus:ring-violet-200"
              />
              <Search className="absolute right-2.5 h-4 w-4 text-gray-400" />
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setSearchOpen(!searchOpen)}
            >
              <Search className="h-5 w-5" />
            </Button>

            {/* Auth buttons */}
            <div className="hidden sm:flex items-center gap-2">
              <Button variant="outline" size="sm" className="h-9 text-sm border-violet-200 text-violet-700 hover:bg-violet-50">
                <LogIn className="h-4 w-4 mr-1" />
                Войти
              </Button>
              <Button size="sm" className="h-9 text-sm bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-700 hover:to-blue-700 shadow-md shadow-violet-500/20">
                <User className="h-4 w-4 mr-1" />
                Регистрация
              </Button>
            </div>

            {/* Mobile menu */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80">
                <div className="flex flex-col gap-4 mt-8">
                  <div className="flex items-center gap-2.5 pb-4 border-b">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-blue-600 text-white font-bold text-lg">
                      <Zap className="h-5 w-5" />
                    </div>
                    <span className="text-xl font-bold bg-gradient-to-r from-violet-700 to-blue-600 bg-clip-text text-transparent">
                      ФинансМаркет
                    </span>
                  </div>
                  <nav className="flex flex-col gap-1">
                    {navLinks.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        className="px-3 py-2.5 text-base font-medium text-gray-600 hover:text-violet-700 hover:bg-violet-50 rounded-lg transition-colors"
                      >
                        {link.label}
                      </a>
                    ))}
                  </nav>
                  <div className="flex flex-col gap-2 pt-4 border-t">
                    <Button variant="outline" className="w-full border-violet-200 text-violet-700 hover:bg-violet-50">
                      <LogIn className="h-4 w-4 mr-2" />
                      Войти
                    </Button>
                    <Button className="w-full bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-700 hover:to-blue-700">
                      <User className="h-4 w-4 mr-2" />
                      Регистрация
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {/* Mobile search (expandable) */}
        {searchOpen && (
          <div className="md:hidden pb-3">
            <div className="relative">
              <Input
                placeholder="Поиск финансовых продуктов..."
                className="w-full h-10 text-sm bg-gray-50 border-gray-200 focus:bg-white focus:border-violet-300"
                autoFocus
              />
              <Search className="absolute right-3 top-3 h-4 w-4 text-gray-400" />
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
