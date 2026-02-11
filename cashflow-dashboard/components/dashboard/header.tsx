'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useDashboard } from '@/components/providers/dashboard-provider';
import { useTranslation } from '@/lib/translations';
import { cn } from '@/lib/utils';

export function Header() {
  const {selectedMonth, language, setLanguage, setSidebarOpen } = useDashboard();
  const t = useTranslation(language);
  const [searchQuery, setSearchQuery] = React.useState('');


  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  return (
    <header className="h-20 bg-brand-sidebar/50 backdrop-blur-xl px-4 md:px-8 py-4 flex items-center justify-between sticky top-0 z-30 border-b border-white/5">
      <div className="flex items-center gap-3 flex-1">
        <button
          onClick={() => setSidebarOpen(true)}
          className="lg:hidden flex items-center justify-center h-10 w-10 rounded-xl bg-brand-card/50 border border-brand-border/30 text-brand-text hover:text-white hover:bg-brand-card transition-all"
        >
          <span className="material-symbols-outlined">menu</span>
        </button>

        <div className="relative w-full max-w-md">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-brand-muted text-xl">
            search
          </span>
          <Input
            type="text"
            placeholder={t('searchPlaceholder')}
            value={searchQuery}
            onChange={handleSearch}
            className="w-full bg-brand-card/50 border-brand-border/30 pl-12 pr-10 py-2.5 text-sm focus:ring-2 focus:ring-brand-primary/50 focus:border-brand-primary text-white placeholder:text-brand-muted/50"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-muted hover:text-white"
            >
              <span className="material-symbols-outlined text-lg">close</span>
            </button>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 md:gap-4">
        <div className="flex items-center gap-1 bg-brand-card/80 p-1.5 rounded-2xl border border-brand-border/30">
          {(['MN', 'EN'] as const).map((lang) => (
            <button
              key={lang}
              onClick={() => setLanguage(lang)}
              className={cn(
                'px-2 md:px-3 py-1.5 text-xs font-bold rounded-xl transition-all min-w-[50px]',
                language === lang
                  ? 'bg-brand-primary text-white shadow-lg shadow-brand-primary/20'
                  : 'text-brand-muted hover:text-white hover:bg-brand-card'
              )}
            >
              {lang}
            </button>
          ))}
        </div>

        <Button
          variant="outline"
          className="hidden sm:flex items-center gap-2 px-3 py-2.5 bg-brand-card/80 border-brand-border/30 rounded-2xl text-brand-text text-sm hover:bg-brand-card font-medium"
        >
          <span className="material-symbols-outlined text-lg text-brand-primary">
            calendar_month
          </span>
          <span className="hidden md:inline">{selectedMonth}</span>
        </Button>

        <Button className="flex items-center gap-1 px-3 md:px-4 py-2.5 purple-gradient text-white font-bold rounded-2xl text-sm hover:opacity-90 shadow-lg shadow-brand-primary/25">
          <span className="material-symbols-outlined font-bold text-lg">add</span>
          <span className="hidden sm:inline">{t('addTransaction')}</span>
        </Button>
      </div>
    </header>
  );
}
