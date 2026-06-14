'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { useLogin } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

export default function LoginPage() {
  const router = useRouter();
  const loginMutation = useLogin();
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');

  React.useEffect(() => {
    const token = typeof window !== 'undefined' ? window.localStorage.getItem('xeno_crm_token') : null;
    if (token) {
      router.replace('/dashboard');
    }
  }, [router]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = await loginMutation.mutateAsync({ email, password });
    const token = result.token ?? result.access_token;
    if (token) {
      router.replace('/dashboard');
    }
  }

  return (
    <div className="grid min-h-screen place-items-center px-4 py-12">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.18),_transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(20,184,166,0.18),_transparent_32%)]" />
      <Card className="w-full max-w-md crm-shadow animate-fade-in-up">
        <CardHeader className="space-y-2">
          <CardDescription>CRM Assignment</CardDescription>
          <CardTitle className="text-3xl">Sign in</CardTitle>
          <p className="text-sm text-muted-foreground">Use your backend credentials to access dashboard, segments, campaigns, and AI assistant.</p>
        </CardHeader>
        <CardContent>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <label className="text-sm font-medium">Email</label>
              <Input value={email} onChange={(event) => setEmail(event.target.value)} type="email" placeholder="name@company.com" required />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Password</label>
              <Input value={password} onChange={(event) => setPassword(event.target.value)} type="password" placeholder="••••••••" required />
            </div>
            {loginMutation.isError ? <p className="text-sm text-destructive">Unable to sign in. Check your backend credentials.</p> : null}
            <Button className="w-full" type="submit" disabled={loginMutation.isPending}>
              {loginMutation.isPending ? 'Signing in…' : 'Sign in'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
