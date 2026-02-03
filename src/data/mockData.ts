/**
 * Mock data for SIOMS modules (demo only)
 */

import type {
  Employee,
  AttendanceRecord,
  LeaveRequest,
  PayrollRecord,
  CanteenProduct,
  CanteenSale,
  InventoryItem,
  Supplier,
  PurchaseOrder,
  WorkshopEquipment,
  WorkshopActivity,
  Asset,
} from '@/types';

export const employees: Employee[] = [
  { id: '1', name: 'John Smith', email: 'john@school.com', department: 'IT', position: 'Developer', status: 'Active', joinDate: '2023-01-15', phone: '+1234567890', salary: 5000 },
  { id: '2', name: 'Jane Doe', email: 'jane@school.com', department: 'HR', position: 'HR Manager', status: 'Active', joinDate: '2022-03-20', phone: '+1234567891', salary: 6000 },
  { id: '3', name: 'Bob Johnson', email: 'bob@school.com', department: 'Finance', position: 'Accountant', status: 'Active', joinDate: '2023-05-10', phone: '+1234567892', salary: 5500 },
  { id: '4', name: 'Alice Williams', email: 'alice@school.com', department: 'Administration', position: 'Admin Assistant', status: 'Active', joinDate: '2023-07-01', phone: '+1234567893', salary: 4000 },
  { id: '5', name: 'Charlie Brown', email: 'charlie@school.com', department: 'Maintenance', position: 'Technician', status: 'Active', joinDate: '2023-02-15', phone: '+1234567894', salary: 3500 },
];

export const attendance: AttendanceRecord[] = [
  { id: '1', employeeId: '1', employeeName: 'John Smith', date: '2026-02-02', checkIn: '08:00', checkOut: '17:00', status: 'Present', department: 'IT' },
  { id: '2', employeeId: '2', employeeName: 'Jane Doe', date: '2026-02-02', checkIn: '08:15', checkOut: '17:10', status: 'Late', department: 'HR' },
  { id: '3', employeeId: '3', employeeName: 'Bob Johnson', date: '2026-02-02', checkIn: '08:05', checkOut: '17:05', status: 'Present', department: 'Finance' },
  { id: '4', employeeId: '4', employeeName: 'Alice Williams', date: '2026-02-02', checkIn: '-', checkOut: '-', status: 'Absent', department: 'Administration' },
  { id: '5', employeeId: '5', employeeName: 'Charlie Brown', date: '2026-02-02', checkIn: '08:00', checkOut: '17:00', status: 'Present', department: 'Maintenance' },
];

export const leaves: LeaveRequest[] = [
  { id: '1', employeeId: '1', employeeName: 'John Smith', leaveType: 'Sick Leave', startDate: '2026-02-05', endDate: '2026-02-07', days: 3, status: 'Approved', reason: 'Medical' },
  { id: '2', employeeId: '2', employeeName: 'Jane Doe', leaveType: 'Annual Leave', startDate: '2026-02-10', endDate: '2026-02-14', days: 5, status: 'Pending', reason: 'Vacation' },
  { id: '3', employeeId: '3', employeeName: 'Bob Johnson', leaveType: 'Personal Leave', startDate: '2026-02-03', endDate: '2026-02-03', days: 1, status: 'Rejected', reason: 'Personal matters' },
];

export const payroll: PayrollRecord[] = [
  { id: '1', employeeId: '1', employeeName: 'John Smith', month: 'January 2026', basicSalary: 5000, allowances: 500, deductions: 200, overtime: 100, netSalary: 5400, status: 'Paid' },
  { id: '2', employeeId: '2', employeeName: 'Jane Doe', month: 'January 2026', basicSalary: 6000, allowances: 600, deductions: 250, overtime: 0, netSalary: 6350, status: 'Paid' },
  { id: '3', employeeId: '3', employeeName: 'Bob Johnson', month: 'January 2026', basicSalary: 5500, allowances: 550, deductions: 220, overtime: 150, netSalary: 5980, status: 'Paid' },
  { id: '4', employeeId: '4', employeeName: 'Alice Williams', month: 'January 2026', basicSalary: 4000, allowances: 400, deductions: 180, overtime: 50, netSalary: 4270, status: 'Pending' },
];

export const canteenProducts: CanteenProduct[] = [
  { id: '1', name: 'Sandwich', category: 'Food', price: 5.0, stock: 50, unit: 'pcs', status: 'Available' },
  { id: '2', name: 'Coffee', category: 'Beverage', price: 2.5, stock: 100, unit: 'cups', status: 'Available' },
  { id: '3', name: 'Pizza Slice', category: 'Food', price: 3.5, stock: 30, unit: 'pcs', status: 'Available' },
  { id: '4', name: 'Orange Juice', category: 'Beverage', price: 3.0, stock: 75, unit: 'bottles', status: 'Available' },
  { id: '5', name: 'Salad', category: 'Food', price: 4.5, stock: 25, unit: 'pcs', status: 'Available' },
];

export const canteenSales: CanteenSale[] = [
  { id: '1', date: '2026-02-02', product: 'Sandwich', quantity: 15, unitPrice: 5.0, total: 75.0, soldBy: 'Tom Canteen' },
  { id: '2', date: '2026-02-02', product: 'Coffee', quantity: 45, unitPrice: 2.5, total: 112.5, soldBy: 'Tom Canteen' },
  { id: '3', date: '2026-02-02', product: 'Pizza Slice', quantity: 20, unitPrice: 3.5, total: 70.0, soldBy: 'Tom Canteen' },
  { id: '4', date: '2026-02-02', product: 'Orange Juice', quantity: 25, unitPrice: 3.0, total: 75.0, soldBy: 'Tom Canteen' },
];

