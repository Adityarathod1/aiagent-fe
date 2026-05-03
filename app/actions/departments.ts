'use server';

import pool from '@/lib/db';
import { Department } from '@/types';
import { revalidatePath } from 'next/cache';
import { createAuditLog } from './audit-logs';

const MOCK_USER_ID = 'u1';
const MOCK_USER_ROLE = 'SUPER_ADMIN';

export async function getDepartments(): Promise<Department[]> {
  try {
    const client = await pool.connect();
    const result = await client.query('SELECT * FROM departments ORDER BY created_at ASC');
    client.release();

    return result.rows.map(row => ({
      id: row.id,
      name: row.name,
      description: row.description || '',
      parentId: row.parent_id,
      headOfficerId: row.head_officer_id || 'unassigned',
      priorityLevel: row.priority_level || 'MEDIUM',
      slaDays: row.sla_days || 5,
    }));
  } catch (error) {
    console.error('Error fetching departments:', error);
    return [];
  }
}

export async function createDepartment(data: Partial<Department>) {
  try {
    const client = await pool.connect();
    
    // Generate a simple ID if not provided
    const id = data.id || `d-${Date.now()}`;
    
    await client.query(`
      INSERT INTO departments (id, name, description, parent_id, head_officer_id, priority_level, sla_days)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
    `, [
      id,
      data.name,
      data.description,
      data.parentId || null,
      data.headOfficerId,
      data.priorityLevel,
      data.slaDays
    ]);
    
    client.release();
    revalidatePath('/admin/departments');
    await createAuditLog('Created new department', MOCK_USER_ID, MOCK_USER_ROLE, 'DEPARTMENT', id);
    return { success: true, id };
  } catch (error) {
    console.error('Error creating department:', error);
    return { success: false, error: 'Failed to create department' };
  }
}

export async function updateDepartment(id: string, data: Partial<Department>) {
  try {
    const client = await pool.connect();
    
    await client.query(`
      UPDATE departments 
      SET name = $1, description = $2, parent_id = $3, head_officer_id = $4, priority_level = $5, sla_days = $6
      WHERE id = $7
    `, [
      data.name,
      data.description,
      data.parentId || null,
      data.headOfficerId,
      data.priorityLevel,
      data.slaDays,
      id
    ]);
    
    client.release();
    revalidatePath('/admin/departments');
    await createAuditLog('Updated department details', MOCK_USER_ID, MOCK_USER_ROLE, 'DEPARTMENT', id);
    return { success: true };
  } catch (error) {
    console.error('Error updating department:', error);
    return { success: false, error: 'Failed to update department' };
  }
}

export async function deleteDepartment(id: string) {
  try {
    const client = await pool.connect();
    
    // In a real app we might also want to delete or reassign sub-departments
    // For now we just delete this one. Wait, parent_id has a constraint.
    // Let's just delete the department.
    await client.query(`DELETE FROM departments WHERE id = $1`, [id]);
    
    client.release();
    revalidatePath('/admin/departments');
    await createAuditLog('Deleted department', MOCK_USER_ID, MOCK_USER_ROLE, 'DEPARTMENT', id);
    return { success: true };
  } catch (error) {
    console.error('Error deleting department:', error);
    return { success: false, error: 'Failed to delete department' };
  }
}
