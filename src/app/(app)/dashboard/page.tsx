'use client';

import Link from 'next/link';
import { useCampaigns } from '@/hooks/use-campaigns';
import { useSegments } from '@/hooks/use-segments';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { formatDate, formatNumber } from '@/lib/utils';
import { StatsCard } from '@/components/stats-card';
import type { Campaign } from '@/types/campaigns';

function getStatusValue(campaign: { status?: string }) {
  return campaign.status ?? 'draft';
}

export default function DashboardPage() {
  const segmentsQuery = useSegments();
  const campaignsQuery = useCampaigns();

  const segments = segmentsQuery.data ?? [];
  const campaigns = campaignsQuery.data ?? [];
  const recentCampaigns = [...campaigns].slice(0, 5);
  const counts = campaigns.reduce<Record<string, number>>((accumulator: Record<string, number>, campaign: Campaign) => {
    const status = getStatusValue(campaign).toLowerCase();
    accumulator[status] = (accumulator[status] ?? 0) + 1;
    return accumulator;
  }, {});

  return (
    <div className="space-y-8">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatsCard title="Total segments" value={formatNumber(segments.length)} description="Active audience definitions" />
        <StatsCard title="Total campaigns" value={formatNumber(campaigns.length)} description="Stored campaigns across states" />
        <StatsCard title="Launched" value={formatNumber(counts.launched ?? counts.sent ?? 0)} description="Campaigns already delivered" />
        <StatsCard title="Drafts" value={formatNumber(counts.draft ?? 0)} description="Campaigns waiting to go live" />
      </section>

      <section className="grid gap-4 lg:grid-cols-2 xl:grid-cols-4">
        {['draft', 'scheduled', 'launched', 'completed'].map((status) => (
          <Card key={status} className="crm-shadow">
            <CardHeader className="pb-2">
              <CardDescription className="capitalize">{status}</CardDescription>
              <CardTitle className="text-2xl">{formatNumber(counts[status] ?? 0)}</CardTitle>
            </CardHeader>
            <CardContent>
              <Badge variant={status === 'launched' ? 'success' : 'secondary'} className="capitalize">
                {status}
              </Badge>
            </CardContent>
          </Card>
        ))}
      </section>

      <Card className="crm-shadow">
        <CardHeader className="flex-row items-center justify-between gap-4">
          <div>
            <CardTitle>Recent campaigns</CardTitle>
            <CardDescription>Latest activity pulled from the backend</CardDescription>
          </div>
          <Button variant="outline" asChild>
            <Link href="/campaigns">View all</Link>
          </Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Segment</TableHead>
                <TableHead>Created</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentCampaigns.map((campaign) => (
                <TableRow key={campaign.id}>
                  <TableCell className="font-medium">{campaign.name}</TableCell>
                  <TableCell>
                    <Badge variant={campaign.status === 'launched' ? 'success' : 'secondary'}>{campaign.status ?? 'draft'}</Badge>
                  </TableCell>
                  <TableCell>{campaign.segment?.name ?? campaign.segment_id ?? '—'}</TableCell>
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