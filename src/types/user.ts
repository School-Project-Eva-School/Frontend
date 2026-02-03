/**
 * User & Auth types for SIOMS
 */

export type UserRole =
  | 'super_admin'
  | 'hr_manager'
  | 'finance_manager'
  | 'inventory_manager'
  | 'workshop_supervisor'
  | 'canteen_manager'
  | 'procurement_officer'
  | 'staff'
  | 'management';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  department?: string;
}

export const USER_ROLE_LABELS: Record<UserRole, string> = {
  super_admin: 'Super Admin',
  hr_manager: 'HR Manager',
  finance_manager: 'Finance Manager',
  inventory_manager: 'Inventory Manager',
  workshop_supervisor: 'Workshop Supervisor',
  canteen_manager: 'Canteen Manager',
  procurement_officer: 'Procurement Officer',
  staff: 'Staff',
  management: 'Management',
};
