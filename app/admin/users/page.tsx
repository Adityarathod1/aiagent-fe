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
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { UserForm } from '@/components/user-form';
import { User, Department } from '@/types';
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
import { Edit, Trash2, Shield, ShieldAlert, ShieldCheck, MoreVertical, Plus, Mail, Building } from 'lucide-react';
import { toast } from 'sonner';
import { getUsers, createUser, updateUser, deleteUser } from '@/app/actions/users';
import { getDepartments } from '@/app/actions/departments';

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchData = async () => {
    setIsLoading(true);
    const [fetchedUsers, fetchedDepts] = await Promise.all([
      getUsers(),
      getDepartments()
    ]);
    setUsers(fetchedUsers);
    setDepartments(fetchedDepts);
    setIsLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreate = () => {
    setEditingUser(null);
    setIsFormOpen(true);
  };

  const handleEdit = (user: User) => {
    setEditingUser(user);
    setIsFormOpen(true);
  };

  const handleFormSubmit = async (data: any) => {
    if (editingUser) {
      await updateUser(editingUser.id, data);
      toast.success('User updated successfully!');
    } else {
      await createUser(data);
      toast.success('User invited successfully!');
    }
    setIsFormOpen(false);
    setEditingUser(null);
    fetchData();
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to remove this user? They will lose all access.')) {
      await deleteUser(id);
      toast.success('User removed successfully!');
      fetchData();
    }
  };

  const getRoleBadge = (role: string) => {
    switch (role) {
      case 'SUPER_ADMIN': 
        return <Badge className="bg-rose-600 hover:bg-rose-700 gap-1"><ShieldAlert className="w-3 h-3" /> Super Admin</Badge>;
      case 'DEPT_ADMIN': 
        return <Badge className="bg-blue-600 hover:bg-blue-700 gap-1"><ShieldCheck className="w-3 h-3" /> Dept. Admin</Badge>;
      default: 
        return <Badge className="bg-slate-600 hover:bg-slate-700 gap-1"><Shield className="w-3 h-3" /> Officer</Badge>;
    }
  };

  const getDeptName = (id?: string) => {
    if (!id) return 'N/A';
    const dept = departments.find(d => d.id === id);
    return dept ? dept.name : 'Unknown';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">User Management</h1>
          <p className="text-sm text-slate-500">Manage administrative access and assign roles across departments.</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700 gap-2 font-bold" onClick={handleCreate}>
          <Plus className="w-4 h-4" />
          Invite User
        </Button>
      </div>

      <Card className="border-slate-200/60 shadow-sm">
        <Table>
          <TableHeader className="bg-slate-50">
            <TableRow>
              <TableHead className="font-bold text-slate-600">User</TableHead>
              <TableHead className="font-bold text-slate-600">Role</TableHead>
              <TableHead className="font-bold text-slate-600">Department</TableHead>
              <TableHead className="font-bold text-slate-600">Status</TableHead>
              <TableHead className="text-right"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-8 text-slate-500">
                  Loading users...
                </TableCell>
              </TableRow>
            ) : users.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-8 text-slate-500">
                  No users found.
                </TableCell>
              </TableRow>
            ) : users.map((user) => (
              <TableRow key={user.id} className="hover:bg-slate-50/50 transition-colors cursor-pointer">
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="w-9 h-9 border-2 border-slate-100 shadow-sm">
                      <AvatarImage src={user.avatarUrl} alt={user.name} />
                      <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-slate-900">{user.name}</span>
                      <span className="text-xs text-slate-500 flex items-center gap-1">
                        <Mail className="w-3 h-3" />
                        {user.email}
                      </span>
                    </div>
                  </div>
                </TableCell>
                <TableCell>{getRoleBadge(user.role)}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                    <Building className="w-3.5 h-3.5 text-slate-400" />
                    {getDeptName(user.departmentId)}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span className="text-xs font-bold text-emerald-600 uppercase tracking-tight">Active</span>
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground h-8 w-8">
                      <MoreVertical className="w-4 h-4" />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-40">
                      <DropdownMenuGroup>
                        <DropdownMenuLabel>User Actions</DropdownMenuLabel>
                        <DropdownMenuItem onClick={() => handleEdit(user)}>
                          <Edit className="w-4 h-4 mr-2" /> Edit Permissions
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-rose-600 focus:text-rose-600" onClick={() => handleDelete(user.id)}>
                          <Trash2 className="w-4 h-4 mr-2" /> Deactivate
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
            <DialogTitle>{editingUser ? 'Edit User Permissions' : 'Invite New Administrator'}</DialogTitle>
            <DialogDescription>
              {editingUser 
                ? 'Modify the user details and role within the system.' 
                : 'Send an invitation to a new officer or admin.'}
            </DialogDescription>
          </DialogHeader>
          <UserForm 
            initialData={editingUser || undefined}
            departments={departments}
            onSubmit={handleFormSubmit}
            onCancel={() => setIsFormOpen(false)}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
