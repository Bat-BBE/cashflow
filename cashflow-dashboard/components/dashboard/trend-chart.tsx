'use client';

import React from 'react';
import { useDashboard } from '@/components/providers/dashboard-provider';
import { useTranslation } from '@/lib/translations';

const monthTranslations: Record<string, string> = {
  'Jan': 'january',
  'Feb': 'february',
  'Mar': 'march',
  'Apr': 'april',
  'May': 'may',
  'Jun': 'june',
  'Jul': 'july',
  'Aug': 'august',
  'Sep': 'september',
  'Oct': 'october',
  'Nov': 'november',
  'Dec': 'december',
};

export function TrendChart() {
  const { data, language } = useDashboard();
  const t = useTranslation(language);

  return (
    <div className="bg-brand-card card-shadow border border-brand-border/20 p-6 rounded-2xl space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-white">{t('trend6m')}</h3>
        <span className="text-[10px] text-emerald-400 font-bold px-2 py-0.5 bg-emerald-400/10 rounded-lg">
          +12.4%
        </span>
      </div>

      <div className="flex items-end justify-between h-20 gap-1.5 px-1">
        {data.trendData.map((item, index) => (
          <div
            key={item.month}
            className={`flex-1 rounded-t-lg transition-all cursor-pointer ${
              index === data.trendData.length - 1
                ? 'bg-brand-primary hover:opacity-80'
                : 'bg-brand-primary/20 hover:bg-brand-primary'
            }`}
            style={{ height: `${item.value}%` }}
            title={`${item.month}: ${item.value}%`}
          />
        ))}
      </div>

      <div className="flex justify-between text-[8px] text-brand-muted font-bold uppercase tracking-widest px-1">
        {data.trendData.map((item) => (
          <span key={item.month}>
            {monthTranslations[item.month] 
              ? t(monthTranslations[item.month] as any)
              : item.month}
          </span>
        ))}
      </div>
    </div>
  );
}
