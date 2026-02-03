import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { LoginPage } from '@/pages/LoginPage';
import { DashboardPage } from '@/pages/DashboardPage';
import { AttendancePage } from '@/pages/AttendancePage';
import { HRPage } from '@/pages/HRPage';
import { PayrollPage } from '@/pages/PayrollPage';
import { CanteenPage } from '@/pages/CanteenPage';
import { InventoryPage } from '@/pages/InventoryPage';
import { ProcurementPage } from '@/pages/ProcurementPage';
import { WorkshopPage } from '@/pages/WorkshopPage';
import { AssetsPage } from '@/pages/AssetsPage';
import { ReportsPage } from '@/pages/ReportsPage';
import { UnauthorizedPage } from '@/pages/UnauthorizedPage';
import { Layout } from '@/components/Layout';
import { ModuleGuard } from '@/components/guards/ModuleGuard';
import { Toaster } from 'sonner';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

export default function App() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route
            path="/login"
            element={
              isAuthenticated ? <Navigate to="/dashboard" replace /> : <LoginPage />
            }
          />
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<DashboardPage />} />
            <Route
              path="attendance"
              element={
                <ModuleGuard path="/attendance">
                  <AttendancePage />
                </ModuleGuard>
              }
            />
            <Route
              path="hr"
              element={
                <ModuleGuard path="/hr">
                  <HRPage />
                </ModuleGuard>
              }
            />
            <Route
              path="payroll"
              element={
                <ModuleGuard path="/payroll">
                  <PayrollPage />
                </ModuleGuard>
              }
            />
            <Route
              path="canteen"
              element={
                <ModuleGuard path="/canteen">
                  <CanteenPage />
                </ModuleGuard>
              }
            />
            <Route
              path="inventory"
              element={
                <ModuleGuard path="/inventory">
                  <InventoryPage />
                </ModuleGuard>
              }
            />
            <Route
              path="procurement"
              element={
                <ModuleGuard path="/procurement">
                  <ProcurementPage />
                </ModuleGuard>
              }
            />
            <Route
              path="workshop"
              element={
                <ModuleGuard path="/workshop">
                  <WorkshopPage />
                </ModuleGuard>
              }
            />
            <Route
              path="assets"
              element={
                <ModuleGuard path="/assets">
                  <AssetsPage />
                </ModuleGuard>
              }
            />
            <Route
              path="reports"
              element={
                <ModuleGuard path="/reports">
                  <ReportsPage />
                </ModuleGuard>
              }
            />
          </Route>
          <Route path="/unauthorized" element={<UnauthorizedPage />} />
          <Route path="*" element={<Navigate to={isAuthenticated ? '/dashboard' : '/login'} replace />} />
        </Routes>
      </BrowserRouter>
      <Toaster />
    </>
  );
}
