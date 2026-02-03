/**
 * Mock users for authentication (demo only)
 */

import type { User } from '@/types';

export interface MockUserCredential {
  password: string;
  user: User;
}

export const MOCK_USERS: Record<string, MockUserCredential> = {
  'admin@school.com': {
    password: 'admin123',
    user: {
      id: '1',
      name: 'John Admin',
      email: 'admin@school.com',
      role: 'super_admin',
      department: 'Administration',
    },
  },
  'hr@school.com': {
    password: 'hr123',
    user: {
      id: '2',
      name: 'Sarah HR',
      email: 'hr@school.com',
      role: 'hr_manager',
      department: 'Human Resources',
    },
  },
  'finance@school.com': {
    password: 'finance123',
    user: {
      id: '3',
      name: 'Mike Finance',
      email: 'finance@school.com',
      role: 'finance_manager',
      department: 'Finance',
    },
  },
  'inventory@school.com': {
    password: 'inventory123',
    user: {
      id: '4',
      name: 'Lisa Inventory',
      email: 'inventory@school.com',
      role: 'inventory_manager',
      department: 'Inventory',
    },
  },
  'canteen@school.com': {
    password: 'canteen123',
    user: {
      id: '5',
      name: 'Tom Canteen',
      email: 'canteen@school.com',
      role: 'canteen_manager',
      department: 'Canteen',
    },
  },
  'workshop@school.com': {
    password: 'workshop123',
    user: {
      id: '6',
      name: 'David Workshop',
      email: 'workshop@school.com',
      role: 'workshop_supervisor',
      department: 'Workshop',
    },
  },
  'procurement@school.com': {
    password: 'procurement123',
    user: {
      id: '7',
      name: 'Emma Procurement',
      email: 'procurement@school.com',
      role: 'procurement_officer',
      department: 'Procurement',
    },
  },
  'staff@school.com': {
    password: 'staff123',
    user: {
      id: '8',
      name: 'Robert Staff',
      email: 'staff@school.com',
      role: 'staff',
      department: 'General',
    },
  },
  'management@school.com': {
    password: 'management123',
    user: {
      id: '9',
      name: 'Director Smith',
      email: 'management@school.com',
      role: 'management',
      department: 'Management',
    },
  },
};
