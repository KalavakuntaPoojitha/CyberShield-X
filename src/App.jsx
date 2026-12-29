import { lazy, Suspense } from 'react';
import { HashRouter, Routes, Route, Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAppStore } from '@/store/useAppStore';
import { ROUTES, APP_SEGMENTS, getDefaultRouteForRole } from '@/config/routes';
import { LandingPage } from '@/pages/LandingPage';
import { LoginPage } from '@/pages/LoginPage';
import { AppLayout } from '@/components/layout/AppLayout';
import { LoadingScreen } from '@/components/ui/LoadingScreen';
import { ErrorBoundary } from '@/components/ui/ErrorBoundary';

const ExecutiveDashboard = lazy(() => import('@/pages/ExecutiveDashboard'));
const SOCDashboard = lazy(() => import('@/pages/SOCDashboard'));
const AlertsPage = lazy(() => import('@/pages/AlertsPage'));
const IncidentsPage = lazy(() => import('@/pages/IncidentsPage'));
const ThreatIntelPage = lazy(() => import('@/pages/ThreatIntelPage'));
const IOCExplorer = lazy(() => import('@/pages/IOCExplorer'));
const VulnerabilitiesPage = lazy(() => import('@/pages/VulnerabilitiesPage'));
const AssetsPage = lazy(() => import('@/pages/AssetsPage'));
const MitreAttackPage = lazy(() => import('@/pages/MitreAttackPage'));
const LogExplorer = lazy(() => import('@/pages/LogExplorer'));
const CompliancePage = lazy(() => import('@/pages/CompliancePage'));
const ThreatMapPage = lazy(() => import('@/pages/ThreatMapPage'));
const SettingsPage = lazy(() => import('@/pages/SettingsPage'));

function ProtectedShell() {
  const isAuthenticated = useAppStore(s => s.isAuthenticated);
  const location = useLocation();
  if (!isAuthenticated) return <Navigate to={ROUTES.login} replace state={{ from: location.pathname }} />;
  return <AppLayout><ErrorBoundary><Suspense fallback={<LoadingScreen />}><Outlet /></Suspense></ErrorBoundary></AppLayout>;
}

function RoleLandingRedirect() {
  const roleName = useAppStore(s => s.currentUser?.role.name);
  return <Navigate to={getDefaultRouteForRole(roleName)} replace />;
}

function PublicOnly({ children }) {
  const isAuthenticated = useAppStore(s => s.isAuthenticated);
  if (isAuthenticated) return <Navigate to={ROUTES.app} replace />;
  return <>{children}</>;
}

export default function App() {
  return (
    <HashRouter>
      <ErrorBoundary>
        <Routes>
          <Route path={ROUTES.home} element={<PublicOnly><LandingPage /></PublicOnly>} />
          <Route path={ROUTES.login} element={<PublicOnly><LoginPage /></PublicOnly>} />
          <Route path={ROUTES.app} element={<ProtectedShell />}>
            <Route index element={<RoleLandingRedirect />} />
            <Route path={APP_SEGMENTS.executive} element={<ExecutiveDashboard />} />
            <Route path={APP_SEGMENTS.soc} element={<SOCDashboard />} />
            <Route path={APP_SEGMENTS.alerts} element={<AlertsPage />} />
            <Route path={APP_SEGMENTS.incidents} element={<IncidentsPage />} />
            <Route path={APP_SEGMENTS.threatIntel} element={<ThreatIntelPage />} />
            <Route path={APP_SEGMENTS.iocExplorer} element={<IOCExplorer />} />
            <Route path={APP_SEGMENTS.mitre} element={<MitreAttackPage />} />
            <Route path={APP_SEGMENTS.threatMap} element={<ThreatMapPage />} />
            <Route path={APP_SEGMENTS.vulnerabilities} element={<VulnerabilitiesPage />} />
            <Route path={APP_SEGMENTS.assets} element={<AssetsPage />} />
            <Route path={APP_SEGMENTS.logs} element={<LogExplorer />} />
            <Route path={APP_SEGMENTS.compliance} element={<CompliancePage />} />
            <Route path={APP_SEGMENTS.settings} element={<SettingsPage />} />
            <Route path="*" element={<RoleLandingRedirect />} />
          </Route>
          <Route path="*" element={<Navigate to={ROUTES.home} replace />} />
        </Routes>
      </ErrorBoundary>
    </HashRouter>
  );
}
