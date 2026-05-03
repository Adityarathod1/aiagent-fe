'use client';

import React, { useActionState } from 'react';
import { login } from '@/app/actions/auth';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { HelpCircle } from 'lucide-react';
import Image from 'next/image';

export default function LoginPage() {
  const [state, formAction, isPending] = useActionState(login, null);

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 relative overflow-hidden font-sans">
      {/* Background aesthetics */}
      <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-blue-50 to-slate-50 -z-10" />
      <div className="absolute top-20 right-20 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-pulse" />
      <div className="absolute bottom-20 left-20 w-72 h-72 bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-pulse" />

      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl shadow-slate-200/50 p-10 border border-slate-100 z-10">

        {/* Header styling matching the admin header slightly */}
        <div className="flex flex-col items-center mb-10">
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Admin Login</h1>
        </div>

        <form action={formAction} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="username" className="text-sm font-semibold text-slate-700">Username</Label>
            <Input
              id="username"
              name="username"
              placeholder="Enter your username"
              required
              className="h-12 bg-slate-50 border-slate-200 focus:bg-white focus-visible:ring-blue-500 transition-all rounded-xl"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="password" className="text-sm font-semibold text-slate-700">Password</Label>
            </div>
            <Input
              id="password"
              name="password"
              type="password"
              placeholder="Enter your password"
              required
              className="h-12 bg-slate-50 border-slate-200 focus:bg-white focus-visible:ring-blue-500 transition-all rounded-xl"
            />
          </div>

          {state?.error && (
            <div className="p-3 bg-red-50 text-red-600 border border-red-100 rounded-xl text-sm font-medium flex items-center gap-2">
              <HelpCircle className="w-4 h-4" />
              {state.error}
            </div>
          )}

          <Button
            type="submit"
            disabled={isPending}
            className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold shadow-lg shadow-blue-600/20 transition-all active:scale-[0.98]"
          >
            {isPending ? 'Authenticating...' : 'Sign In'}
          </Button>
        </form>

      </div>
    </div>
  );
}
