'use server';

import pool from '@/lib/db';
import { Complaint } from '@/types';
import { revalidatePath } from 'next/cache';
import { createAuditLog } from './audit-logs';

const MOCK_USER_ID = 'u1';
const MOCK_USER_ROLE = 'SUPER_ADMIN';

export async function getComplaints(): Promise<Complaint[]> {
  try {
    const client = await pool.connect();
    const result = await client.query('SELECT * FROM complaints ORDER BY created_at DESC');
    client.release();

    return result.rows.map(row => ({
      id: row.id.toString(),
      title: row.summary || 'No Title',
      description: row.full_log || '',
      status: (row.status?.toUpperCase() || 'PENDING') as Complaint['status'],
      priority: (row.priority?.toUpperCase() || 'MEDIUM') as Complaint['priority'],
      departmentId: row.department || 'general',
      complainantName: row.complainant_name || 'Anonymous',
      complainantEmail: row.complainant_email || '',
      location: row.location || 'Unknown',
      assignedOfficerId: row.assigned_officer_id || null,
      createdAt: row.created_at ? new Date(row.created_at).toISOString() : new Date().toISOString(),
      updatedAt: row.created_at ? new Date(row.created_at).toISOString() : new Date().toISOString(),
      aiUrgencyScore: 50,
      history: []
    }));
  } catch (error) {
    console.error('Error fetching complaints:', error);
    return [];
  }
}

export async function updateComplaint(id: string, data: Partial<Complaint>) {
  try {
    const client = await pool.connect();
    
    await client.query(`
      UPDATE complaints 
      SET summary = $1, full_log = $2, department = $3, status = $4, priority = $5, 
          complainant_name = $6, complainant_email = $7, location = $8, assigned_officer_id = $9
      WHERE id = $10
    `, [
      data.title,
      data.description,
      data.departmentId,
      data.status,
      data.priority,
      data.complainantName,
      data.complainantEmail,
      data.location,
      data.assignedOfficerId || null,
      id
    ]);
    
    client.release();
    revalidatePath('/admin/complaints');
    
    await createAuditLog(
      `Updated complaint #${id}${data.assignedOfficerId ? ` (Assigned to ${data.assignedOfficerId})` : ''}`, 
      MOCK_USER_ID, 
      MOCK_USER_ROLE, 
      'COMPLAINT', 
      id
    );
    
    return { success: true };
  } catch (error) {
    console.error('Error updating complaint:', error);
    return { success: false, error: 'Failed to update complaint' };
  }
}

export async function createComplaint(data: Partial<Complaint>) {
  try {
    const client = await pool.connect();
    
    // Auto-assignment logic: If no officer is assigned, assign to the head of the selected department
    let assignedOfficerId = data.assignedOfficerId || null;
    if (!assignedOfficerId && data.departmentId) {
      const deptResult = await client.query('SELECT head_officer_id FROM departments WHERE id = $1', [data.departmentId]);
      if (deptResult.rows.length > 0 && deptResult.rows[0].head_officer_id) {
        assignedOfficerId = deptResult.rows[0].head_officer_id;
      }
    }

    const result = await client.query(`
      INSERT INTO complaints (summary, full_log, department, status, priority, complainant_name, complainant_email, location, assigned_officer_id)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
      RETURNING id
    `, [
      data.title,
      data.description,
      data.departmentId,
      data.status || 'PENDING',
      data.priority || 'MEDIUM',
      data.complainantName,
      data.complainantEmail,
      data.location,
      assignedOfficerId
    ]);
    
    const id = result.rows[0].id.toString();
    client.release();
    revalidatePath('/admin/complaints');
    
    await createAuditLog(
      `Created new complaint${assignedOfficerId ? ` (Auto-assigned to ${assignedOfficerId})` : ''}`, 
      MOCK_USER_ID, 
      MOCK_USER_ROLE, 
      'COMPLAINT', 
      id
    );
    
    return { success: true, id };
  } catch (error) {
    console.error('Error creating complaint:', error);
    return { success: false, error: 'Failed to create complaint' };
  }
}

export async function deleteComplaint(id: string) {
  try {
    const client = await pool.connect();
    await client.query('DELETE FROM complaints WHERE id = $1', [id]);
    client.release();
    revalidatePath('/admin/complaints');
    
    await createAuditLog('Deleted complaint', MOCK_USER_ID, MOCK_USER_ROLE, 'COMPLAINT', id);
    
    return { success: true };
  } catch (error) {
    console.error('Error deleting complaint:', error);
    return { success: false, error: 'Failed to delete complaint' };
  }
}
