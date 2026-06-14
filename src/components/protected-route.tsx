'use client';

import * as React from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { getToken } from '@/lib/storage';

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [ready, setReady] = React.useState(false);

  React.useEffect(() => {
    const token = getToken();

    if (!token && pathname !== '/login') {
      router.replace('/login');
      return;
    }

    if (token && pathname === '/login') {
      router.replace('/dashboard');
      return;
    }

    setReady(true);
  }, [pathname, router]);

  if (!ready && pathname !== '/login') {
    return <div className="flex min-h-screen items-center justify-center text-sm text-muted-foreground">Loading workspace…</div>;
  }

  return <>{children}</>;
}