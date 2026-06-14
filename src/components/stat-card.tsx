import { ReactNode } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';

export function StatCard({ title, value, description, icon }: { title: string; value: string; description?: string; icon?: ReactNode }) {
  return (
    <Card className="border-slate-200/80 bg-white/90 shadow-glow dark:border-slate-800 dark:bg-slate-950/80">
      <CardHeader className="flex-row items-start justify-between space-y-0">
        <div>
          <CardDescription>{title}</CardDescription>
          <CardTitle className="mt-2 text-3xl">{value}</CardTitle>
        </div>
        {icon ? <div className="rounded-2xl bg-slate-100 p-2 text-slate-700 dark:bg-slate-900 dark:text-slate-200">{icon}</div> : null}
      </CardHeader>
      {description ? <CardContent><p className="text-sm text-slate-500 dark:text-slate-400">{description}</p></CardContent> : null}
    </Card>
  );
}