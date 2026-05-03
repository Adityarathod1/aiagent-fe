'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  FileText,
  Building2,
  Users,
  History,
  Settings,
  ChevronRight,
  ShieldCheck,
  Zap,
  Calculator
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { logout } from '@/app/actions/auth';

const navItems = [
  { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
  { name: 'Complaints', href: '/admin/complaints', icon: FileText },
  { name: 'Departments', href: '/admin/departments', icon: Building2 },
  { name: 'Users & Roles', href: '/admin/users', icon: Users },
  { name: 'Audit Logs', href: '/admin/audit-logs', icon: History },
];

const configItems = [
  { name: 'AI Settings', href: '/admin/ai-settings', icon: Zap },
  { name: 'System Settings', href: '/admin/settings', icon: Settings },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <div className="flex flex-col h-full bg-slate-900 text-slate-300 border-r border-slate-800 w-64">
      <div className="p-6 flex items-center gap-3">
        <div>
          <p className="text-[18px] tracking-widest text-slate-500 font-semibold mt-1">Complaint Sentinel</p>
        </div>
      </div>

      <div className="flex-1 px-4 space-y-1 mt-4 overflow-y-auto">
        <div>
          <p className="px-2 text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-2">Main Menu</p>
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link key={item.name} href={item.href} passHref>
                <Button
                  variant="ghost"
                  className={cn(
                    "w-full justify-start gap-3 px-3 py-6 h-10 transition-all duration-200",
                    isActive
                      ? "bg-blue-600/15 text-blue-400 hover:bg-blue-600/25 hover:text-blue-300"
                      : "text-slate-400 hover:bg-slate-800/80 hover:text-slate-100"
                  )}
                >
                  <item.icon className={cn("w-5 h-5 transition-colors", isActive ? "text-blue-400" : "text-slate-500 group-hover/button:text-slate-300")} />
                  <span className="font-medium">{item.name}</span>
                  {isActive && <ChevronRight className="w-4 h-4 ml-auto" />}
                </Button>
              </Link>
            );
          })}
        </div>

        <div className="pt-6">
          <p className="px-2 text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-2">Configuration</p>
          {configItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link key={item.name} href={item.href} passHref>
                <Button
                  variant="ghost"
                  className={cn(
                    "w-full justify-start gap-3 px-3 py-6 h-10 transition-all duration-200",
                    isActive
                      ? "bg-blue-600/15 text-blue-400 hover:bg-blue-600/25 hover:text-blue-300"
                      : "text-slate-400 hover:bg-slate-800/80 hover:text-slate-100"
                  )}
                >
                  <item.icon className={cn("w-5 h-5 transition-colors", isActive ? "text-blue-400" : "text-slate-500 group-hover/button:text-slate-300")} />
                  <span className="font-medium">{item.name}</span>
                  {isActive && <ChevronRight className="w-4 h-4 ml-auto" />}
                </Button>
              </Link>
            );
          })}
        </div>
      </div>

      <div className="p-4 mt-auto shrink-0">
        <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
          <div className="flex items-center gap-3 mb-3">
            <div className="h-8 w-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs font-bold">
              AR
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-semibold text-white truncate">Aditya Rathod</p>
              <p className="text-xs text-slate-500 truncate">Super Admin</p>
            </div>
          </div>
          <form action={logout}>
            <Button type="submit" variant="outline" className="w-full text-xs h-8 border-slate-700 hover:bg-slate-700/50 text-slate-400 hover:text-slate-100 transition-colors">
              Sign Out
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
