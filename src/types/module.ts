/**
 * Module & Permission types for SIOMS RBAC
 */

import type { UserRole } from './user';

export type Module =
  | 'attendance'
  | 'hr'
  | 'payroll'
  | 'canteen'
  | 'inventory'
  | 'procurement'
  | 'workshop'
  | 'assets'
  | 'reports';

export type Permission = 'view' | 'create' | 'edit' | 'delete';

export interface ModuleConfig {
  id: Module;
  path: string;
  label: string;
  iconKey: string;
}

export const MODULE_CONFIG: ModuleConfig[] = [
  { id: 'attendance', path: '/attendance', label: 'Attendance', iconKey: 'attendance' },
  { id: 'hr', path: '/hr', label: 'Human Resources', iconKey: 'hr' },
  { id: 'payroll', path: '/payroll', label: 'Payroll', iconKey: 'payroll' },
  { id: 'canteen', path: '/canteen', label: 'Canteen', iconKey: 'canteen' },
  { id: 'inventory', path: '/inventory', label: 'Inventory', iconKey: 'inventory' },
  { id: 'procurement', path: '/procurement', label: 'Procurement', iconKey: 'procurement' },
  { id: 'workshop', path: '/workshop', label: 'Workshop', iconKey: 'workshop' },
  { id: 'assets', path: '/assets', label: 'Assets', iconKey: 'assets' },
  { id: 'reports', path: '/reports', label: 'Reports', iconKey: 'reports' },
];

export type RolePermissionsMap = Record<UserRole, Record<Module, Permission[]>>;
