'use client';

import React, { useState, useEffect } from 'react';
import {
  Calculator,
  Phone,
  MessageSquare,
  Brain,
  ArrowRight,
  TrendingUp,
  Info,
  ChevronRight,
  IndianRupee,
  Users,
  Zap,
  Settings
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';

export function PricingCalculator() {
  const [calls, setCalls] = useState(10000);
  const [avgMinutes, setAvgMinutes] = useState(2);
  const [whatsappConvs, setWhatsappConvs] = useState(10000);
  const [users, setUsers] = useState(5000);

  const [costs, setCosts] = useState({
    voice: { min: 0, max: 0 },
    whatsapp: { min: 0, max: 0 },
    ai: { min: 0, max: 0 },
    total: { min: 0, max: 0 }
  });

  const [voiceRate, setVoiceRate] = useState(1.25);
  const [whatsappRate, setWhatsappRate] = useState(1.50);
  const [aiRate, setAiRate] = useState(4.00);
  const [showAdvanced, setShowAdvanced] = useState(false);

  useEffect(() => {
    const totalMinutes = calls * avgMinutes;
    
    // Voice: Using adjustable rate (assuming max rate for top end)
    const voiceMin = totalMinutes * (voiceRate * 0.8);
    const voiceMax = totalMinutes * voiceRate;

    // WhatsApp: Using adjustable rate
    const whatsappMin = whatsappConvs * (whatsappRate * 0.33);
    const whatsappMax = whatsappConvs * whatsappRate;

    // AI Brain: Using adjustable rate
    const aiMin = users * (aiRate * 0.75);
    const aiMax = users * aiRate;

    setCosts({
      voice: { min: voiceMin, max: voiceMax },
      whatsapp: { min: whatsappMin, max: whatsappMax },
      ai: { min: aiMin, max: aiMax },
      total: {
        min: voiceMin + whatsappMin + aiMin,
        max: voiceMax + whatsappMax + aiMax
      }
    });
  }, [calls, avgMinutes, whatsappConvs, users, voiceRate, whatsappRate, aiRate]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Input Section */}
      <div className="lg:col-span-1 space-y-6">
        <Card className="border-slate-200 shadow-sm overflow-hidden">
          <CardHeader className="bg-slate-50/50 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                <Calculator className="w-5 h-5" />
              </div>
              <CardTitle className="text-xl">Usage Parameters</CardTitle>
            </div>
            <CardDescription>Adjust the variables to estimate your cost.</CardDescription>
          </CardHeader>
          <CardContent className="p-6 space-y-6">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <Label htmlFor="calls" className="text-slate-700 font-medium flex items-center gap-2">
                  <Phone className="w-4 h-4 text-slate-400" />
                  Total Calls
                </Label>
                <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-100">
                  {calls.toLocaleString()} calls
                </Badge>
              </div>
              <Input
                id="calls"
                type="number"
                value={calls}
                onChange={(e) => setCalls(Number(e.target.value))}
                className="focus-visible:ring-blue-500"
              />

              <div className="flex justify-between items-center">
                <Label htmlFor="avgMinutes" className="text-slate-700 font-medium flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-slate-400" />
                  Avg. Call Duration
                </Label>
                <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-100">
                  {avgMinutes} mins
                </Badge>
              </div>
              <Input
                id="avgMinutes"
                type="number"
                step="0.5"
                value={avgMinutes}
                onChange={(e) => setAvgMinutes(Number(e.target.value))}
                className="focus-visible:ring-blue-500"
              />

              <div className="flex justify-between items-center pt-2">
                <Label htmlFor="whatsapp" className="text-slate-700 font-medium flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-slate-400" />
                  WhatsApp Conversations
                </Label>
                <Badge variant="outline" className="bg-green-50 text-green-700 border-green-100">
                  {whatsappConvs.toLocaleString()}
                </Badge>
              </div>
              <Input
                id="whatsapp"
                type="number"
                value={whatsappConvs}
                onChange={(e) => setWhatsappConvs(Number(e.target.value))}
                className="focus-visible:ring-blue-500"
              />

              <div className="flex justify-between items-center pt-2">
                <Label htmlFor="users" className="text-slate-700 font-medium flex items-center gap-2">
                  <Users className="w-4 h-4 text-slate-400" />
                  Platform Users
                </Label>
                <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-100">
                  {users.toLocaleString()}
                </Badge>
              </div>
              <Input
                id="users"
                type="number"
                value={users}
                onChange={(e) => setUsers(Number(e.target.value))}
                className="focus-visible:ring-blue-500"
              />

              <Separator className="my-4" />

              <Button 
                variant="outline" 
                size="sm" 
                className="w-full gap-2 border-slate-200 text-slate-600"
                onClick={() => setShowAdvanced(!showAdvanced)}
              >
                <Settings className="w-4 h-4" />
                {showAdvanced ? 'Hide Unit Costs' : 'Adjust Unit Costs'}
              </Button>

              {showAdvanced && (
                <div className="space-y-4 pt-2 animate-in slide-in-from-top-2 duration-200">
                  <div className="space-y-2">
                    <Label className="text-[10px] uppercase font-bold text-slate-400">Voice Rate (₹/min)</Label>
                    <Input 
                      type="number" 
                      step="0.05" 
                      value={voiceRate} 
                      onChange={(e) => setVoiceRate(Number(e.target.value))}
                      className="h-8 text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] uppercase font-bold text-slate-400">WhatsApp Rate (₹/conv)</Label>
                    <Input 
                      type="number" 
                      step="0.05" 
                      value={whatsappRate} 
                      onChange={(e) => setWhatsappRate(Number(e.target.value))}
                      className="h-8 text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] uppercase font-bold text-slate-400">AI Engine Rate (₹/user)</Label>
                    <Input 
                      type="number" 
                      step="0.1" 
                      value={aiRate} 
                      onChange={(e) => setAiRate(Number(e.target.value))}
                      className="h-8 text-sm"
                    />
                  </div>
                </div>
              )}
            </div>
          </CardContent>
          <CardFooter className="bg-slate-50/30 border-t border-slate-100 p-4">
            <div className="flex items-start gap-2 text-[11px] text-slate-500">
              <Info className="w-3 h-3 mt-0.5 shrink-0" />
              <p>Estimates based on current token pricing and telephony provider rates. Actual costs may vary based on exact LLM usage.</p>
            </div>
          </CardFooter>
        </Card>
      </div>

      {/* Results Section */}
      <div className="lg:col-span-2 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="border-slate-200 shadow-sm hover:border-blue-200 transition-colors">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-slate-500 flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  Voice AI Module
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">
                {formatCurrency(costs.voice.min)} - {formatCurrency(costs.voice.max)}
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Covers {(calls * avgMinutes).toLocaleString()} minutes of processing
              </p>
            </CardContent>
          </Card>

          <Card className="border-slate-200 shadow-sm hover:border-green-200 transition-colors">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-slate-500 flex items-center gap-2">
                  <MessageSquare className="w-4 h-4" />
                  WhatsApp AI Module
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">
                {formatCurrency(costs.whatsapp.min)} - {formatCurrency(costs.whatsapp.max)}
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Covers Meta API conversation charges
              </p>
            </CardContent>
          </Card>

          <Card className="border-slate-200 shadow-sm md:col-span-2 hover:border-purple-200 transition-colors">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-slate-500 flex items-center gap-2">
                  <Brain className="w-4 h-4" />
                  AI Processing Engine (Brain)
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="text-2xl font-bold text-slate-900">
                  {formatCurrency(costs.ai.min)} - {formatCurrency(costs.ai.max)}
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  LLM tokens, logic processing, and routing
                </p>
              </div>
              <div className="flex gap-2">
                <div className="text-right">
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Input Range</p>
                  <p className="text-sm font-semibold">{users.toLocaleString()} Users</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Total Estimate Card */}
        <Card className="bg-slate-900 text-white border-none shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full -mr-32 -mt-32 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-500/10 rounded-full -ml-24 -mb-24 blur-3xl" />

          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-blue-400 flex items-center gap-2">
                  <IndianRupee className="w-5 h-5" />
                  Total Estimated Cost
                </CardTitle>
                <CardDescription className="text-slate-400 mt-1">
                  Comprehensive budget for all AI operations
                </CardDescription>
              </div>
              <div className="p-3 bg-blue-500/20 rounded-xl border border-blue-500/30">
                <Zap className="w-6 h-6 text-blue-400 animate-pulse" />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center justify-center py-6">
              <div className="text-5xl md:text-6xl font-black tracking-tight text-white mb-2">
                {formatCurrency(costs.total.min)} <span className="text-slate-500 text-2xl font-medium">–</span> {formatCurrency(costs.total.max)}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
