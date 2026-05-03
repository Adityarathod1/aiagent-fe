'use client';

import React, { useState, useEffect } from 'react';
import { getComplaints, createComplaint, updateComplaint, deleteComplaint } from '@/app/actions/complaints';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import {
  Search,
  Filter,
  MoreHorizontal,
  Eye,
  UserPlus,
  CheckCircle,
  XCircle,
  AlertTriangle,
  ArrowUpDown
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MOCK_COMPLAINTS } from '@/lib/mock-data';
import { cn } from '@/lib/utils';
import { Complaint, Priority, Status, Department, User } from '@/types';
import { Card } from '@/components/ui/card';
import { FormattedDateTime } from '@/components/formatted-date-time';
import { ComplaintForm } from '@/components/complaint-form';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';

export default function ComplaintsPage() {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingComplaint, setEditingComplaint] = useState<Complaint | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);

  // Filter states
  const [statusFilter, setStatusFilter] = useState<Status | 'ALL'>('ALL');
  const [priorityFilter, setPriorityFilter] = useState<Priority | 'ALL'>('ALL');
  const [departmentFilter, setDepartmentFilter] = useState<string | 'ALL'>('ALL');

  useEffect(() => {
    async function loadData() {
      try {
        const [compData, usersData, deptsData] = await Promise.all([
          getComplaints(),
          import('@/app/actions/users').then(m => m.getUsers()),
          import('@/app/actions/departments').then(m => m.getDepartments())
        ]);
        setComplaints(compData.length > 0 ? compData : MOCK_COMPLAINTS);
        setUsers(usersData);
        setDepartments(deptsData);
      } catch (error) {
        toast.error('Failed to load data');
        setComplaints(MOCK_COMPLAINTS);
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, []);

  const handleCreate = () => {
    setEditingComplaint(null);
    setIsFormOpen(true);
  };

  const handleEdit = (complaint: Complaint) => {
    setEditingComplaint(complaint);
    setIsFormOpen(true);
  };

  const handleFormSubmit = async (data: any) => {
    setIsLoading(true);

    // Automatically assign to head of department if not explicitly assigned
    if (!data.assignedOfficerId || data.assignedOfficerId === "") {
      const dept = departments.find(d => d.id === data.departmentId);
      if (dept && dept.headOfficerId) {
        data.assignedOfficerId = dept.headOfficerId;
      }
    }

    try {
      if (editingComplaint) {
        await updateComplaint(editingComplaint.id, data);
        toast.success('Complaint updated successfully!');
      } else {
        await createComplaint(data);
        toast.success('Complaint created successfully!');
      }

      // Reload data
      const compData = await getComplaints();
      setComplaints(compData.length > 0 ? compData : MOCK_COMPLAINTS);
    } catch (error) {
      toast.error('Operation failed');
    } finally {
      setIsLoading(false);
      setIsFormOpen(false);
      setEditingComplaint(null);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this complaint?')) {
      setIsLoading(true);
      try {
        await deleteComplaint(id);
        toast.success('Complaint deleted successfully!');

        // Reload data
        const compData = await getComplaints();
        setComplaints(compData.length > 0 ? compData : MOCK_COMPLAINTS);
      } catch (error) {
        toast.error('Deletion failed');
      } finally {
        setIsLoading(false);
      }
    }
  };

  const getPriorityColor = (priority: Priority) => {
    switch (priority) {
      case 'CRITICAL': return 'bg-rose-100 text-rose-700 border-rose-200';
      case 'HIGH': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'MEDIUM': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'LOW': return 'bg-slate-100 text-slate-700 border-slate-200';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  const getStatusBadge = (status: Status) => {
    switch (status) {
      case 'RESOLVED': return <Badge className="bg-emerald-500 hover:bg-emerald-600">Resolved</Badge>;
      case 'IN_PROGRESS': return <Badge className="bg-blue-500 hover:bg-blue-600 font-semibold tracking-tight">Active</Badge>;
      case 'PENDING': return <Badge variant="secondary" className="bg-slate-200 text-slate-700 font-semibold tracking-tight">Idle</Badge>;
      case 'REJECTED': return <Badge variant="destructive">Rejected</Badge>;
      default: return <Badge>{status}</Badge>;
    }
  };

  const getDeptName = (id: string) => departments.find(d => d.id === id)?.name || id;

  const filteredComplaints = complaints.filter(c => {
    const matchesSearch = c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'ALL' || c.status === statusFilter;
    const matchesPriority = priorityFilter === 'ALL' || c.priority === priorityFilter;
    const matchesDepartment = departmentFilter === 'ALL' || c.departmentId === departmentFilter;

    return matchesSearch && matchesStatus && matchesPriority && matchesDepartment;
  });

  const clearFilters = () => {
    setStatusFilter('ALL');
    setPriorityFilter('ALL');
    setDepartmentFilter('ALL');
    setSearchTerm('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Complaints Repository</h1>
          <p className="text-sm text-slate-500">Manage and oversee all citizen-reported issues across departments.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button className="bg-blue-600 hover:bg-blue-700 font-bold" onClick={handleCreate}>New Complaint</Button>
        </div>
      </div>

      <Card className="border-slate-200/60 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex flex-wrap items-center justify-between gap-4">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input
              placeholder="Search by Title or Complaint ID..."
              className="pl-10 h-10 border-slate-200 focus-visible:ring-blue-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            {(statusFilter !== 'ALL' || priorityFilter !== 'ALL' || departmentFilter !== 'ALL') && (
              <Button
                variant="ghost"
                size="sm"
                className="text-xs text-rose-600 hover:text-rose-700 font-bold"
                onClick={clearFilters}
              >
                Clear All
              </Button>
            )}
            <DropdownMenu>
              <DropdownMenuTrigger render={
                <Button variant="ghost" className="text-slate-500 text-sm font-semibold gap-2 border border-slate-200 bg-white px-4 h-10">
                  <Filter className="w-4 h-4" />
                  Advanced Filters
                  {(statusFilter !== 'ALL' || priorityFilter !== 'ALL' || departmentFilter !== 'ALL') && (
                    <Badge className="ml-1 px-1.5 py-0 h-4 bg-blue-500 text-[10px]">
                      Active
                    </Badge>
                  )}
                </Button>
              } />
              <DropdownMenuContent align="end" className="w-64 p-2">
                <div className="space-y-4">
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2 px-2">Status</p>
                    <div className="grid grid-cols-2 gap-1 px-1">
                      {['ALL', 'PENDING', 'IN_PROGRESS', 'RESOLVED', 'REJECTED'].map((s) => (
                        <Button
                          key={s}
                          variant={statusFilter === s ? 'secondary' : 'ghost'}
                          size="sm"
                          className={cn("justify-start h-8 text-xs font-medium", statusFilter === s && "bg-blue-50 text-blue-600 hover:bg-blue-100 hover:text-blue-700")}
                          onClick={() => setStatusFilter(s as any)}
                        >
                          {s === 'ALL' ? 'All Status' : s.replace('_', ' ')}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <DropdownMenuSeparator />

                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2 px-2">Priority</p>
                    <div className="grid grid-cols-2 gap-1 px-1">
                      {['ALL', 'LOW', 'MEDIUM', 'HIGH', 'CRITICAL'].map((p) => (
                        <Button
                          key={p}
                          variant={priorityFilter === p ? 'secondary' : 'ghost'}
                          size="sm"
                          className={cn("justify-start h-8 text-xs font-medium", priorityFilter === p && "bg-blue-50 text-blue-600 hover:bg-blue-100 hover:text-blue-700")}
                          onClick={() => setPriorityFilter(p as any)}
                        >
                          {p === 'ALL' ? 'All Priority' : p}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <DropdownMenuSeparator />

                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2 px-2">Department</p>
                    <div className="space-y-1 px-1 max-h-40 overflow-y-auto">
                      <Button
                        variant={departmentFilter === 'ALL' ? 'secondary' : 'ghost'}
                        size="sm"
                        className={cn("w-full justify-start h-8 text-xs font-medium", departmentFilter === 'ALL' && "bg-blue-50 text-blue-600 hover:bg-blue-100 hover:text-blue-700")}
                        onClick={() => setDepartmentFilter('ALL')}
                      >
                        All Departments
                      </Button>
                      {departments.map((d) => (
                        <Button
                          key={d.id}
                          variant={departmentFilter === d.id ? 'secondary' : 'ghost'}
                          size="sm"
                          className={cn("w-full justify-start h-8 text-xs font-medium truncate", departmentFilter === d.id && "bg-blue-50 text-blue-600 hover:bg-blue-100 hover:text-blue-700")}
                          onClick={() => setDepartmentFilter(d.id)}
                        >
                          {d.name}
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        <Table>
          <TableHeader className="bg-slate-50">
            <TableRow>
              <TableHead className="w-[100px] font-bold text-slate-600">ID</TableHead>
              <TableHead className="font-bold text-slate-600">Complaint Details</TableHead>
              <TableHead className="font-bold text-slate-600">Department</TableHead>
              <TableHead className="font-bold text-slate-600">Status</TableHead>
              <TableHead className="font-bold text-slate-600">Priority</TableHead>
              <TableHead className="text-right"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={6} className="h-64 text-center">
                  <div className="flex flex-col items-center justify-center gap-2">
                    <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-sm font-medium text-slate-500">Loading complaints...</p>
                  </div>
                </TableCell>
              </TableRow>
            ) : filteredComplaints.length > 0 ? filteredComplaints.map((complaint) => (
              <TableRow
                key={complaint.id}
                className="hover:bg-slate-50/80 transition-colors group cursor-pointer"
                onClick={() => { setSelectedComplaint(complaint); setIsViewOpen(true); }}
              >
                <TableCell className="font-mono text-xs font-bold text-slate-400">#{complaint.id}</TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="font-bold text-slate-900 text-sm line-clamp-1 group-hover:text-blue-600 transition-colors">
                      {complaint.title}
                    </span>
                    <span className="text-[11px] text-slate-500 font-medium">by {complaint.complainantName} • <FormattedDateTime date={complaint.createdAt} mode="date" /></span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                    <span className="text-xs font-bold text-slate-600">{getDeptName(complaint.departmentId)}</span>
                  </div>
                </TableCell>
                <TableCell>{getStatusBadge(complaint.status)}</TableCell>
                <TableCell>
                  <Badge variant="outline" className={cn("font-bold text-[10px] uppercase", getPriorityColor(complaint.priority))}>
                    {complaint.priority}
                  </Badge>
                </TableCell>
                <TableCell className="text-right" onClick={(e) => e.stopPropagation()}>
                  <DropdownMenu>
                    <DropdownMenuTrigger render={<Button variant="ghost" size="icon" />}>
                      <MoreHorizontal className="w-4 h-4" />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-40">
                      <DropdownMenuGroup>
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem onClick={() => { setSelectedComplaint(complaint); setIsViewOpen(true); }}>
                          <Eye className="w-4 h-4 mr-2" /> View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleEdit(complaint)}>
                          <UserPlus className="w-4 h-4 mr-2" /> Edit Info
                        </DropdownMenuItem>
                      </DropdownMenuGroup>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-rose-600 focus:text-rose-600" onClick={() => handleDelete(complaint.id)}>
                        <XCircle className="w-4 h-4 mr-2" /> Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            )) : (
              <TableRow>
                <TableCell colSpan={6} className="h-64 text-center">
                  <div className="flex flex-col items-center justify-center gap-2">
                    <Search className="w-10 h-10 text-slate-200" />
                    <p className="text-sm font-medium text-slate-500">No complaints found matching your search.</p>
                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Card>

      {/* View Dialog */}
      <Dialog open={isViewOpen} onOpenChange={setIsViewOpen}>
        <DialogContent className="sm:max-w-4xl max-w-[95vw] max-h-[90vh] overflow-y-auto p-0">
          {selectedComplaint && (
            <>
              <DialogHeader className="p-6 pb-0">
                <div className="flex items-center gap-2 mb-2">
                  <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 font-bold">
                    Complaint ID: {selectedComplaint.id}
                  </Badge>
                  <Badge variant="outline" className={getPriorityColor(selectedComplaint.priority)}>
                    {selectedComplaint.priority} Priority
                  </Badge>
                </div>
                <DialogTitle className="text-2xl font-bold">{selectedComplaint.title}</DialogTitle>
                <DialogDescription className="text-slate-500 flex items-center gap-2">
                  Located at: <span className="font-semibold text-slate-900">{selectedComplaint.location}</span>
                </DialogDescription>
              </DialogHeader>

              <div className="grid md:grid-cols-3 gap-6 py-4">
                <div className="md:col-span-2 space-y-6">
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 max-h-96 overflow-y-auto ml-6 mt-6">
                    <h4 className="text-sm font-bold text-slate-900 mb-2">Call Logs</h4>
                    <pre className="text-xs text-slate-600 leading-relaxed whitespace-pre-wrap font-mono">
                      {selectedComplaint.description}
                    </pre>
                  </div>

                  <div className="space-y-4 ml-6">
                    <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                      <History className="w-4 h-4 text-blue-500" />
                      Action Timeline
                    </h4>
                    <div className="space-y-4 relative before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-[1px] before:bg-slate-200">
                      {selectedComplaint.history.length > 0 ? selectedComplaint.history.map((log) => (
                        <div key={log.id} className="relative pl-8">
                          <div className="absolute left-0 top-1.5 w-5 h-5 rounded-full bg-white border-2 border-blue-500 z-10" />
                          <div>
                            <p className="text-sm font-bold text-slate-900">{log.action}</p>
                            <p className="text-[11px] text-slate-500">
                              by {users.find(u => u.id === log.performedById)?.name || log.performedById} • <FormattedDateTime date={log.timestamp} />
                            </p>
                          </div>
                        </div>
                      )) : (
                        <p className="text-xs text-slate-400 pl-8">No actions recorded yet.</p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="space-y-6 mr-6 mt-6">
                  <div className="p-4 rounded-xl border border-slate-100 space-y-4">
                    <div>
                      <h4 className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-2">Complainant</h4>
                      <p className="text-sm font-bold text-slate-900">{selectedComplaint.complainantName}</p>
                      <p className="text-xs text-slate-500">{selectedComplaint.complainantEmail}</p>
                    </div>
                    <Separator className="bg-slate-100" />
                    <div>
                      <h4 className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-2">Assigned Officer</h4>
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-blue-500 text-[10px] text-white flex items-center justify-center font-bold">
                          {selectedComplaint.assignedOfficerId ? (users.find(u => u.id === selectedComplaint.assignedOfficerId)?.name?.charAt(0) || '?') : '?'}
                        </div>
                        <p className="text-sm font-bold text-slate-900">
                          {selectedComplaint.assignedOfficerId ? (users.find(u => u.id === selectedComplaint.assignedOfficerId)?.name || 'Unknown') : 'Unassigned'}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Form Dialog */}
      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingComplaint ? 'Edit Complaint' : 'Create New Complaint'}</DialogTitle>
            <DialogDescription>
              {editingComplaint
                ? 'Update the details of the existing complaint.'
                : 'Enter the details for the new citizen complaint.'}
            </DialogDescription>
          </DialogHeader>
          <ComplaintForm
            initialData={editingComplaint || undefined}
            departments={departments}
            users={users}
            onSubmit={handleFormSubmit}
            onCancel={() => setIsFormOpen(false)}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}

// Helper icons
function History(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
      <path d="M12 7v5l4 2" />
    </svg>
  );
}

function Zap(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 14l9-12v9l7-9-9 12v-9l-7 9z" />
    </svg>
  );
}
