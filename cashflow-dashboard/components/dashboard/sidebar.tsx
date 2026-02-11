'use client';

import React from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useDashboard } from '@/components/providers/dashboard-provider';
import { useTranslation } from '@/lib/translations';
import { cn } from '@/lib/utils';

interface NavItem {
  label: string;
  translationKey: string;
  icon: string;
  href: string;
  active?: boolean;
}

const mainNavItems: NavItem[] = [
  { label: 'Dashboard', translationKey: 'dashboard', icon: 'dashboard', href: '#', active: true },
  { label: 'Accounts', translationKey: 'accounts', icon: 'payments', href: '#' },
  { label: 'Budgets', translationKey: 'budgets', icon: 'savings', href: '#' },
  { label: 'Investments', translationKey: 'investments', icon: 'trending_up', href: '#' },
  { label: 'Analytics', translationKey: 'analytics', icon: 'bar_chart', href: '#' },
];

const systemNavItems: NavItem[] = [
  { label: 'Settings', translationKey: 'settings', icon: 'settings', href: '#' },
  { label: 'Support', translationKey: 'support', icon: 'help_center', href: '#' },
];

export function Sidebar() {
  const { user, language, sidebarOpen, setSidebarOpen } = useDashboard();
  const t = useTranslation(language);

  return (
    <>
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={cn(
          'fixed lg:sticky top-0 left-0 w-64 h-screen bg-brand-sidebar flex flex-col shrink-0 border-r border-white/5 z-50 transition-transform duration-300',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
      >
        <div className="p-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="CashFlow Logo" className="h-20 w-20" />
            <div>
              <h1 className="text-white text-xl font-bold tracking-tight">CashFlow</h1>
              <p className="text-brand-muted text-[10px] uppercase tracking-widest font-bold">
                {t('sub')}
              </p>
            </div>
          </div>

          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden flex items-center justify-center h-8 w-8 rounded-lg hover:bg-white/5 text-brand-muted hover:text-white transition-all"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <nav className="flex-1 px-4 py-2 space-y-1 overflow-y-auto custom-scrollbar">
          {mainNavItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setSidebarOpen(false)}
              className={cn(
                'flex items-center gap-3 px-4 py-3 rounded-2xl transition-all',
                item.active
                  ? 'bg-brand-primary/10 text-brand-primary'
                  : 'text-brand-muted hover:bg-white/5 hover:text-white'
              )}
            >
              <span className="material-symbols-outlined">{item.icon}</span>
              <span className={cn('text-sm', item.active ? 'font-semibold' : 'font-medium')}>
                {t(item.translationKey as any)}
              </span>
            </a>
          ))}

          <div className="pt-8 px-4 pb-2">
            <span className="text-[10px] font-bold text-brand-muted/50 uppercase tracking-widest">
              {t('system')}
            </span>
          </div>

          {systemNavItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setSidebarOpen(false)}
              className="flex items-center gap-3 px-4 py-3 rounded-2xl text-brand-muted hover:bg-white/5 hover:text-white transition-all"
            >
              <span className="material-symbols-outlined">{item.icon}</span>
              <span className="text-sm font-medium">{t(item.translationKey as any)}</span>
            </a>
          ))}
        </nav>

        <div className="p-4 mt-auto">
          <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/5 border border-white/5">
            <Avatar className="h-10 w-10 ring-2 ring-brand-primary/20">
              <AvatarImage src={user.avatarUrl} alt={user.name} />
              <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-semibold text-white truncate">{user.name}</p>
              <p className="text-[10px] text-brand-primary font-bold uppercase">
                {user.membershipType}
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
