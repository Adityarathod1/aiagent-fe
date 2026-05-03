import React from 'react';
import { PricingCalculator } from '@/components/pricing-calculator';
import {
  Calculator,
  HelpCircle,
  Download,
  Share2,
} from 'lucide-react';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function PricingPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-slate-500 mb-2">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="/admin/dashboard">Admin</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>Pricing Calculator</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">ROI & Cost Calculator</h1>
          <p className="text-slate-500 mt-1 max-w-2xl">
            Estimate your operational costs for the AI-driven government complaint management system based on projected usage volumes.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <PricingCalculator />
    </div>
  );
}
