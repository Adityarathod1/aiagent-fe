'use server';

import pool from '@/lib/db';
import { User, Role } from '@/types';
import { revalidatePath } from 'next/cache';
import { createAuditLog } from './audit-logs';

const MOCK_USER_ID = 'u1';
const MOCK_USER_ROLE = 'SUPER_ADMIN';

export async function getUsers(): Promise<User[]> {
  try {
    const client = await pool.connect();
    const result = await client.query('SELECT * FROM users ORDER BY created_at ASC');
    client.release();

    return result.rows.map(row => ({
      id: row.id,
      name: row.name,
      email: row.email,
      role: row.role as Role,
      departmentId: row.department_id,
      avatarUrl: row.avatar_url || `https://api.dicebear.com/7.x/initials/svg?seed=${row.name}`,
    }));
  } catch (error) {
    console.error('Error fetching users:', error);
    return [];
  }
}

export async function createUser(data: Partial<User>) {
  try {
    const client = await pool.connect();
    
    const id = data.id || `u-${Date.now()}`;
    const avatarUrl = data.avatarUrl || `https://api.dicebear.com/7.x/initials/svg?seed=${data.name}`;
    
    await client.query(`
      INSERT INTO users (id, name, email, role, department_id, avatar_url)
      VALUES ($1, $2, $3, $4, $5, $6)
    `, [
      id,
      data.name,
      data.email,
      data.role,
      data.departmentId || null,
      avatarUrl
    ]);
    
    client.release();
    revalidatePath('/admin/users');
    await createAuditLog('Invited new user', MOCK_USER_ID, MOCK_USER_ROLE, 'USER', id);
    return { success: true, id };
  } catch (error) {
    console.error('Error creating user:', error);
    return { success: false, error: 'Failed to create user' };
  }
}

export async function updateUser(id: string, data: Partial<User>) {
  try {
    const client = await pool.connect();
    
    await client.query(`
      UPDATE users 
      SET name = $1, email = $2, role = $3, department_id = $4
      WHERE id = $5
    `, [
      data.name,
      data.email,
      data.role,
      data.departmentId || null,
      id
    ]);
    
    client.release();
    revalidatePath('/admin/users');
    return { success: true };
  } catch (error) {
    console.error('Error updating user:', error);
    return { success: false, error: 'Failed to update user' };
  }
}

export async function deleteUser(id: string) {
  try {
    const client = await pool.connect();
    
    await client.query(`DELETE FROM users WHERE id = $1`, [id]);
    
    client.release();
    revalidatePath('/admin/users');
    return { success: true };
  } catch (error) {
    console.error('Error deleting user:', error);
    return { success: false, error: 'Failed to delete user' };
  }
}
