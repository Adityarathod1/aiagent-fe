'use client';

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Zap, ShieldCheck, BrainCircuit, Bot, MessageSquareText, Settings2 } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function AISettingsPage() {
  return (
    <div className="space-y-8 pb-10">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 flex items-center gap-3">
          AI Brain Configuration
          <Badge className="bg-amber-500 hover:bg-amber-600">Pro Feature</Badge>
        </h1>
        <p className="text-slate-500 max-w-2xl">
          Fine-tune machine learning models responsible for complaint categorization, urgency detection, and automated citizen responses.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2 space-y-6">
          <Card className="border-slate-200/60 shadow-sm">
            <CardHeader className="flex flex-row items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
                <BrainCircuit className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <CardTitle>Autonomous Categorization</CardTitle>
                <CardDescription>Automatically map incoming complaints to relevant departments.</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-100">
                <div className="space-y-0.5">
                  <p className="text-sm font-bold text-slate-900">Auto-Assignment</p>
                  <p className="text-xs text-slate-500">Enable AI to instantly assign tickets to officers below 80% workload.</p>
                </div>
                <div className="w-11 h-6 bg-blue-600 rounded-full flex items-center px-1 transition-all">
                  <div className="w-4 h-4 bg-white rounded-full ml-auto shadow-sm" />
                </div>
              </div>

              <div className="grid gap-4">
                <div className="space-y-2">
                  <Label className="text-sm font-bold">Confidence Threshold (%)</Label>
                  <Input type="range" className="w-full accent-blue-600" />
                  <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    <span>Cautious (95%)</span>
                    <span>Aggressive (70%)</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200/60 shadow-sm">
            <CardHeader className="flex flex-row items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600">
                <Zap className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <CardTitle>Urgency Ranking (Priority AI)</CardTitle>
                <CardDescription>NLP-based sentiment and urgency score generation.</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
               <div className="p-4 border border-blue-100 bg-blue-50/30 rounded-lg flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-blue-600 shrink-0" />
                  <p className="text-xs text-blue-800 leading-relaxed">
                    <strong>AI Safety Protocol:</strong> All critical tags (Score {'>'} 90) must be manually reviewed by a Super Admin within 30 minutes of generation to prevent false alarms.
                  </p>
               </div>
               
               <div className="space-y-2">
                  <Label className="text-sm font-bold">Keyword Overrides</Label>
                  <div className="flex flex-wrap gap-2">
                    {['Flood', 'Accident', 'Fire', 'Emergency', 'Injury'].map(tag => (
                      <Badge key={tag} className="bg-white text-slate-600 border border-slate-200 hover:bg-slate-50">
                        {tag} <span className="ml-1 text-rose-500 font-bold">+25 pts</span>
                      </Badge>
                    ))}
                    <Button variant="ghost" className="h-6 px-2 text-[10px] font-bold uppercase underline">+ Add Override</Button>
                  </div>
               </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200/60 shadow-sm">
            <CardHeader className="flex flex-row items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600">
                <MessageSquareText className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <CardTitle>Auto-Generated Responses</CardTitle>
                <CardDescription>Policy-aware drafts for citizen interaction.</CardDescription>
              </div>
            </CardHeader>
            <CardContent>
               <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border border-slate-100 rounded-lg">
                    <div className="space-y-0.5">
                      <p className="text-sm font-bold text-slate-900">Style Consistency</p>
                      <p className="text-xs text-slate-500">Tone of voice for automated emails.</p>
                    </div>
                    <Badge variant="outline" className="text-blue-600 border-blue-200 bg-blue-50">Professional/Formal</Badge>
                  </div>
               </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border-slate-200/60 shadow-sm bg-slate-900 text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 blur-3xl -z-0" />
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Bot className="w-5 h-5 text-blue-400" />
                Model Version
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest mb-1">Current Engine</p>
                <p className="text-xl font-black">Gemini 1.5 Pro</p>
                <Badge className="mt-2 bg-emerald-500">Optimized</Badge>
              </div>
              <Separator className="bg-slate-800" />
              <div className="space-y-3">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400 font-medium">Uptime</span>
                  <span className="font-bold">99.98%</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400 font-medium">Latency</span>
                  <span className="font-bold">120ms</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400 font-medium">Accuracy</span>
                  <span className="font-bold text-blue-400">94.5%</span>
                </div>
              </div>
              <Button className="w-full bg-blue-600 hover:bg-blue-700 font-bold h-10 shadow-lg shadow-blue-900/40">
                Run Model Diagnostics
              </Button>
            </CardContent>
          </Card>

          <Card className="border-slate-200/60 shadow-sm">
            <CardHeader>
               <div className="flex items-center gap-2">
                 <Settings2 className="w-4 h-4 text-slate-400" />
                 <CardTitle className="text-sm uppercase tracking-widest text-slate-500">Usage Quota</CardTitle>
               </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <span>API Calls</span>
                  <span>14.2k / 50k</span>
                </div>
                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                   <div className="h-full bg-blue-500 w-[28%]" />
                </div>
              </div>
              <p className="text-[10px] text-slate-400 leading-normal">
                Resets on May 1st, 2026. Data usage subject to local state storage limits.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