export const inventoryItems: InventoryItem[] = [
  { id: '1', name: 'Office Chair', category: 'Furniture', quantity: 45, unit: 'pcs', minStock: 10, location: 'Warehouse A', status: 'In Stock', lastUpdated: '2026-01-28' },
  { id: '2', name: 'Whiteboard Marker', category: 'Stationery', quantity: 5, unit: 'boxes', minStock: 10, location: 'Storage Room', status: 'Low Stock', lastUpdated: '2026-02-01' },
  { id: '3', name: 'Printer Paper A4', category: 'Stationery', quantity: 100, unit: 'reams', minStock: 20, location: 'Warehouse A', status: 'In Stock', lastUpdated: '2026-01-30' },
  { id: '4', name: 'Desktop Computer', category: 'Electronics', quantity: 15, unit: 'pcs', minStock: 5, location: 'IT Storage', status: 'In Stock', lastUpdated: '2026-01-25' },
  { id: '5', name: 'Cleaning Supplies', category: 'Maintenance', quantity: 2, unit: 'sets', minStock: 5, location: 'Storage Room', status: 'Low Stock', lastUpdated: '2026-02-02' },
];

export const suppliers: Supplier[] = [
  { id: '1', name: 'Office Supplies Co.', contact: 'John Supplier', email: 'john@officesupplies.com', phone: '+1234567800', category: 'Stationery', status: 'Active', rating: 4.5 },
  { id: '2', name: 'Tech Hardware Ltd.', contact: 'Sarah Tech', email: 'sarah@techhardware.com', phone: '+1234567801', category: 'Electronics', status: 'Active', rating: 4.8 },
  { id: '3', name: 'Furniture Plus', contact: 'Mike Furniture', email: 'mike@furnitureplus.com', phone: '+1234567802', category: 'Furniture', status: 'Active', rating: 4.2 },
  { id: '4', name: 'Food Distributors Inc.', contact: 'Lisa Food', email: 'lisa@fooddist.com', phone: '+1234567803', category: 'Food & Beverage', status: 'Active', rating: 4.6 },
];

export const purchaseOrders: PurchaseOrder[] = [
  { id: 'PO-001', supplier: 'Office Supplies Co.', date: '2026-01-25', items: 'Printer Paper, Markers', amount: 1500, status: 'Delivered', deliveryDate: '2026-01-30' },
  { id: 'PO-002', supplier: 'Tech Hardware Ltd.', date: '2026-01-28', items: 'Desktop Computers', amount: 15000, status: 'In Transit', deliveryDate: '2026-02-05' },
  { id: 'PO-003', supplier: 'Furniture Plus', date: '2026-02-01', items: 'Office Chairs', amount: 4500, status: 'Pending', deliveryDate: '2026-02-10' },
  { id: 'PO-004', supplier: 'Food Distributors Inc.', date: '2026-02-02', items: 'Canteen Supplies', amount: 2000, status: 'Processing', deliveryDate: '2026-02-04' },
];

export const workshopEquipment: WorkshopEquipment[] = [
  { id: '1', name: 'Lathe Machine', type: 'Heavy Machinery', condition: 'Good', location: 'Workshop A', status: 'Operational', lastMaintenance: '2026-01-15', nextMaintenance: '2026-04-15' },
  { id: '2', name: 'Welding Machine', type: 'Welding Equipment', condition: 'Excellent', location: 'Workshop B', status: 'Operational', lastMaintenance: '2026-01-20', nextMaintenance: '2026-04-20' },
  { id: '3', name: 'Drill Press', type: 'Power Tools', condition: 'Fair', location: 'Workshop A', status: 'Under Maintenance', lastMaintenance: '2025-12-10', nextMaintenance: '2026-02-05' },
  { id: '4', name: 'Grinder', type: 'Power Tools', condition: 'Good', location: 'Workshop C', status: 'Operational', lastMaintenance: '2026-01-18', nextMaintenance: '2026-04-18' },
];

export const workshopActivities: WorkshopActivity[] = [
  { id: '1', equipment: 'Lathe Machine', activity: 'Metal Turning', supervisor: 'David Workshop', date: '2026-02-02', duration: '3 hours', status: 'Completed' },
  { id: '2', equipment: 'Welding Machine', activity: 'Frame Welding', supervisor: 'David Workshop', date: '2026-02-02', duration: '2 hours', status: 'In Progress' },
  { id: '3', equipment: 'Grinder', activity: 'Surface Grinding', supervisor: 'David Workshop', date: '2026-02-01', duration: '1.5 hours', status: 'Completed' },
];

export const assets: Asset[] = [
  { id: '1', name: 'Laptop - Dell Latitude', assetTag: 'AST-001', assignedTo: 'John Smith', department: 'IT', assignedDate: '2023-01-15', condition: 'Good', status: 'Assigned' },
  { id: '2', name: 'Projector - Epson', assetTag: 'AST-002', assignedTo: 'Jane Doe', department: 'HR', assignedDate: '2023-03-20', condition: 'Excellent', status: 'Assigned' },
  { id: '3', name: 'Scanner - Canon', assetTag: 'AST-003', assignedTo: '-', department: '-', assignedDate: '-', condition: 'Good', status: 'Available' },
  { id: '4', name: 'Vehicle - Toyota Hilux', assetTag: 'AST-004', assignedTo: 'Charlie Brown', department: 'Maintenance', assignedDate: '2023-02-15', condition: 'Good', status: 'Assigned' },
  { id: '5', name: 'Tablet - iPad Pro', assetTag: 'AST-005', assignedTo: '-', department: '-', assignedDate: '-', condition: 'Fair', status: 'Under Repair' },
];
