'use client';

import React, { useState, useEffect } from 'react';
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle 
} from '@/components/ui/card';
import { 
  Building2, 
  Plus, 
  MoreHorizontal, 
  Edit, 
  Trash2,
  FolderTree,
  TrendingUp,
  Activity,
  Briefcase
} from 'lucide-react';
import { Button, buttonVariants } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Priority, Department, User } from '@/types';
import { DepartmentForm } from '@/components/department-form';
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle 
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuGroup,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { toast } from 'sonner';
import { getDepartments, createDepartment, updateDepartment, deleteDepartment } from '@/app/actions/departments';
import { getUsers } from '@/app/actions/users';

export default function DepartmentsPage() {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingDept, setEditingDept] = useState<Department | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchDepartments = async () => {
    setIsLoading(true);
    const [deptsData, usersData] = await Promise.all([getDepartments(), getUsers()]);
    setDepartments(deptsData);
    setUsers(usersData);
    setIsLoading(false);
  };

  useEffect(() => {
    fetchDepartments();
  }, []);

  const handleCreate = () => {
    setEditingDept(null);
    setIsFormOpen(true);
  };

  const handleEdit = (dept: Department) => {
    setEditingDept(dept);
    setIsFormOpen(true);
  };

  const handleFormSubmit = async (data: any) => {
    if (editingDept) {
      await updateDepartment(editingDept.id, data);
      toast.success('Department updated successfully!');
    } else {
      await createDepartment(data);
      toast.success('Department created successfully!');
    }
    setIsFormOpen(false);
    setEditingDept(null);
    fetchDepartments();
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this department? All sub-departments will be affected.')) {
      await deleteDepartment(id);
      toast.success('Department deleted successfully!');
      fetchDepartments();
    }
  };

  const getPriorityColor = (priority: Priority) => {
    switch (priority) {
      case 'CRITICAL': return 'text-rose-600 bg-rose-50 border-rose-100';
      case 'HIGH': return 'text-amber-600 bg-amber-50 border-amber-100';
      case 'MEDIUM': return 'text-blue-600 bg-blue-50 border-blue-100';
      default: return 'text-slate-600 bg-slate-50 border-slate-100';
    }
  };

  const getOfficerName = (id: string) => users.find(u => u.id === id)?.name || 'Unassigned';

  // Flatten departments to render in a table with indentation based on hierarchy
  const flattenDepartments = (depts: Department[], parentId: string | null = null, level = 0): (Department & { level: number })[] => {
    return depts
      .filter(d => (d.parentId || null) === parentId) // normalize undefined to null
      .reduce((acc, curr) => {
        return [...acc, { ...curr, level }, ...flattenDepartments(depts, curr.id, level + 1)];
      }, [] as (Department & { level: number })[]);
  };

  const tableData = flattenDepartments(departments);

  return (
    <div className="space-y-8 pb-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Departmental Structure</h1>
          <p className="text-sm text-slate-500">Manage government agencies and their hierarchical sub-offices.</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700 gap-2 font-bold shadow-lg shadow-blue-100" onClick={handleCreate}>
          <Plus className="w-4 h-4" />
          Add Department
        </Button>
      </div>

      {/* Quick Stats Upper Section */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card className="border-slate-200/60 shadow-sm">
          <CardContent className="p-6 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500 mb-1">Total Departments</p>
              <h3 className="text-3xl font-bold text-slate-900">{departments.length}</h3>
            </div>
            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
              <Briefcase className="w-6 h-6" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-slate-200/60 shadow-sm">
          <CardContent className="p-6 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500 mb-1">Active SLA Avg</p>
              <h3 className="text-3xl font-bold text-emerald-600">92%</h3>
            </div>
            <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600">
              <Activity className="w-6 h-6" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-slate-200/60 shadow-sm">
          <CardContent className="p-6 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500 mb-1">Efficiency Index</p>
              <h3 className="text-3xl font-bold text-indigo-600">78/100</h3>
            </div>
            <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600">
              <TrendingUp className="w-6 h-6" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Full Width Table Section */}
      <Card className="border-slate-200/60 shadow-sm overflow-hidden w-full">
        <Table>
          <TableHeader className="bg-slate-50">
            <TableRow>
              <TableHead className="w-[300px]">Department Name</TableHead>
              <TableHead>Head Officer</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>SLA</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-8 text-slate-500">
                  Loading departments...
                </TableCell>
              </TableRow>
            ) : tableData.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-8 text-slate-500">
                  No departments found.
                </TableCell>
              </TableRow>
            ) : tableData.map((dept) => (
              <TableRow key={dept.id} className="group hover:bg-slate-50/50">
                <TableCell className="font-medium">
                  <div className="flex items-center gap-3" style={{ paddingLeft: `${dept.level * 1.5}rem` }}>
                    <div className={cn(
                      "w-8 h-8 rounded-lg flex items-center justify-center shrink-0",
                      dept.level > 0 ? "bg-slate-100 text-slate-500" : "bg-blue-50 text-blue-600"
                    )}>
                      {dept.level > 0 ? <FolderTree className="w-4 h-4" /> : <Building2 className="w-4 h-4" />}
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-slate-700 group-hover:text-blue-600 transition-colors">
                        {dept.name}
                      </span>
                      <span className="text-xs text-slate-500 font-normal line-clamp-1 max-w-[200px]">
                        {dept.description}
                      </span>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <span className="text-sm font-semibold text-slate-700">
                    {getOfficerName(dept.headOfficerId)}
                  </span>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className={cn("text-[10px] px-1.5 py-0 font-bold", getPriorityColor(dept.priorityLevel))}>
                    {dept.priorityLevel}
                  </Badge>
                </TableCell>
                <TableCell>
                  <span className="text-xs font-semibold text-slate-600">
                    {dept.slaDays} Days
                  </span>
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "h-8 w-8")}>
                      <MoreHorizontal className="w-4 h-4" />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-40">
                      <DropdownMenuGroup>
                        <DropdownMenuLabel>Dept. Options</DropdownMenuLabel>
                        <DropdownMenuItem onClick={() => handleEdit(dept as Department)}>
                          <Edit className="w-4 h-4 mr-2" /> Edit Dept
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-rose-600 focus:text-rose-600" onClick={() => handleDelete(dept.id)}>
                          <Trash2 className="w-4 h-4 mr-2" /> Delete
                        </DropdownMenuItem>
                      </DropdownMenuGroup>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      {/* Form Dialog */}
      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="sm:max-w-2xl max-w-[95vw] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingDept ? 'Edit Department' : 'Create New Department'}</DialogTitle>
            <DialogDescription>
              {editingDept 
                ? 'Update departmental settings and hierarchy.' 
                : 'Define a new government agency or sub-office.'}
            </DialogDescription>
          </DialogHeader>
          <DepartmentForm 
            initialData={editingDept || undefined}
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
