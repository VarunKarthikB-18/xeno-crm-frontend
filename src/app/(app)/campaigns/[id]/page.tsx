'use client';

import { use } from 'react';
import { useLaunchCampaign, useCampaignLogs, useCampaigns } from '@/hooks/use-campaigns';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { formatDate, formatNumber } from '@/lib/utils';
import type { Campaign, CampaignLog } from '@/types/campaigns';

export default function CampaignDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const campaignsQuery = useCampaigns();
  const launchMutation = useLaunchCampaign();
  const logsQuery = useCampaignLogs(id);
  const campaign = campaignsQuery.data?.find((item: Campaign) => item.id === id);

  const metrics = campaign?.metrics ?? campaign ?? {};

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">{campaign?.name ?? 'Campaign details'}</h1>
          <p className="text-sm text-muted-foreground">Inspect delivery counters and execution logs.</p>
        </div>
        <Button onClick={() => launchMutation.mutate(id)} disabled={launchMutation.isPending}>
          {launchMutation.isPending ? 'Launching…' : 'Launch campaign'}
        </Button>
      </div>

      <section className="grid gap-4 md:grid-cols-3 xl:grid-cols-6">
        {[
          ['sent', metrics.sent],
          ['delivered', metrics.delivered],
          ['opened', metrics.opened],
          ['read', metrics.read],
          ['clicked', metrics.clicked],
          ['failed', metrics.failed],
        ].map(([label, value]) => (
          <Card key={label as string} className="crm-shadow">
            <CardHeader className="pb-2">
              <CardDescription className="capitalize">{label as string}</CardDescription>
              <CardTitle className="text-2xl">{formatNumber(Number(value ?? 0))}</CardTitle>
            </CardHeader>
          </Card>
        ))}
      </section>

      <Card className="crm-shadow">
        <CardHeader>
          <CardTitle>Campaign info</CardTitle>
          <CardDescription>Status, segment, and launch metadata.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <div className="flex items-center justify-between gap-4">
            <span className="text-muted-foreground">Status</span>
            <Badge variant={campaign?.status === 'launched' ? 'success' : 'secondary'}>{campaign?.status ?? 'draft'}</Badge>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-muted-foreground">Segment</span>
            <span>{campaign?.segment?.name ?? campaign?.segment_id ?? '—'}</span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-muted-foreground">Created</span>
            <span>{formatDate(campaign?.created_at)}</span>
          </div>
        </CardContent>
      </Card>

      <Card className="crm-shadow">
        <CardHeader>
          <CardTitle>Campaign logs</CardTitle>
          <CardDescription>Backend events for the selected campaign.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Timestamp</TableHead>
                <TableHead>Recipient</TableHead>
                <TableHead>Event</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {(logsQuery.data ?? []).map((log: CampaignLog, index: number) => (
                <TableRow key={log.id ?? `${log.timestamp ?? 'log'}-${index}`}>
                  <TableCell>{formatDate(log.timestamp ?? log.created_at)}</TableCell>
                  <TableCell>{log.recipient ?? '—'}</TableCell>
                  <TableCell>{log.event ?? '—'}</TableCell>
                  <TableCell>{log.status ?? '—'}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}