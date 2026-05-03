'use client';

import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  Cell,
  PieChart,
  Pie
} from 'recharts';
import { 
  TrendingUp, 
  AlertCircle, 
  CheckCircle2, 
  Clock, 
  ArrowUpRight, 
  MoreVertical,
  Activity,
  Filter
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MOCK_STATS, MOCK_COMPLAINTS, MOCK_AUDIT_LOGS } from '@/lib/mock-data';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { FormattedDateTime } from '@/components/formatted-date-time';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'];

export default function DashboardPage() {
  const pieData = [
    { name: 'Resolved', value: MOCK_STATS.resolved },
    { name: 'In Progress', value: MOCK_STATS.inProgress },
    { name: 'Pending', value: MOCK_STATS.pending },
    { name: 'Overdue', value: MOCK_STATS.overdue },
  ];

  return (
    <div className="space-y-8 pb-10">
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Dashboard</h1>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2">
              <Filter className="w-4 h-4" />
              Filter
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700">Export Report</Button>
          </div>
        </div>
        <p className="text-slate-500 max-w-2xl">
          Welcome back, Admin. Here is an overview of the complaint management system and departmental performance.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-slate-200/60 shadow-sm border-l-4 border-l-blue-500">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-slate-500 uppercase tracking-wider">Total Complaints</CardTitle>
            <TrendingUp className="w-4 h-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{MOCK_STATS.total}</div>
            <p className="text-xs text-slate-400 mt-1 flex items-center gap-1">
              <ArrowUpRight className="w-3 h-3 text-emerald-500" />
              <span className="text-emerald-500 font-medium">+12%</span> from last week
            </p>
          </CardContent>
        </Card>
        <Card className="border-slate-200/60 shadow-sm border-l-4 border-l-amber-500">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-slate-500 uppercase tracking-wider">Pending</CardTitle>
            <Clock className="w-4 h-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{MOCK_STATS.pending}</div>
            <p className="text-xs text-slate-400 mt-1">
              Requires immediate attention
            </p>
          </CardContent>
        </Card>
        <Card className="border-slate-200/60 shadow-sm border-l-4 border-l-emerald-500">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-slate-500 uppercase tracking-wider">Resolved</CardTitle>
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{MOCK_STATS.resolved}</div>
            <p className="text-xs text-slate-400 mt-1">
              Resolution rate: <span className="text-emerald-500 font-medium">84.2%</span>
            </p>
          </CardContent>
        </Card>
        <Card className="border-slate-200/60 shadow-sm border-l-4 border-l-rose-500">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-slate-500 uppercase tracking-wider">Overdue</CardTitle>
            <AlertCircle className="w-4 h-4 text-rose-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{MOCK_STATS.overdue}</div>
            <p className="text-xs text-slate-400 mt-1">
              Status critical
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-7">
        {/* Weekly Trends Line Chart */}
        <Card className="md:col-span-4 border-slate-200/60 shadow-sm">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg">Complaint Inflow</CardTitle>
                <CardDescription>Daily volume trends over the last 7 days</CardDescription>
              </div>
              <Button variant="ghost" size="icon"><MoreVertical className="w-4 h-4" /></Button>
            </div>
          </CardHeader>
          <CardContent className="h-[300px] w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={MOCK_STATS.weeklyTrends}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="day" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#64748b', fontSize: 12 }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#64748b', fontSize: 12 }}
                />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="count" 
                  stroke="#3b82f6" 
                  strokeWidth={3} 
                  dot={{ r: 4, fill: '#3b82f6', strokeWidth: 2, stroke: '#fff' }}
                  activeDot={{ r: 6, strokeWidth: 0 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Status Distribution Pie Chart */}
        <Card className="md:col-span-3 border-slate-200/60 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg">Status Distribution</CardTitle>
            <CardDescription>Overall breakdown of all cases</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px] w-full flex items-center justify-center">
             <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
          <div className="px-6 pb-6 pt-2 flex items-center justify-center gap-4 flex-wrap">
            {pieData.map((item, i) => (
              <div key={item.name} className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                <span className="text-xs font-medium text-slate-500">{item.name} ({item.value})</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
         {/* Department Performance Bar Chart */}
         <Card className="border-slate-200/60 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg">Departmental Overview</CardTitle>
            <CardDescription>Resolution performance by primary department</CardDescription>
          </CardHeader>
          <CardContent className="h-[350px] w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MOCK_STATS.departmentPerformance} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f1f5f9" />
                <XAxis type="number" hide />
                <YAxis 
                  dataKey="name" 
                  type="category" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#1e293b', fontSize: 13, fontWeight: 500 }}
                  width={100}
                />
                <Tooltip />
                <Bar 
                  dataKey="resolved" 
                  name="Resolved" 
                  fill="#3b82f6" 
                  radius={[0, 4, 4, 0]} 
                  barSize={12}
                />
                <Bar 
                  dataKey="pending" 
                  name="Pending" 
                  fill="#facc15" 
                  radius={[0, 4, 4, 0]} 
                  barSize={12}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Priority Activity Feed */}
        <Card className="border-slate-200/60 shadow-sm overflow-hidden">
          <CardHeader className="bg-slate-50/50 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-blue-500" />
              <CardTitle className="text-lg">Critical Activity Feed</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-slate-100">
              {MOCK_COMPLAINTS.filter(c => c.priority === 'HIGH' || c.priority === 'CRITICAL').map((complaint) => (
                <div key={complaint.id} className="p-4 hover:bg-slate-50/50 transition-colors flex items-start gap-4">
                  <div className={cn(
                    "mt-1 w-2 h-2 rounded-full shrink-0",
                    complaint.priority === 'CRITICAL' ? "bg-rose-500 animate-pulse" : "bg-amber-500"
                  )} />
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold text-slate-900">{complaint.title}</p>
                      <Badge variant="outline" className="text-[10px] uppercase font-bold text-slate-400">
                        {complaint.id}
                      </Badge>
                    </div>
                    <p className="text-xs text-slate-500 line-clamp-1">{complaint.description}</p>
                    <div className="flex items-center gap-4 pt-1">
                      <span className="text-[10px] text-slate-400 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <FormattedDateTime date={complaint.createdAt} mode="time" />
                      </span>
                      <span className="text-[10px] text-blue-600 font-bold bg-blue-50 px-1.5 py-0.5 rounded">
                        Score: {complaint.aiUrgencyScore}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="p-4 bg-slate-50/30 text-center">
              <Button variant="link" className="text-xs font-bold text-blue-600 hover:text-blue-700">
                View All Priority Tasks
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <Separator className="bg-slate-200/60" />

      {/* Audit Highlights */}
      <div className="grid gap-6">
        <h2 className="text-xl font-bold text-slate-900">System Logs & Updates</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {MOCK_AUDIT_LOGS.slice(0, 3).map((log) => (
            <div key={log.id} className="bg-white border border-slate-200/60 rounded-xl p-4 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center">
                  <Activity className="w-4 h-4 text-slate-500" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900 leading-none">{log.performedById}</p>
                  <p className="text-[10px] text-slate-400 font-semibold uppercase mt-1 tracking-tight">{log.performedByRole}</p>
                </div>
              </div>
              <p className="text-sm text-slate-600 font-medium mb-4">{log.action}</p>
              <div className="flex items-center justify-between text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                <FormattedDateTime date={log.timestamp} mode="date" />
                <FormattedDateTime date={log.timestamp} mode="time" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
