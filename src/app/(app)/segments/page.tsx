'use client';

import * as React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useCreateSegment, useDeleteSegment, usePreviewSegment, useSegments } from '@/hooks/use-segments';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { formatNumber } from '@/lib/utils';
import type { Segment } from '@/types/segments';

const blankConditions = [{ field: 'country', operator: 'equals', value: 'India' }];

function conditionSummary(condition: { field?: string; operator?: string; value?: unknown }) {
  return `${condition.field ?? 'field'} ${condition.operator ?? 'equals'} ${String(condition.value ?? '')}`.trim();
}

export default function SegmentsPage() {
  const segmentsQuery = useSegments();
  const createMutation = useCreateSegment();
  const deleteMutation = useDeleteSegment();
  const previewMutation = usePreviewSegment();
  const [open, setOpen] = React.useState(false);
  const [name, setName] = React.useState('');
  const [description, setDescription] = React.useState('');
  const [conditionText, setConditionText] = React.useState(JSON.stringify(blankConditions, null, 2));

  async function handlePreview() {
    const conditions = JSON.parse(conditionText);
    await previewMutation.mutateAsync({ name, description, conditions });
  }

  async function handleCreate(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const conditions = JSON.parse(conditionText);
    await createMutation.mutateAsync({ name, description, conditions });
    setOpen(false);
    setName('');
    setDescription('');
    setConditionText(JSON.stringify(blankConditions, null, 2));
  }

  const segments = segmentsQuery.data ?? [];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Segments</h1>
          <p className="text-sm text-muted-foreground">Build and manage targeting rules for campaigns.</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              New segment
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create segment</DialogTitle>
              <DialogDescription>Define your audience rules and preview the estimated audience size.</DialogDescription>
            </DialogHeader>
            <form className="space-y-4" onSubmit={handleCreate}>
              <Input value={name} onChange={(event) => setName(event.target.value)} placeholder="High value customers" required />
              <Textarea value={description} onChange={(event) => setDescription(event.target.value)} placeholder="Optional description" />
              <Textarea value={conditionText} onChange={(event) => setConditionText(event.target.value)} className="font-mono text-xs" rows={8} required />
              {previewMutation.data ? (
                <Badge variant="secondary">Preview audience: {formatNumber(previewMutation.data.count ?? previewMutation.data.audience_count ?? previewMutation.data.estimated_count ?? 0)}</Badge>
              ) : null}
              <div className="flex gap-2">
                <Button type="button" variant="outline" onClick={handlePreview} disabled={previewMutation.isPending}>
                  {previewMutation.isPending ? 'Previewing…' : 'Preview audience'}
                </Button>
                <Button type="submit" disabled={createMutation.isPending}>
                  {createMutation.isPending ? 'Creating…' : 'Create segment'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <section className="grid gap-4 md:grid-cols-3">
        <Card className="crm-shadow">
          <CardHeader>
            <CardDescription>Total segments</CardDescription>
            <CardTitle className="text-3xl">{formatNumber(segments.length)}</CardTitle>
          </CardHeader>
        </Card>
        <Card className="crm-shadow md:col-span-2">
          <CardHeader>
            <CardDescription>Segment rule format</CardDescription>
            <CardTitle className="text-base">Field, operator, value groups are stored as JSON and sent directly to the backend.</CardTitle>
          </CardHeader>
        </Card>
      </section>

      <Card className="crm-shadow">
        <CardHeader>
          <CardTitle>All segments</CardTitle>
          <CardDescription>Conditions and audience counts are shown below.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Conditions</TableHead>
                <TableHead>Audience</TableHead>
                <TableHead />
              </TableRow>
            </TableHeader>
            <TableBody>
              {segments.map((segment: Segment) => (
                <TableRow key={segment.id}>
                  <TableCell className="font-medium">{segment.name}</TableCell>
                  <TableCell>{segment.description ?? '—'}</TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-2">
                      {(segment.conditions ?? []).length > 0
                        ? segment.conditions!.map((condition, index) => (
                            <Badge key={`${segment.id}-${index}`} variant="secondary">
                              {conditionSummary(condition)}
                            </Badge>
                          ))
                        : '—'}
                    </div>
                  </TableCell>
                  <TableCell>{formatNumber(segment.audience_count ?? segment.audienceCount ?? 0)}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" onClick={() => deleteMutation.mutate(segment.id)}>
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}