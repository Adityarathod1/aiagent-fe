'use server';

import pool from '@/lib/db';
import { revalidatePath } from 'next/cache';

export interface AuditLog {
  id: string;
  action: string;
  performedById: string;
  performedByRole: string;
  targetType: 'COMPLAINT' | 'USER' | 'DEPARTMENT' | 'SYSTEM';
  targetId: string;
  timestamp: string;
}

export async function getAuditLogs(): Promise<AuditLog[]> {
  try {
    const client = await pool.connect();
    const result = await client.query('SELECT * FROM audit_logs ORDER BY timestamp DESC LIMIT 100');
    client.release();

    return result.rows.map(row => ({
      id: row.id.toString(),
      action: row.action,
      performedById: row.performed_by_id,
      performedByRole: row.performed_by_role,
      targetType: row.target_type as any,
      targetId: row.target_id,
      timestamp: row.timestamp.toISOString(),
    }));
  } catch (error) {
    console.error('Error fetching audit logs:', error);
    return [];
  }
}

export async function createAuditLog(
  action: string,
  performedById: string,
  performedByRole: string,
  targetType: 'COMPLAINT' | 'USER' | 'DEPARTMENT' | 'SYSTEM',
  targetId: string
) {
  try {
    const client = await pool.connect();
    
    await client.query(`
      INSERT INTO audit_logs (action, performed_by_id, performed_by_role, target_type, target_id)
      VALUES ($1, $2, $3, $4, $5)
    `, [
      action,
      performedById,
      performedByRole,
      targetType,
      targetId
    ]);
    
    client.release();
    revalidatePath('/admin/audit-logs');
    return { success: true };
  } catch (error) {
    console.error('Error creating audit log:', error);
    return { success: false, error: 'Failed to create audit log' };
  }
}
