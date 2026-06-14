"use client";

import { Menu, LogOut, Sparkles } from 'lucide-react';
import { ReactNode, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Dialog, DialogContent, DialogTrigger } from './ui/dialog';
import { AppSidebar } from './app-sidebar';
import { ThemeToggle } from './theme-toggle';
import { Button } from './ui/button';
import { clearToken, getToken } from '@/lib/storage';

export function AppShell({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!getToken()) {
      router.replace('/login');
      return;
    }
    setReady(true);
  }, [router]);

  function logout() {
    clearToken();
    router.replace('/login');
  }

  if (!ready) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top_left,_rgba(14,165,233,0.14),_transparent_35%),linear-gradient(180deg,#f8fafc,#eff6ff)] text-slate-600 dark:bg-slate-950 dark:text-slate-300">
        <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-4 py-2 shadow-sm dark:border-slate-800 dark:bg-slate-900/90">
          <Sparkles className="h-4 w-4" />
          Preparing workspace...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-crm-radial" />
      <div className="flex min-h-screen">
        <div className="hidden w-72 xl:block">
          <AppSidebar />
        </div>
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/75 backdrop-blur dark:border-slate-800 dark:bg-slate-950/75">
            <div className="flex items-center justify-between gap-3 px-4 py-3 md:px-6">
              <div className="flex items-center gap-3 xl:hidden">
                <Dialog open={mobileOpen} onOpenChange={setMobileOpen}>
                  <DialogTrigger asChild>
                    <Button variant="outline" size="icon" aria-label="Open menu">
                      <Menu className="h-4 w-4" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-sm p-0">
                    <AppSidebar onNavigate={() => setMobileOpen(false)} />
                  </DialogContent>
                </Dialog>
                <div>
                  <p className="text-sm font-semibold">Xeno CRM</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Dashboard workspace</p>
                </div>
              </div>
              <div className="hidden items-center gap-2 md:flex">
                <div className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-600 shadow-sm dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
                  Connected to <span className="font-medium text-slate-950 dark:text-white">localhost:8000</span>
                </div>
              </div>
              <div className="ml-auto flex items-center gap-2">
                <ThemeToggle />
                <Button type="button" variant="outline" onClick={logout} className="hidden md:inline-flex">
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </Button>
              </div>
            </div>
          </header>
          <main className="flex-1 px-4 py-6 md:px-6 lg:px-8">{children}</main>
        </div>
      </div>
    </div>
  );
}