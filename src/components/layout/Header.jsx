import { memo, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useNotifications, useUnreadCount, useAppActions } from '@/store/useAppStore';
import { useLiveClock, useLatestEvent, formatRelative } from '@/hooks/useRealtime';
import { useToast } from '@/components/ui/Toast';
import { ROUTES } from '@/config/routes';
import { cn } from '@/utils/cn';
import { Menu, Search, Bell, LogOut, Clock } from 'lucide-react';

const HeaderClock = memo(function HeaderClock() {
  const now = useLiveClock();
  const stamp = `${now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' })} ${now.toLocaleTimeString('en-US', { hour12: false, timeZone: 'UTC' })} UTC`;
  return <div className="hidden lg:flex items-center gap-1.5 text-xs text-dark-400 mr-2"><Clock size={12} /><time className="tabular-nums">{stamp}</time></div>;
});

const CriticalEventToaster = memo(function CriticalEventToaster() {
  const latestEvent = useLatestEvent();
  const { addToast } = useToast();
  const seenRef = useRef(null);
  const readyRef = useRef(false);
  useEffect(() => {
    if (!latestEvent) return;
    if (!readyRef.current) { readyRef.current = true; seenRef.current = latestEvent.id; return; }
    if (latestEvent.id === seenRef.current) return;
    seenRef.current = latestEvent.id;
    if (latestEvent.severity === 'critical' || latestEvent.severity === 'high') {
      addToast({ type: latestEvent.severity === 'critical' ? 'error' : 'warning', title: latestEvent.title, message: `${latestEvent.source} — ${latestEvent.message}`, duration: 6000 });
    }
  }, [latestEvent, addToast]);
  return null;
});

const NotificationPanel = memo(function NotificationPanel({ onClose }) {
  const notifications = useNotifications();
  const unread = useUnreadCount();
  const { markNotificationRead, markAllRead } = useAppActions();
  const navigate = useNavigate();
  const now = useLiveClock();
  return (
    <div className="absolute right-0 top-12 w-96 max-w-[calc(100vw-2rem)] bg-dark-800 border border-dark-700 rounded-lg shadow-xl overflow-hidden" role="dialog" aria-label="Notifications">
      <div className="flex items-center justify-between px-4 py-3 border-b border-dark-700"><h2 className="text-sm font-semibold text-white">Notifications</h2>{unread > 0 && <button onClick={markAllRead} className="text-xs text-accent-400 hover:text-accent-300">Mark all read</button>}</div>
      <ul className="max-h-80 overflow-y-auto divide-y divide-dark-700">{notifications.slice(0, 8).map(n => (
        <li key={n.id}><button onClick={() => { markNotificationRead(n.id); if (n.actionUrl) navigate(n.actionUrl); onClose(); }} className={cn('w-full text-left px-4 py-3 hover:bg-dark-700/50 transition-colors', !n.read && 'bg-dark-700/20')}>
          <div className="flex items-start gap-3">{!n.read && <span className="w-2 h-2 rounded-full bg-accent-500 mt-1.5 shrink-0" />}<div className="min-w-0 flex-1"><p className={cn('text-sm truncate', !n.read ? 'text-white font-medium' : 'text-dark-200')}>{n.title}</p><p className="text-xs text-dark-400 mt-0.5 line-clamp-2">{n.message}</p><p className="text-xs text-dark-500 mt-1">{formatRelative(n.timestamp, now)}</p></div></div>
        </button></li>
      ))}</ul>
    </div>
  );
});

function HeaderComponent() {
  const unread = useUnreadCount();
  const { setSidebarMobileOpen, logout, setSearchOpen } = useAppActions();
  const navigate = useNavigate();
  const [notifOpen, setNotifOpen] = useState(false);
  const notifRef = useRef(null);

  useEffect(() => { if (!notifOpen) return; const h = (e) => { if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false); }; document.addEventListener('mousedown', h); return () => document.removeEventListener('mousedown', h); }, [notifOpen]);
  useEffect(() => { const h = (e) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setSearchOpen(true); } }; document.addEventListener('keydown', h); return () => document.removeEventListener('keydown', h); }, [setSearchOpen]);

  return (
    <header className="h-14 bg-dark-900 border-b border-dark-700 flex items-center justify-between px-4 shrink-0 z-30">
      <CriticalEventToaster />
      <div className="flex items-center gap-3">
        <button onClick={() => setSidebarMobileOpen(true)} className="lg:hidden btn-ghost p-2 rounded-md" aria-label="Open navigation"><Menu size={20} /></button>
        <button onClick={() => setSearchOpen(true)} className="flex items-center gap-2 bg-dark-800 border border-dark-700 rounded-md px-3 py-1.5 text-sm text-dark-400 hover:border-dark-500 transition-colors min-w-[200px] lg:min-w-[320px]" aria-label="Open search"><Search size={14} /><span className="hidden sm:inline">Search alerts, incidents, IOCs...</span><span className="sm:hidden">Search...</span><kbd className="hidden md:inline-flex ml-auto text-[10px] font-medium bg-dark-700 text-dark-400 px-1.5 py-0.5 rounded">⌘K</kbd></button>
      </div>
      <div className="flex items-center gap-2">
        <div className="hidden md:flex items-center gap-2 mr-3 text-xs text-dark-400"><span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 motion-safe:animate-ping" /><span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" /></span><span>Live</span></div>
        <HeaderClock />
        <div className="relative" ref={notifRef}>
          <button onClick={() => setNotifOpen(o => !o)} className="btn-ghost p-2 rounded-md relative" aria-label={`Notifications, ${unread} unread`}><Bell size={18} />{unread > 0 && <span className="absolute top-1 right-1 min-w-4 h-4 px-1 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center tabular-nums">{unread}</span>}</button>
          {notifOpen && <NotificationPanel onClose={() => setNotifOpen(false)} />}
        </div>
        <button onClick={() => { logout(); navigate(ROUTES.home, { replace: true }); }} className="btn-ghost p-2 rounded-md" aria-label="Sign out"><LogOut size={18} /></button>
      </div>
    </header>
  );
}

export const Header = memo(HeaderComponent);
