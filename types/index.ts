export type Role = 'SUPER_ADMIN' | 'DEPT_ADMIN' | 'OFFICER';

export type Status = 'PENDING' | 'IN_PROGRESS' | 'RESOLVED' | 'REJECTED';

export type Priority = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  departmentId?: string;
  avatarUrl?: string;
}

export interface Department {
  id: string;
  name: string;
  description: string;
  parentId?: string; // For hierarchical structure
  headOfficerId: string;
  priorityLevel: Priority;
  slaDays: number; // Resolution time in days
}

export interface Complaint {
  id: string;
  title: string;
  description: string;
  status: Status;
  priority: Priority;
  departmentId: string;
  subDepartmentId?: string;
  assignedOfficerId?: string;
  complainantName: string;
  complainantEmail: string;
  location: string;
  createdAt: string;
  updatedAt: string;
  resolvedAt?: string;
  aiSuggestedCategory?: string;
  aiUrgencyScore: number; // 0-100
  history: AuditLog[];
}

export interface AuditLog {
  id: string;
  targetId: string; // ID of the entity acted upon (complaint, user, etc.)
  targetType: 'COMPLAINT' | 'DEPARTMENT' | 'USER' | 'SYSTEM';
  action: string;
  performedById: string;
  performedByRole: Role;
  timestamp: string;
  details?: string;
}

export interface DashboardStats {
  total: number;
  pending: number;
  inProgress: number;
  resolved: number;
  overdue: number;
  departmentPerformance: {
    name: string;
    resolved: number;
    pending: number;
  }[];
  weeklyTrends: {
    day: string;
    count: number;
  }[];
}
