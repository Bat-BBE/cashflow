'use client';

import React from 'react';
import { useDashboard } from '@/components/providers/dashboard-provider';
import { useTranslation } from '@/lib/translations';
import { formatCurrency } from '@/lib/utils';

const categoryTranslations: Record<string, string> = {
  'Housing': 'housing',
  'Entertainment': 'entertainmentCategory',
  'Others': 'others',
};

export function SpendingChart() {
  const { data, currency, language } = useDashboard();
  const t = useTranslation(language);

  const radius = 75;
  const circumference = 2 * Math.PI * radius;

  const getStrokeDashoffset = (percentage: number, startPercentage: number = 0) => {
    return circumference - (circumference * percentage) / 100;
  };

  let cumulativePercentage = 0;

  return (
    <div className="bg-brand-card card-shadow border border-brand-border/20 p-6 rounded-2xl space-y-8">
      <div className="flex items-center justify-between">
        <h3 className="text-md font-bold text-white">{t('spendingMix')}</h3>
        <button className="material-symbols-outlined text-brand-muted hover:text-white transition-colors">
          more_horiz
        </button>
      </div>

      <div className="relative h-48 flex items-center justify-center">
        <svg className="h-44 w-44 transform -rotate-90">
          <circle
            cx="88"
            cy="88"
            r={radius}
            fill="transparent"
            stroke="#3f4a6d"
            strokeWidth="14"
          />

          {data.spendingMix.map((category, index) => {
            const offset = getStrokeDashoffset(category.percentage);
            const rotation = (cumulativePercentage * 360) / 100;
            cumulativePercentage += category.percentage;

            return (
              <circle
                key={index}
                cx="88"
                cy="88"
                r={radius}
                fill="transparent"
                stroke={category.color}
                strokeWidth="14"
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                strokeLinecap="round"
                transform={`rotate(${rotation} 88 88)`}
              />
            );
          })}
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-bold text-white">
            {formatCurrency(data.monthlyExpenses, 'MNT')}
          </span>
          <span className="text-[10px] text-brand-muted uppercase font-bold tracking-widest">
            {t('october')}
          </span>
        </div>
      </div>

      <div className="space-y-4">
        {data.spendingMix.map((category, index) => (
          <div key={index} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: category.color }}
              />
              <span className="text-xs text-brand-text font-medium">
                {categoryTranslations[category.name] 
                  ? t(categoryTranslations[category.name] as any)
                  : category.name}
              </span>
            </div>
            <span className="text-xs font-bold text-white">{category.percentage}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
