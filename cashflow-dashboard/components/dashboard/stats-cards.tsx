'use client';

import React from 'react';
import { useDashboard } from '@/components/providers/dashboard-provider';
import { useTranslation } from '@/lib/translations';
import { cn } from '@/lib/utils';

const badgeColors = {
  emerald: 'text-emerald-400 bg-emerald-400/10',
  orange: 'text-orange-400 bg-orange-400/10',
  sky: 'text-sky-400 bg-sky-400/10',
};

const iconColors = {
  'text-brand-primary': 'text-brand-primary bg-brand-primary/10',
  'text-orange-500': 'text-orange-500 bg-orange-500/10',
  'text-sky-500': 'text-sky-500 bg-sky-500/10',
};

const titleTranslations: Record<string, string> = {
  'Monthly Income': 'monthlyIncome',
  'Monthly Expenses': 'monthlyExpenses',
  'Savings Rate': 'savingsRate',
};

const badgeTranslations: Record<string, string> = {
  'PROFITABLE': 'profitable',
  'EXPENSES': 'expenses',
  'SAVING': 'saving',
};

export function StatsCards() {
  const { data, language } = useDashboard();
  const t = useTranslation(language);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {data.stats.map((stat) => (
        <div
          key={stat.id}
          className="bg-brand-card card-shadow border border-brand-border/20 p-6 rounded-2xl group hover:border-brand-primary/30 transition-all"
        >
          <div className="flex justify-between items-center mb-4">
            <div
              className={cn(
                'h-10 w-10 rounded-xl flex items-center justify-center',
                iconColors[stat.iconColor as keyof typeof iconColors]
              )}
            >
              <span className="material-symbols-outlined">{stat.icon}</span>
            </div>
            <span
              className={cn(
                'text-[10px] font-bold px-2 py-1 rounded-lg',
                badgeColors[stat.badgeColor as keyof typeof badgeColors]
              )}
            >
              {t(badgeTranslations[stat.badge] as any)}
            </span>
          </div>

          <p className="text-brand-muted text-xs uppercase tracking-wider font-bold mb-1">
            {t(titleTranslations[stat.title] as any)}
          </p>

          <div className="flex items-baseline gap-2">
            <h3 className="text-2xl font-bold text-white">{stat.value}</h3>
            <span
              className={cn(
                'text-xs font-bold',
                stat.changeType === 'positive' ? 'text-emerald-400' : 'text-orange-400'
              )}
            >
              {stat.change}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
