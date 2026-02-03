# SIOMS - School Internal Operations Management System

## Overview

SIOMS is a comprehensive web-based internal management system designed for schools. It streamlines internal operations, staff management, inventory, procurement, workshops, assets, payroll, and attendance tracking.

## Features

### 🎯 Core Modules

1. **Dashboard** - Role-based overview with KPIs and charts
2. **Staff Attendance & Departure** - Check-in/check-out tracking, attendance status
3. **Human Resources Management** - Employee profiles, leave management, contracts
4. **Payroll Management** - Salary processing, deductions, overtime tracking
5. **School Canteen Management** - Product inventory, sales tracking, revenue analytics
6. **Inventory Management** - Stock tracking, low-stock alerts, inventory history
7. **Suppliers & Procurement** - Supplier management, purchase orders, delivery tracking
8. **Mechanical Workshops Management** - Equipment tracking, maintenance schedules
9. **Tools & Assets Custody** - Asset assignment, return tracking, condition monitoring
10. **Management Dashboard & Reports** - Comprehensive reports and analytics

### 🔐 Role-Based Access Control

The system supports 9 different user roles with customized access:

- **Super Admin** - Full access to all modules
- **HR Manager** - Attendance, HR, limited payroll view
- **Finance Manager** - Payroll, financial reports, limited HR view
- **Inventory Manager** - Inventory, procurement, asset view
- **Workshop Supervisor** - Workshop equipment, maintenance, assets
- **Canteen Manager** - Canteen operations, sales, limited procurement
- **Procurement Officer** - Procurement, supplier management, inventory view
- **Staff** - View-only access to personal information
- **Management** - Read-only access to all reports and dashboards

## Demo Accounts

Use these credentials to test different role perspectives:

| Role | Email | Password |
|------|-------|----------|
| Super Admin | admin@school.com | admin123 |
| HR Manager | hr@school.com | hr123 |
| Finance Manager | finance@school.com | finance123 |
| Inventory Manager | inventory@school.com | inventory123 |
| Canteen Manager | canteen@school.com | canteen123 |
| Workshop Supervisor | workshop@school.com | workshop123 |
| Procurement Officer | procurement@school.com | procurement123 |
| Staff | staff@school.com | staff123 |
| Management | management@school.com | management123 |

## Tech Stack

- **Framework**: React 18 with TypeScript
- **Routing**: React Router DOM
- **State Management**: Zustand with persistence
- **UI Components**: Shadcn/ui (Radix UI + Tailwind CSS)
- **Forms**: React Hook Form
- **Charts**: Recharts
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Notifications**: Sonner

## Key Features by Module

### Attendance Management
- Daily attendance tracking
- Check-in/check-out times
- Status indicators (Present, Late, Absent)
- Filterable by date and department
- Export functionality

### HR Management
- Employee directory with CRUD operations
- Leave request management with approval workflow
- Employee profiles with job information
- Department and position tracking

### Payroll
- Monthly salary processing
- Allowances and deductions tracking
- Overtime calculation
- Payment status management
- Detailed salary breakdowns

### Canteen
- Product inventory management
- Daily sales tracking
- Revenue analytics with charts
- Low stock alerts
- Top selling products analysis

### Inventory
- Stock level monitoring
- Low stock alerts
- Multiple storage locations
- Category-based organization
- Reorder functionality

### Procurement
- Supplier directory with ratings
- Purchase order creation and tracking
- Delivery status monitoring
- Spend analytics

### Workshop
- Equipment inventory
- Maintenance scheduling
- Activity logging
- Equipment condition tracking
- Operational status monitoring

### Assets & Custody
- Asset assignment to staff
- Return tracking
- Condition monitoring
- Assignment history
- Asset availability status

### Reports & Analytics
- Pre-built report templates
- Attendance trends
- Payroll analytics
- Department distribution
- Expense analysis
- Export capabilities

## UI/UX Features

✅ Clean, professional admin panel design  
✅ Responsive layout (desktop-first)  
✅ Left sidebar navigation  
✅ Role-based menu items  
✅ Toast notifications for actions  
✅ Modal dialogs for forms  
✅ Data tables with search and filters  
✅ Loading states and empty states  
✅ Status badges and indicators  
✅ Interactive charts and graphs  
✅ Export functionality (UI simulation)  

## Design Principles

- **Enterprise-level quality** - Professional, not student-style
- **Scalable architecture** - Modular component structure
- **Clean code** - Well-organized and maintainable
- **Clarity & usability** - Intuitive navigation and workflows
- **Consistent spacing & typography** - Cohesive design system
- **Reusable components** - DRY principles applied

## Notes

- All data is mock data for demonstration purposes
- Backend API integration points are ready but use mock responses
- Export features simulate the action (actual file generation not implemented)
- All CRUD operations show success notifications but don't persist to a database
- Role-based permissions are implemented on the frontend (should be enforced on backend in production)

## Getting Started

1. Open the application
2. Use any of the demo accounts listed above to login
3. Explore different modules based on your role's permissions
4. Test various features like adding employees, processing payroll, tracking inventory, etc.

## Security Note

⚠️ This is a demonstration system with hardcoded credentials. In a production environment:
- Implement proper authentication with secure password hashing
- Use JWT tokens with proper expiration
- Enforce role-based permissions on the backend
- Implement API rate limiting
- Add audit logging
- Use HTTPS for all communications
- Implement CSRF protection
- Add input validation and sanitization

---

**Version**: 1.0.0  
**Last Updated**: February 2, 2026
