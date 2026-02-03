/**
 * SIOMS - Central type exports
 */

export type { User, UserRole } from './user';
export { USER_ROLE_LABELS } from './user';

export type { Module, Permission, ModuleConfig, RolePermissionsMap } from './module';
export { MODULE_CONFIG } from './module';

export type {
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
} from './entities';
