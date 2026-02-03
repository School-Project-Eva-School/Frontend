/**
 * Entity types for SIOMS domain data
 */

export interface Employee {
  id: string;
  name: string;
  email: string;
  department: string;
  position: string;
  status: string;
  joinDate: string;
  phone: string;
  salary: number;
}

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  date: string;
  checkIn: string;
  checkOut: string;
  status: 'Present' | 'Late' | 'Absent';
  department: string;
}

export interface LeaveRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  leaveType: string;
  startDate: string;
  endDate: string;
  days: number;
  status: 'Approved' | 'Pending' | 'Rejected';
  reason: string;
}

export interface PayrollRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  month: string;
  basicSalary: number;
  allowances: number;
  deductions: number;
  overtime: number;
  netSalary: number;
  status: 'Paid' | 'Pending';
}

export interface CanteenProduct {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  unit: string;
  status: string;
}

export interface CanteenSale {
  id: string;
  date: string;
  product: string;
  quantity: number;
  unitPrice: number;
  total: number;
  soldBy: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  minStock: number;
  location: string;
  status: string;
  lastUpdated: string;
}

export interface Supplier {
  id: string;
  name: string;
  contact: string;
  email: string;
  phone: string;
  category: string;
  status: string;
  rating: number;
}

export interface PurchaseOrder {
  id: string;
  supplier: string;
  date: string;
  items: string;
  amount: number;
  status: string;
  deliveryDate: string;
}

export interface WorkshopEquipment {
  id: string;
  name: string;
  type: string;
  condition: string;
  location: string;
  status: string;
  lastMaintenance: string;
  nextMaintenance: string;
}

export interface WorkshopActivity {
  id: string;
  equipment: string;
  activity: string;
  supervisor: string;
  date: string;
  duration: string;
  status: string;
}

export interface Asset {
  id: string;
  name: string;
  assetTag: string;
  assignedTo: string;
  department: string;
  assignedDate: string;
  condition: string;
  status: string;
}
