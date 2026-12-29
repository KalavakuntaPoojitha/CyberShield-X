import { memo } from 'react';
import { useLiveEvents } from '@/hooks/useRealtime';
import { cn } from '@/utils/cn';
import { AlertTriangle, FileWarning, Activity, Brain, Scan } from 'lucide-react';

const TYPE_ICONS = { alert: <AlertTriangle size={12} />, incident: <FileWarning size={12} />, system: <Activity size={12} />, intel: <Brain size={12} />, scan: <Scan size={12} /> };
const TYPE_COLORS = { alert: 'text-orange-400', incident: 'text-red-400', system: 'text-blue-400', intel: 'text-purple-400', scan: 'text-cyan-400' };
const SEVERITY_STYLES = { critical: 'text-red-400 bg-red-500/10 border-red-500/20', high: 'text-amber-400 bg-amber-500/14 border-amber-500/22', medium: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20', low: 'text-green-400 bg-green-500/10 border-green-500/20', info: 'text-blue-400 bg-blue-500/10 border-blue-500/20' };

function formatClock(date) { return date.toLocaleTimeString('en-US', { hour12: false }); }

const EventRow = memo(function EventRow({ event, isNewest }) {
  return (
    <li className={cn('px-3 py-2 hover:bg-dark-700/30 transition-colors', isNewest && 'motion-safe:animate-row-in')}>
      <div className="flex items-start gap-2">
        <span className={cn('mt-0.5 shrink-0', TYPE_COLORS[event.type])}>{TYPE_ICONS[event.type]}</span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2"><span className={cn('badge text-[10px] px-1.5 py-0 border', SEVERITY_STYLES[event.severity])}>{event.severity}</span><time className="text-[10px] text-dark-500 tabular-nums">{formatClock(event.timestamp)}</time></div>
          <p className="text-sm text-dark-100 truncate mt-0.5">{event.title}</p><p className="text-xs text-dark-400 truncate">{event.message}</p><span className="text-[10px] text-dark-500">{event.source}</span>
        </div>
      </div>
    </li>
  );
});

export const LiveEventFeed = memo(function LiveEventFeed({ maxItems = 15, className, showHeader = true, compact = false }) {
  const events = useLiveEvents(maxItems);
  return (
    <section className={cn('card flex flex-col', className)} aria-label="Live security event stream">
      {showHeader && <div className="card-header shrink-0"><div className="flex items-center gap-2"><span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 motion-safe:animate-ping" /><span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" /></span><h3 className="text-sm font-medium text-white">Live Event Stream</h3></div><span className="text-xs text-dark-400 tabular-nums">{events.length} events</span></div>}
      <div className={cn('overflow-y-auto', compact ? 'h-[300px]' : 'h-[460px]')} aria-live="polite"><ul className="divide-y divide-dark-700/50">{events.map((event, index) => <EventRow key={event.id} event={event} isNewest={index === 0} />)}</ul></div>
    </section>
  );
});
