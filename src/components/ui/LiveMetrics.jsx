import { memo, useMemo } from 'react';
import { useLiveMetrics, useNetworkActivity, useLiveClock } from '@/hooks/useRealtime';
import { cn } from '@/utils/cn';
import { Activity, Shield, Clock, Zap, Server, Wifi } from 'lucide-react';

const MetricChip = memo(function MetricChip({ icon, label, value, valueClass }) {
  return (<div className="flex items-center gap-1.5 shrink-0">{icon}<span>{label}:</span><span className={cn('font-medium tabular-nums', valueClass ?? 'text-dark-100')}>{value}</span></div>);
});

const MetricsClock = memo(function MetricsClock() {
  const now = useLiveClock();
  return (<div className="flex items-center gap-1.5 shrink-0"><Clock size={12} className="text-dark-400" /><span className="tabular-nums">{now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })}</span><span className="tabular-nums text-dark-100 font-medium">{now.toLocaleTimeString('en-US', { hour12: false, timeZone: 'UTC' })} UTC</span></div>);
});

export const LiveMetricsBar = memo(function LiveMetricsBar() {
  const metrics = useLiveMetrics();
  return (
    <div className="flex items-center gap-6 text-xs text-dark-300 overflow-x-auto scrollbar-hide">
      <MetricsClock />
      <div className="h-4 w-px bg-dark-700 shrink-0" aria-hidden="true" />
      <MetricChip icon={<Activity size={12} className="text-accent-400" />} label="Alerts/min" value={metrics.alertsPerMinute.toFixed(1)} />
      <MetricChip icon={<Shield size={12} className={metrics.activeThreats > 5 ? 'text-red-400' : 'text-green-400'} />} label="Active threats" value={String(metrics.activeThreats)} valueClass={metrics.activeThreats > 5 ? 'text-red-400' : 'text-dark-100'} />
      <MetricChip icon={<Zap size={12} className="text-yellow-400" />} label="Events" value={metrics.eventsProcessed.toLocaleString()} />
      <MetricChip icon={<Server size={12} className={metrics.systemHealth >= 98 ? 'text-green-400' : 'text-yellow-400'} />} label="Health" value={`${metrics.systemHealth.toFixed(1)}%`} valueClass={metrics.systemHealth >= 98 ? 'text-green-400' : 'text-yellow-400'} />
    </div>
  );
});

export const NetworkActivityChart = memo(function NetworkActivityChart({ className }) {
  const data = useNetworkActivity();
  const { bars, current } = useMemo(() => { const max = Math.max(...data); const min = Math.min(...data); const range = max - min || 1; return { bars: data.map(v => Math.max(4, ((v - min) / range) * 100)), current: data[data.length - 1] }; }, [data]);
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <div className="flex items-center justify-between text-xs"><span className="text-dark-400 flex items-center gap-1.5"><Wifi size={12} className="text-accent-400" />Network activity</span><span className="text-dark-100 tabular-nums">{current.toFixed(0)}%</span></div>
      <div className="h-12 flex items-end gap-px">{bars.map((height, i) => <div key={i} className={cn('flex-1 rounded-t-sm motion-safe:transition-[height] motion-safe:duration-500', i === bars.length - 1 ? 'bg-accent-400' : 'bg-accent-500/40')} style={{ height: `${height}%` }} />)}</div>
    </div>
  );
});

export const SystemHealthIndicators = memo(function SystemHealthIndicators() {
  const metrics = useLiveMetrics();
  const systems = useMemo(() => { const h = metrics.systemHealth; return [{ name: 'SIEM', uptime: 99.97, degraded: h < 97 },{ name: 'EDR', uptime: 99.99, degraded: false },{ name: 'NDR', uptime: 99.95, degraded: h < 97.5 },{ name: 'Firewall', uptime: 100, degraded: false },{ name: 'Threat Intel', uptime: 99.9, degraded: h < 96.5 }]; }, [metrics.systemHealth]);
  return (<div className="grid grid-cols-5 gap-2">{systems.map(sys => (<div key={sys.name} className="text-center p-2 rounded-lg bg-dark-900"><div className={cn('w-2.5 h-2.5 rounded-full mx-auto mb-1.5', sys.degraded ? 'bg-yellow-500' : 'bg-green-500')} /><p className="text-xs font-medium text-dark-100">{sys.name}</p><p className="text-[10px] text-dark-400 tabular-nums">{sys.uptime.toFixed(2)}%</p></div>))}</div>);
});
