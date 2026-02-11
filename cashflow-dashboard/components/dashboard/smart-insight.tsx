'use client';

import React from 'react';
import { useDashboard } from '@/components/providers/dashboard-provider';
import { useTranslation } from '@/lib/translations';

export function SmartInsight() {
  const { language } = useDashboard();
  const t = useTranslation(language);

  return (
    <div className="bg-gradient-to-br from-brand-primary/20 to-transparent border border-brand-primary/20 p-6 rounded-2xl relative overflow-hidden group">
      <div className="absolute -right-4 -top-4 opacity-10 group-hover:scale-110 transition-transform duration-500">
        <span className="material-symbols-outlined text-8xl text-white">lightbulb</span>
      </div>

      <div className="flex flex-col gap-4 relative z-10">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-brand-primary">auto_awesome</span>
          <h4 className="text-sm font-bold text-white">{t('smartInsight')}</h4>
        </div>

        <p className="text-xs text-brand-muted leading-relaxed">
          {t('insightText')}
          <span className="text-white font-bold">{t('more')}</span>
          {t('spending')}
          <span className="text-brand-primary font-bold">{t('canIncrease')}</span>.
        </p>

        <button className="text-[10px] font-bold text-brand-primary uppercase tracking-widest text-left hover:text-white transition-colors">
          {t('applyBudgetRule')}
        </button>
      </div>
    </div>
  );
}
