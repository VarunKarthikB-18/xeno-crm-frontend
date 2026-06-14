'use client';

import * as React from 'react';
import { Sidebar } from '@/components/sidebar';
import { ProtectedRoute } from '@/components/protected-route';
import { ThemeToggle } from '@/components/theme-toggle';
import { useLogout } from '@/hooks/use-auth';

export function PageShell({ children }: { children: React.ReactNode }) {
  const logout = useLogout();

  return (
    <ProtectedRoute>
      <div className="min-h-screen xl:flex">
        <div className="hidden xl:block xl:w-72">
          <Sidebar onLogout={logout} />
        </div>

        <div className="flex min-h-screen flex-1 flex-col">
          <header className="sticky top-0 z-30 border-b bg-background/80 backdrop-blur xl:hidden">
            <div className="flex items-center justify-between px-4 py-3">
              <div>
                <p className="text-sm font-semibold">Xeno CRM</p>
                <p className="text-xs text-muted-foreground">Mobile workspace</p>
              </div>
              <div className="flex items-center gap-2">
                <ThemeToggle />
                <ThemeToggle />
              </div>
            </div>
          </header>

          <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 xl:px-10">
            <div className="mx-auto max-w-7xl">{children}</div>
          </main>
        </div>
      </div>
    </ProtectedRoute>
  );
}