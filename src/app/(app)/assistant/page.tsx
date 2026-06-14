'use client';

import * as React from 'react';
import { useConversation, useConversations, useCreateConversation, useSendConversationMessage } from '@/hooks/use-assistant';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { cn, formatDate } from '@/lib/utils';
import type { Conversation } from '@/types/assistant';

export default function AssistantPage() {
  const conversationsQuery = useConversations();
  const [activeConversationId, setActiveConversationId] = React.useState('');
  const activeConversationQuery = useConversation(activeConversationId);
  const createConversationMutation = useCreateConversation();
  const sendMessageMutation = useSendConversationMessage(activeConversationId);
  const [draft, setDraft] = React.useState('');
  const [starter, setStarter] = React.useState('Summarize my best customer segment and suggest a campaign idea.');

  React.useEffect(() => {
    if (!activeConversationId && conversationsQuery.data?.[0]?.id) {
      setActiveConversationId(conversationsQuery.data[0].id);
    }
  }, [activeConversationId, conversationsQuery.data]);

  async function startConversation() {
    const conversation = await createConversationMutation.mutateAsync(starter);
    setActiveConversationId(conversation.id);
    setDraft('');
  }

  async function sendMessage() {
    if (!activeConversationId || !draft.trim()) return;
    await sendMessageMutation.mutateAsync(draft);
    setDraft('');
  }

  const messages = activeConversationQuery.data?.messages ?? [];

  return (
    <div className="grid gap-6 xl:grid-cols-[320px_minmax(0,1fr)]">
      <Card className="crm-shadow">
        <CardHeader>
          <CardTitle>Conversations</CardTitle>
          <CardDescription>Start a new assistant thread or continue one already stored by the backend.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input value={starter} onChange={(event) => setStarter(event.target.value)} placeholder="Start a new conversation" />
          <Button className="w-full" onClick={startConversation} disabled={createConversationMutation.isPending}>
            {createConversationMutation.isPending ? 'Starting…' : 'Start conversation'}
          </Button>
          <Separator />
          <div className="space-y-2">
            {(conversationsQuery.data ?? []).map((conversation: Conversation) => (
              <button
                key={conversation.id}
                onClick={() => setActiveConversationId(conversation.id)}
                className={cn(
                  'w-full rounded-2xl border px-4 py-3 text-left transition-colors',
                  activeConversationId === conversation.id ? 'border-primary bg-primary/5' : 'hover:bg-muted/60',
                )}
              >
                <p className="font-medium">{conversation.title ?? conversation.id}</p>
                <p className="text-xs text-muted-foreground">{formatDate(conversation.updated_at ?? conversation.created_at)}</p>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="crm-shadow min-h-[70vh]">
        <CardHeader>
          <CardTitle>ChatGPT-style assistant</CardTitle>
          <CardDescription>Messages, tool calls, and responses are rendered from the backend conversation stream.</CardDescription>
        </CardHeader>
        <CardContent className="flex min-h-[60vh] flex-col gap-4">
          <div className="flex-1 space-y-4 overflow-auto rounded-2xl border bg-muted/20 p-4">
            {messages.length === 0 ? (
              <div className="grid h-full place-items-center text-sm text-muted-foreground">Start a conversation to see assistant output here.</div>
            ) : (
              messages.map((message, index) => {
                const role = message.role ?? 'assistant';
                const toolCalls = message.tool_calls ?? message.toolCalls ?? [];

                return (
                  <div key={message.id ?? `${role}-${index}`} className={cn('flex flex-col gap-2', role === 'user' ? 'items-end' : 'items-start')}>
                    <div className={cn('max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6 shadow-sm', role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-card text-card-foreground')}>
                      {message.content ?? 'No message content.'}
                    </div>
                    {toolCalls.length > 0 ? (
                      <div className="w-full max-w-[90%] space-y-2 rounded-2xl border bg-background p-3 text-xs text-muted-foreground">
                        <p className="font-medium text-foreground">Tool calls</p>
                        {toolCalls.map((toolCall, toolIndex) => (
                          <div key={toolCall.id ?? `${toolCall.name ?? 'tool'}-${toolIndex}`} className="rounded-xl bg-muted/60 p-3">
                            <p className="font-medium text-foreground">{toolCall.name ?? 'tool'}</p>
                            <p>status: {toolCall.status ?? 'completed'}</p>
                            <pre className="mt-2 overflow-auto whitespace-pre-wrap break-words rounded-lg bg-slate-950 p-3 text-[11px] text-slate-100">
                              {JSON.stringify(toolCall.arguments ?? toolCall.result ?? {}, null, 2)}
                            </pre>
                          </div>
                        ))}
                      </div>
                    ) : null}
                  </div>
                );
              })
            )}
          </div>

          <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
            <Input value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Ask the assistant to build, segment, or launch campaigns" />
            <Button onClick={sendMessage} disabled={!activeConversationId || sendMessageMutation.isPending}>
              {sendMessageMutation.isPending ? 'Sending…' : 'Send'}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}