"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BarChart3, Bot, LayoutDashboard, Megaphone, Rows3, ShieldCheck } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from './ui/button';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/segments', label: 'Segments', icon: Rows3 },
  { href: '/campaigns', label: 'Campaigns', icon: Megaphone },
  { href: '/assistant', label: 'AI Assistant', icon: Bot }
] as const;

export function AppSidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <aside className="flex h-full flex-col border-r border-slate-200 bg-white/90 p-4 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
      <div className="flex items-center gap-3 px-2 py-2.5">
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-950 text-white dark:bg-white dark:text-slate-950">
          <ShieldCheck className="h-5 w-5" />
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-950 dark:text-white">Xeno CRM</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">Growth workspace</p>
        </div>
      </div>
      <nav className="mt-6 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                'flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium transition-colors',
                active
                  ? 'bg-slate-950 text-white dark:bg-white dark:text-slate-950'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-white'
              )}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-4 dark:border-slate-800 dark:from-slate-900 dark:to-slate-950">
        <div className="mb-3 flex items-center gap-2 text-sm font-medium text-slate-950 dark:text-white">
          <BarChart3 className="h-4 w-4" />
          CRM insights
        </div>
        <p className="text-xs leading-5 text-slate-500 dark:text-slate-400">
          Track audiences, launch campaigns, and keep the AI assistant in the loop from one workspace.
        </p>
      </div>
    </aside>
  );
}