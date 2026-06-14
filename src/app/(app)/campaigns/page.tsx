'use client';

import Link from 'next/link';
import { Plus } from 'lucide-react';
import { useCampaigns } from '@/hooks/use-campaigns';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { formatDate, formatNumber } from '@/lib/utils';
import type { Campaign } from '@/types/campaigns';

function metricValue(campaign: { metrics?: Record<string, unknown>; [key: string]: unknown }, key: string) {
  return Number(campaign.metrics?.[key] ?? campaign[key] ?? 0) || 0;
}

export default function CampaignsPage() {
  const campaignsQuery = useCampaigns();
  const campaigns = campaignsQuery.data ?? [];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Campaigns</h1>
          <p className="text-sm text-muted-foreground">Launch and monitor campaigns with delivery counters.</p>
        </div>
        <Button className="gap-2" asChild>
          <Link href="/campaigns/new">
            <Plus className="h-4 w-4" />
            New campaign
          </Link>
        </Button>
      </div>

      <Card className="crm-shadow">
        <CardHeader>
          <CardTitle>Campaign inventory</CardTitle>
          <CardDescription>Use the details page to inspect logs and launch state.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Segment</TableHead>
                <TableHead>Sent</TableHead>
                <TableHead>Delivered</TableHead>
                <TableHead>Opened</TableHead>
                <TableHead>Read</TableHead>
                <TableHead>Clicked</TableHead>
                <TableHead>Failed</TableHead>
                <TableHead>Created</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {campaigns.map((campaign: Campaign) => (
                <TableRow key={campaign.id}>
                  <TableCell className="font-medium">
                    <Link href={`/campaigns/${campaign.id}`} className="hover:underline">
                      {campaign.name}
                    </Link>
                  </TableCell>
                  <TableCell>
                    <Badge variant={campaign.status === 'launched' ? 'success' : 'secondary'}>{campaign.status ?? 'draft'}</Badge>
                  </TableCell>
                  <TableCell>{campaign.segment?.name ?? campaign.segment_id ?? '—'}</TableCell>
                  <TableCell>{formatNumber(metricValue(campaign, 'sent'))}</TableCell>
                  <TableCell>{formatNumber(metricValue(campaign, 'delivered'))}</TableCell>
                  <TableCell>{formatNumber(metricValue(campaign, 'opened'))}</TableCell>
                  <TableCell>{formatNumber(metricValue(campaign, 'read'))}</TableCell>
                  <TableCell>{formatNumber(metricValue(campaign, 'clicked'))}</TableCell>
                  <TableCell>{formatNumber(metricValue(campaign, 'failed'))}</TableCell>
                  <TableCell>{formatDate(campaign.created_at)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}