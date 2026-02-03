import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { hasModuleAccess } from '@/lib/permissions';
import type { Module } from '@/types';

const PATH_TO_MODULE: Record<string, Module> = {
  '/attendance': 'attendance',
  '/hr': 'hr',
  '/payroll': 'payroll',
  '/canteen': 'canteen',
  '/inventory': 'inventory',
  '/procurement': 'procurement',
  '/workshop': 'workshop',
  '/assets': 'assets',
  '/reports': 'reports',
};

interface ModuleGuardProps {
  children: React.ReactNode;
  path: string;
}

/**
 * Protects module routes by role. Redirects to /unauthorized if the user's role
 * does not have access to the module for the current path.
 */
export function ModuleGuard({ children, path }: ModuleGuardProps) {
  const location = useLocation();
  const user = useAuthStore((s) => s.user);
  const moduleId = PATH_TO_MODULE[path];
  const hasAccess = moduleId ? user && hasModuleAccess(user.role, moduleId) : true;

  if (!hasAccess) {
    return <Navigate to="/unauthorized" state={{ from: location }} replace />;
  }

  return <>{children}</>;
}
