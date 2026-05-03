'use client';

import React, { useState, useEffect } from 'react';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { User as UserIcon, Laptop, Database, ShieldAlert, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { FormattedDateTime } from '@/components/formatted-date-time';
import { getAuditLogs, AuditLog } from '@/app/actions/audit-logs';
import { getUsers } from '@/app/actions/users';
import { User } from '@/types';

export default function AuditLogsPage() {
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      const [logsData, usersData] = await Promise.all([
        getAuditLogs(),
        getUsers()
      ]);
      setLogs(logsData);
      setUsers(usersData);
      setIsLoading(false);
    }
    loadData();
  }, []);

  const cn = (...args: any[]) => args.filter(Boolean).join(' ');

  const getIcon = (type: string) => {
    switch (type) {
      case 'COMPLAINT': return <Laptop className="w-4 h-4 text-blue-500" />;
      case 'DEPARTMENT': return <Database className="w-4 h-4 text-emerald-500" />;
      case 'USER': return <UserIcon className="w-4 h-4 text-amber-500" />;
      default: return <ShieldAlert className="w-4 h-4 text-slate-400" />;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Audit Compliance Logs</h1>
        <p className="text-sm text-slate-500">Transparent record of all administrative actions and system events.</p>
      </div>

      <Card className="border-slate-200/60 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 bg-slate-50/50">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input 
              placeholder="Search logs by user or action..." 
              className="pl-10 h-10 border-slate-200 focus-visible:ring-blue-500 bg-white"
            />
          </div>
        </div>
        <Table>
          <TableHeader className="bg-slate-50">
            <TableRow>
              <TableHead className="font-bold text-slate-600">Timestamp</TableHead>
              <TableHead className="font-bold text-slate-600">User</TableHead>
              <TableHead className="font-bold text-slate-600">Action</TableHead>
              <TableHead className="font-bold text-slate-600">Target Type</TableHead>
              <TableHead className="font-bold text-slate-600 text-right">Entity ID</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-8 text-slate-500">
                  Loading logs...
                </TableCell>
              </TableRow>
            ) : logs.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-8 text-slate-500">
                  No audit logs found.
                </TableCell>
              </TableRow>
            ) : logs.map((log) => (
              <TableRow key={log.id} className="hover:bg-slate-50/50 transition-colors">
                <TableCell className="text-xs font-medium text-slate-500">
                  <FormattedDateTime date={log.timestamp} />
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <div className={cn(
                      "w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold",
                      log.performedById === 'SYSTEM' ? "bg-blue-100 text-blue-600 border border-blue-200" : "bg-slate-100 text-slate-700"
                    )}>
                       {log.performedById === 'SYSTEM' ? 'AI' : (users.find(u => u.id === log.performedById)?.name?.charAt(0) || '?')}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        {log.performedById === 'SYSTEM' ? 'GovAI Voice Bot' : (users.find(u => u.id === log.performedById)?.name || log.performedById)}
                      </p>
                      <p className="text-[10px] text-slate-400 uppercase font-bold tracking-tighter">
                        {log.performedById === 'SYSTEM' ? 'AUTOMATED SYSTEM' : log.performedByRole}
                      </p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <p className="text-sm font-semibold text-slate-700">{log.action}</p>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <span className="text-slate-400">{getIcon(log.targetType)}</span>
                    <Badge variant="outline" className="text-[10px] font-bold uppercase py-0 px-1 border-slate-200">
                       {log.targetType}
                    </Badge>
                  </div>
                </TableCell>
                <TableCell className="text-right font-mono text-xs font-bold text-slate-400">
                  {log.targetId}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
