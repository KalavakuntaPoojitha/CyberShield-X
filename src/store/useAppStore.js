import { create } from 'zustand';
import { useShallow } from 'zustand/react/shallow';
import { notifications as seedNotifications, userRoles } from '@/data/mock';

const USER_PROFILES = {
  soc_analyst: { id: 'u1', name: 'Sarah Chen', email: 'sarah.chen@sentinelcore.io', avatar: 'SC' },
  incident_responder: { id: 'u2', name: 'Marcus Webb', email: 'marcus.webb@sentinelcore.io', avatar: 'MW' },
  threat_intel: { id: 'u3', name: 'Diana Torres', email: 'diana.torres@sentinelcore.io', avatar: 'DT' },
  security_manager: { id: 'u4', name: 'Robert Kim', email: 'robert.kim@sentinelcore.io', avatar: 'RK' },
  compliance_officer: { id: 'u5', name: 'Patricia Lane', email: 'patricia.lane@sentinelcore.io', avatar: 'PL' },
  executive: { id: 'u6', name: 'David Marshall', email: 'david.marshall@sentinelcore.io', avatar: 'DM' },
  admin: { id: 'u7', name: 'Alex Rivera', email: 'alex.rivera@sentinelcore.io', avatar: 'AR' },
};

export const useAppStore = create((set) => ({
  isAuthenticated: false, currentUser: null,
  login: (roleId) => {
    const role = userRoles.find(r => r.id === roleId);
    const profile = USER_PROFILES[roleId];
    if (!role || !profile) return;
    set({ isAuthenticated: true, currentUser: { ...profile, role }, notifications: seedNotifications.map(n => ({ ...n })) });
  },
  logout: () => set({ isAuthenticated: false, currentUser: null, sidebarMobileOpen: false, searchOpen: false }),
  sidebarCollapsed: false, sidebarMobileOpen: false,
  toggleSidebar: () => set(s => ({ sidebarCollapsed: !s.sidebarCollapsed })),
  setSidebarMobileOpen: (open) => set({ sidebarMobileOpen: open }),
  notifications: seedNotifications.map(n => ({ ...n })),
  markNotificationRead: (id) => set(s => {
    const target = s.notifications.find(n => n.id === id);
    if (!target || target.read) return s;
    return { notifications: s.notifications.map(n => (n.id === id ? { ...n, read: true } : n)) };
  }),
  markAllRead: () => set(s => {
    if (s.notifications.every(n => n.read)) return s;
    return { notifications: s.notifications.map(n => (n.read ? n : { ...n, read: true })) };
  }),
  searchOpen: false, setSearchOpen: (open) => set({ searchOpen: open }),
  timeRange: '24h', setTimeRange: (range) => set({ timeRange: range }),
}));

export const useIsAuthenticated = () => useAppStore(s => s.isAuthenticated);
export const useCurrentUser = () => useAppStore(s => s.currentUser);
export const useUserPermissions = () => useAppStore(s => s.currentUser?.role.permissions);
export const useSidebarCollapsed = () => useAppStore(s => s.sidebarCollapsed);
export const useSidebarMobileOpen = () => useAppStore(s => s.sidebarMobileOpen);
export const useNotifications = () => useAppStore(s => s.notifications);
export const useUnreadCount = () => useAppStore(s => s.notifications.reduce((total, n) => (n.read ? total : total + 1), 0));
export const useSearchOpen = () => useAppStore(s => s.searchOpen);

export const useAppActions = () => useAppStore(useShallow(s => ({
  login: s.login, logout: s.logout, toggleSidebar: s.toggleSidebar, setSidebarMobileOpen: s.setSidebarMobileOpen,
  markNotificationRead: s.markNotificationRead, markAllRead: s.markAllRead, setSearchOpen: s.setSearchOpen, setTimeRange: s.setTimeRange,
})));

export function hasPermission(permissions, required) {
  if (!required) return true;
  if (!permissions) return false;
  return permissions.includes('*') || permissions.includes(required);
}
