'use client';

import { QueryClientProvider } from '@tanstack/react-query';
import { ReactNode, useEffect } from 'react';
import { ThemeProvider } from 'next-themes';
import { queryClient } from '@/lib/query-client';

export function Providers({ children }: { children: ReactNode }) {
  useEffect(() => {
    document.documentElement.classList.add('antialiased');
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
        {children}
      </ThemeProvider>
    </QueryClientProvider>
  );
}
