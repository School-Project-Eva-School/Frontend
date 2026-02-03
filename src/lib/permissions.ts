import type { UserRole, Module, Permission } from '@/types';

const rolePermissions: Record<UserRole, Record<Module, Permission[]>> = {
  super_admin: {
    attendance: ['view', 'create', 'edit', 'delete'],
    hr: ['view', 'create', 'edit', 'delete'],
    payroll: ['view', 'create', 'edit', 'delete'],
    canteen: ['view', 'create', 'edit', 'delete'],
    inventory: ['view', 'create', 'edit', 'delete'],
    procurement: ['view', 'create', 'edit', 'delete'],
    workshop: ['view', 'create', 'edit', 'delete'],
    assets: ['view', 'create', 'edit', 'delete'],
    reports: ['view', 'create', 'edit', 'delete'],
  },
  hr_manager: {
    attendance: ['view', 'create', 'edit'],
    hr: ['view', 'create', 'edit', 'delete'],
    payroll: ['view'],
    canteen: [],
    inventory: [],
    procurement: [],
    workshop: [],
    assets: [],
    reports: ['view'],
  },
  finance_manager: {
    attendance: ['view'],
    hr: ['view'],
    payroll: ['view', 'create', 'edit', 'delete'],
    canteen: ['view'],
    inventory: ['view'],
    procurement: ['view'],
    workshop: [],
    assets: [],
    reports: ['view'],
  },
  inventory_manager: {
    attendance: [],
    hr: [],
    payroll: [],
    canteen: [],
    inventory: ['view', 'create', 'edit', 'delete'],
    procurement: ['view', 'create'],
    workshop: [],
    assets: ['view'],
    reports: ['view'],
  },
  workshop_supervisor: {
    attendance: ['view'],
    hr: [],
    payroll: [],
    canteen: [],
    inventory: ['view'],
    procurement: [],
    workshop: ['view', 'create', 'edit', 'delete'],
    assets: ['view', 'create', 'edit'],
    reports: ['view'],
  },
  canteen_manager: {
    attendance: [],
    hr: [],
    payroll: [],
    canteen: ['view', 'create', 'edit', 'delete'],
    inventory: ['view'],
    procurement: ['view', 'create'],
    workshop: [],
    assets: [],
    reports: ['view'],
  },
  procurement_officer: {
    attendance: [],
    hr: [],
    payroll: [],
    canteen: [],
    inventory: ['view'],
    procurement: ['view', 'create', 'edit', 'delete'],
    workshop: [],
    assets: [],
    reports: ['view'],
  },
  staff: {
    attendance: ['view'],
    hr: ['view'],
    payroll: ['view'],
    canteen: [],
    inventory: [],
    procurement: [],
    workshop: [],
    assets: [],
    reports: [],
  },
  management: {
    attendance: ['view'],
    hr: ['view'],
    payroll: ['view'],
    canteen: ['view'],
    inventory: ['view'],
    procurement: ['view'],
    workshop: ['view'],
    assets: ['view'],
    reports: ['view'],
  },
};

export function hasPermission(
  role: UserRole,
  module: Module,
  permission: Permission
): boolean {
  return rolePermissions[role]?.[module]?.includes(permission) ?? false;
}

export function hasModuleAccess(role: UserRole, module: Module): boolean {
  return (rolePermissions[role]?.[module]?.length ?? 0) > 0;
}

export function getAccessibleModules(role: UserRole): Module[] {
  return (Object.entries(rolePermissions[role]) as [Module, Permission[]][])
    .filter(([, permissions]) => permissions.length > 0)
    .map(([module]) => module);
}
