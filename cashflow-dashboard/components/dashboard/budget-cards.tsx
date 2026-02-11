'use client';

import React from 'react';
import { Progress } from '@/components/ui/progress';
import { useDashboard } from '@/components/providers/dashboard-provider';
import { useTranslation } from '@/lib/translations';
import { formatCurrency, getPercentageColor, cn } from '@/lib/utils';

const progressColors = {
  emerald: 'bg-emerald-500',
  orange: 'bg-orange-500',
  sky: 'bg-sky-500',
};

const budgetNameTranslations: Record<string, string> = {
  'Housing Budget': 'housingBudget',
  'Food & Dining': 'foodDining',
};

export function BudgetCards() {
  const { data, currency, language } = useDashboard();
  const t = useTranslation(language);

  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {data.budgets.map((budget) => (
        <div
          key={budget.id}
          className="bg-brand-card card-shadow border border-brand-border/20 p-6 rounded-2xl space-y-4"
        >
          <div className="flex justify-between items-center">
            <h4 className="text-sm font-bold text-white">
              {budgetNameTranslations[budget.name] 
                ? t(budgetNameTranslations[budget.name] as any)
                : budget.name}
            </h4>
            <span className={cn('text-xs font-bold', getPercentageColor(budget.percentage))}>
              {budget.percentage}% {t('used')}
            </span>
          </div>

          <div className="relative h-2 w-full bg-white/5 rounded-full overflow-hidden">
            <div
              className={cn(
                'h-full rounded-full transition-all',
                progressColors[budget.color as keyof typeof progressColors]
              )}
              style={{ width: `${budget.percentage}%` }}
            />
          </div>

          <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider text-brand-muted">
            <span>{t('spent')}: {formatCurrency(budget.spent, 'MNT')}</span>
            <span>{t('limit')}: {formatCurrency(budget.limit, 'MNT')}</span>
          </div>
        </div>
      ))}
    </section>
  );
}
