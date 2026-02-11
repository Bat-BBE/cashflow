'use client';

import React from 'react';
import { useDashboard } from '@/components/providers/dashboard-provider';
import { formatCurrency, formatDate, cn } from '@/lib/utils';
import { TransactionFilter } from '@/lib/types';
import { useTranslation } from '@/lib/translations';

const categoryColors = {
  'brand-primary': 'bg-brand-primary/10 text-brand-primary',
  emerald: 'bg-emerald-400/10 text-emerald-400',
  sky: 'bg-sky-400/10 text-sky-400',
  orange: 'bg-orange-400/10 text-orange-400',
};

const iconColors = {
  'brand-primary': 'text-brand-primary group-hover:bg-brand-primary',
  emerald: 'text-emerald-400 group-hover:bg-emerald-400',
  sky: 'text-sky-400 group-hover:bg-sky-400',
  orange: 'text-orange-400 group-hover:bg-orange-400',
};

const categoryTranslations: Record<string, string> = {
  'GROCERIES': 'groceries',
  'INCOME': 'income_category',
  'ENTERTAINMENT': 'entertainment',
  'UTILITIES': 'utilities',
};

export function TransactionsTable() {
  const { data, transactionFilter, setTransactionFilter, currency, language } = useDashboard();
  const t = useTranslation(language);

  const filters: { labelKey: string; value: TransactionFilter }[] = [
    { labelKey: 'all', value: 'all' },
    { labelKey: 'income', value: 'income' },
    { labelKey: 'expensesFilter', value: 'expenses' },
  ];

  const filteredTransactions =
    transactionFilter === 'all'
      ? data.transactions
      : data.transactions.filter((trans) => trans.type === transactionFilter.slice(0, -1));

  return (
    <section className="bg-brand-card card-shadow border border-brand-border/20 rounded-2xl overflow-hidden">
      <div className="p-6 flex items-center justify-between border-b border-white/5">
        <h3 className="text-lg font-bold text-white">{t('recentTransactions')}</h3>
        <div className="flex gap-2">
          {filters.map((filter) => (
            <button
              key={filter.value}
              onClick={() => setTransactionFilter(filter.value)}
              className={cn(
                'px-4 py-1.5 text-xs font-bold rounded-xl transition-all',
                transactionFilter === filter.value
                  ? 'bg-brand-primary text-white'
                  : 'text-brand-muted hover:bg-white/5'
              )}
            >
              {t(filter.labelKey as any)}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="text-brand-muted text-[10px] uppercase tracking-widest font-bold border-b border-white/5">
              <th className="px-8 py-4">{t('transaction')}</th>
              <th className="px-6 py-4">{t('category')}</th>
              <th className="px-6 py-4 text-center">{t('date')}</th>
              <th className="px-8 py-4 text-right">{t('amount')}</th>
            </tr>
          </thead>
          <tbody className="text-sm divide-y divide-white/5">
            {filteredTransactions.map((transaction) => (
              <tr
                key={transaction.id}
                className="hover:bg-white/[0.03] transition-colors group cursor-pointer"
              >
                <td className="px-8 py-5">
                  <div className="flex items-center gap-4">
                    <div
                      className={cn(
                        'h-10 w-10 rounded-xl bg-white/5 flex items-center justify-center transition-all group-hover:text-white',
                        iconColors[transaction.categoryColor as keyof typeof iconColors]
                      )}
                    >
                      <span className="material-symbols-outlined">{transaction.icon}</span>
                    </div>
                    <div>
                      <p className="text-white font-semibold">{transaction.name}</p>
                      <p className="text-[10px] text-brand-muted">{transaction.description}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <span
                    className={cn(
                      'px-3 py-1 rounded-lg text-[10px] font-bold',
                      categoryColors[transaction.categoryColor as keyof typeof categoryColors]
                    )}
                  >
                    {categoryTranslations[transaction.category] 
                      ? t(categoryTranslations[transaction.category] as any)
                      : transaction.category}
                  </span>
                </td>
                <td className="px-6 py-5 text-center text-brand-muted font-medium">
                  {formatDate(transaction.date)}
                </td>
                <td
                  className={cn(
                    'px-8 py-5 text-right font-bold',
                    transaction.type === 'income' ? 'text-emerald-400' : 'text-white'
                  )}
                >
                  {transaction.type === 'income' ? '+' : ''}
                  {formatCurrency(Math.abs(transaction.amount), 'MNT')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="p-4 border-t border-white/5 text-center">
        <button className="text-xs font-bold text-brand-primary hover:text-brand-secondary transition-colors uppercase tracking-widest">
          {t('showAllHistory')}
        </button>
      </div>
    </section>
  );
}
