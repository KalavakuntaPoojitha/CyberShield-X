import { memo, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { SearchModal } from '@/components/ui/SearchModal';
import { ToastProvider } from '@/components/ui/Toast';
import { LiveMetricsBar } from '@/components/ui/LiveMetrics';
import { useSidebarCollapsed } from '@/store/useAppStore';
import { PAGE_TITLES } from '@/config/routes';
import { cn } from '@/utils/cn';

const ShellChrome = memo(function ShellChrome({ children }) {
  const collapsed = useSidebarCollapsed();
  const location = useLocation();
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
    const pageTitle = PAGE_TITLES[location.pathname];
    document.title = pageTitle ? `${pageTitle} · SentinelCore` : 'SentinelCore — CTI/SOC Platform';
  }, [location.pathname]);

  return (
    <div className="h-screen flex overflow-hidden bg-dark-950">
      <Sidebar />
      <div className={cn('flex-1 flex flex-col min-w-0 transition-[margin] duration-200 ease-out', collapsed ? 'lg:ml-16' : 'lg:ml-[260px]')}>
        <Header />
        <div className="px-4 py-2 border-b border-dark-700 bg-dark-900/50 shrink-0"><LiveMetricsBar /></div>
        <main ref={scrollRef} id="main-content" className="flex-1 overflow-y-auto overscroll-contain p-4 lg:p-6 [scrollbar-gutter:stable]">{children}</main>
      </div>
      <SearchModal />
    </div>
  );
});

export function AppLayout({ children }) {
  return (
    <ToastProvider>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[300] focus:px-3 focus:py-2 focus:rounded-md focus:bg-accent-500 focus:text-white focus:text-sm">Skip to main content</a>
      <ShellChrome>{children}</ShellChrome>
    </ToastProvider>
  );
}
