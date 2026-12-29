import { memo, useMemo } from 'react';
import { NavLink } from 'react-router-dom';
import { useSidebarCollapsed, useSidebarMobileOpen, useUserPermissions, useCurrentUser, useAppActions, hasPermission } from '@/store/useAppStore';
import { NAV_ITEMS } from '@/config/routes';
import { alerts, incidents } from '@/data/mock';
import { cn } from '@/utils/cn';
import { Shield, BarChart3, AlertTriangle, FileWarning, Brain, Search, Bug, Server, Grid3X3, ScrollText, CheckSquare, Globe, Settings, ChevronLeft, ChevronRight, X, LayoutDashboard } from 'lucide-react';

const NAV_ICONS = { executive: <BarChart3 size={18} />, soc: <LayoutDashboard size={18} />, alerts: <AlertTriangle size={18} />, incidents: <FileWarning size={18} />, threatIntel: <Brain size={18} />, iocExplorer: <Search size={18} />, mitre: <Grid3X3 size={18} />, threatMap: <Globe size={18} />, vulnerabilities: <Bug size={18} />, assets: <Server size={18} />, logs: <ScrollText size={18} />, compliance: <CheckSquare size={18} />, settings: <Settings size={18} /> };
const BADGE_COUNTS = { alerts: alerts.filter(a => a.status === 'new').length, incidents: incidents.filter(i => i.status === 'open' || i.status === 'investigating').length };

function SidebarComponent() {
  const collapsed = useSidebarCollapsed();
  const mobileOpen = useSidebarMobileOpen();
  const permissions = useUserPermissions();
  const currentUser = useCurrentUser();
  const { toggleSidebar, setSidebarMobileOpen } = useAppActions();

  const sections = useMemo(() => {
    const visible = NAV_ITEMS.filter(item => hasPermission(permissions, item.permission));
    const grouped = new Map();
    for (const item of visible) { const bucket = grouped.get(item.section); if (bucket) bucket.push(item); else grouped.set(item.section, [item]); }
    return Array.from(grouped, ([name, items]) => ({ name, items }));
  }, [permissions]);

  const closeMobile = () => setSidebarMobileOpen(false);

  return (
    <>
      {mobileOpen && <div className="fixed inset-0 bg-black/60 z-40 lg:hidden" onClick={closeMobile} aria-hidden="true" />}
      <aside className={cn('fixed top-0 left-0 h-full bg-dark-900 border-r border-dark-700 z-50 flex flex-col transition-[width,transform] duration-200 ease-out will-change-transform', collapsed ? 'w-16' : 'w-[260px]', mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0')} aria-label="Main navigation">
        <div className="h-14 flex items-center gap-3 px-4 border-b border-dark-700 shrink-0">
          <div className="w-8 h-8 rounded-lg bg-accent-500 flex items-center justify-center shrink-0"><Shield size={18} className="text-white" /></div>
          {!collapsed && <div className="flex flex-col min-w-0"><span className="text-sm font-semibold text-white truncate">SentinelCore</span><span className="text-[10px] text-dark-400 uppercase tracking-wider">CTI/SOC Platform</span></div>}
          <button onClick={closeMobile} className="ml-auto lg:hidden btn-ghost p-1 rounded" aria-label="Close navigation"><X size={18} /></button>
        </div>
        <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-4 scrollbar-hide">
          {sections.map(section => (
            <div key={section.name}>
              {!collapsed && <div className="px-3 mb-1.5 text-[10px] font-semibold text-dark-500 uppercase tracking-widest">{section.name}</div>}
              <div className="space-y-0.5">{section.items.map(item => {
                const badgeCount = item.badge ? BADGE_COUNTS[item.badge] : 0;
                return (<NavLink key={item.id} to={item.path} onClick={closeMobile} title={collapsed ? item.label : undefined} className={({ isActive }) => cn('sidebar-link w-full', isActive && 'sidebar-link-active', collapsed && 'justify-center px-0')}>
                  <span className="shrink-0">{NAV_ICONS[item.id]}</span>
                  {!collapsed && <><span className="truncate">{item.label}</span>{badgeCount > 0 && <span className="ml-auto text-[10px] font-bold bg-red-500/20 text-red-400 px-1.5 py-0.5 rounded-full tabular-nums">{badgeCount}</span>}</>}
                </NavLink>);
              })}</div>
            </div>
          ))}
        </nav>
        <div className="hidden lg:flex border-t border-dark-700 p-2"><button onClick={toggleSidebar} className="btn-ghost w-full flex items-center justify-center py-2 rounded-md" aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}>{collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}</button></div>
        {!collapsed && currentUser && <div className="border-t border-dark-700 p-3"><div className="flex items-center gap-3"><div className="w-8 h-8 rounded-full bg-dark-600 flex items-center justify-center text-xs font-medium text-dark-200 shrink-0">{currentUser.avatar}</div><div className="min-w-0"><div className="text-sm font-medium text-dark-100 truncate">{currentUser.name}</div><div className="text-[11px] text-dark-400 truncate">{currentUser.role.label}</div></div></div></div>}
      </aside>
    </>
  );
}

export const Sidebar = memo(SidebarComponent);
