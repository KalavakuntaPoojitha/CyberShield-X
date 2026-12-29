import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { alerts, incidents, analysts } from '@/data/mock';
import { useLiveMetrics, useInterval } from '@/hooks/useRealtime';
import { CHART_COLORS, TOOLTIP_STYLE, AXIS_TICK_SM } from '@/config/chartTheme';
import { LiveEventFeed } from '@/components/ui/LiveEventFeed';
import { NetworkActivityChart, SystemHealthIndicators } from '@/components/ui/LiveMetrics';
import { SeverityBadge } from '@/components/ui/SeverityBadge';
import { cn } from '@/utils/cn';
import { AlertTriangle, Clock, CheckCircle, Eye, Shield, TrendingUp } from 'lucide-react';

const statusColors = { available:'bg-green-500', busy:'bg-yellow-500', offline:'bg-dark-500' };
const alertStatusMap = { new:'text-red-400 bg-red-500/10', acknowledged:'text-yellow-400 bg-yellow-500/10', investigating:'text-blue-400 bg-blue-500/10', resolved:'text-green-400 bg-green-500/10', false_positive:'text-dark-400 bg-dark-600' };

export default function SOCDashboard() {
  const [queueFilter,setQueueFilter] = useState('all');
  const metrics = useLiveMetrics();
  const [alertCounts,setAlertCounts] = useState({ new:alerts.filter(a=>a.status==='new').length, investigating:alerts.filter(a=>a.status==='investigating').length, resolvedToday:23 });
  useInterval(()=>setAlertCounts(p=>({new:Math.max(0,p.new+(Math.random()>0.6?1:Math.random()>0.3?0:-1)),investigating:Math.max(0,p.investigating+(Math.random()>0.7?1:Math.random()>0.4?0:-1)),resolvedToday:p.resolvedToday+(Math.random()>0.8?1:0)})),8000);
  const [hourlyAlerts,setHourlyAlerts] = useState(()=>Array.from({length:24},(_,i)=>({hour:`${String(i).padStart(2,'0')}:00`,alerts:Math.floor(Math.random()*15)+3,investigated:Math.floor(Math.random()*10)+1})));
  useInterval(()=>{const h=new Date().getHours();setHourlyAlerts(p=>{if(Math.random()>0.5)return p;return p.map((v,i)=>i===h?{...v,alerts:v.alerts+1,investigated:v.investigated+(Math.random()>0.6?1:0)}:v)})},6000);
  const filteredAlerts = queueFilter==='all'?alerts:alerts.filter(a=>a.status===queueFilter);
  const formatTime = (ts)=>new Date(ts).toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit',hour12:false});

  return (
    <div className="space-y-6">
      <div className="page-header flex items-center justify-between flex-wrap gap-2"><div><h1 className="page-title">SOC Dashboard</h1><p className="page-subtitle">Real-time security operations overview</p></div><div className="flex items-center gap-3"><span className="relative flex h-2.5 w-2.5"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"/><span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"/></span><span className="text-xs text-dark-300">Live Feed Active</span></div></div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="stat-card"><div className="flex items-center gap-2"><AlertTriangle size={14} className="text-red-400"/><span className="stat-label">New Alerts</span></div><div className="flex items-baseline gap-2"><span className="stat-value text-red-400">{alertCounts.new}</span>{alertCounts.new>5&&<TrendingUp size={14} className="text-red-400"/>}</div><span className="text-xs text-dark-400">Awaiting triage</span></div>
        <div className="stat-card"><div className="flex items-center gap-2"><Eye size={14} className="text-blue-400"/><span className="stat-label">Investigating</span></div><span className="stat-value text-blue-400">{alertCounts.investigating}</span><span className="text-xs text-dark-400">Active investigations</span></div>
        <div className="stat-card"><div className="flex items-center gap-2"><CheckCircle size={14} className="text-green-400"/><span className="stat-label">Resolved Today</span></div><div className="flex items-baseline gap-2"><span className="stat-value text-green-400">{alertCounts.resolvedToday}</span><TrendingUp size={12} className="text-green-400"/></div><span className="text-xs text-dark-400">Closed this shift</span></div>
        <div className="stat-card"><div className="flex items-center gap-2"><Clock size={14} className="text-yellow-400"/><span className="stat-label">MTTR</span></div><span className="stat-value text-yellow-400">{Math.round(metrics.avgResponseTime)}m</span><span className="text-xs text-dark-400">Mean time to respond</span></div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="card lg:col-span-2"><div className="card-header"><h3 className="text-sm font-medium text-white">Alert Queue</h3><div className="flex gap-1">{['all','new','investigating','acknowledged'].map(s=><button key={s} onClick={()=>setQueueFilter(s)} className={cn('tab text-xs py-1 px-2 border-b-0 rounded',queueFilter===s&&'bg-dark-700 text-white')}>{s==='all'?'All':s.charAt(0).toUpperCase()+s.slice(1)}</button>)}</div></div><div className="overflow-y-auto max-h-[420px]"><table className="data-table"><thead><tr><th>Severity</th><th>Alert</th><th>Source</th><th>Status</th><th>Time</th><th>Assignee</th></tr></thead><tbody>{filteredAlerts.map(a=><tr key={a.id}><td><SeverityBadge severity={a.severity}/></td><td><div className="max-w-[280px]"><p className="text-sm text-dark-100 truncate">{a.title}</p><p className="text-xs text-dark-500">{a.id} • {a.affectedAsset}</p></div></td><td className="text-xs text-dark-300">{a.source}</td><td><span className={cn('badge',alertStatusMap[a.status])}>{a.status.replace('_',' ')}</span></td><td className="text-xs text-dark-400 tabular-nums">{formatTime(a.timestamp)}</td><td className="text-xs text-dark-300">{a.assignee||'—'}</td></tr>)}</tbody></table></div></div>
        <LiveEventFeed maxItems={12} compact className="lg:row-span-2"/>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="card lg:col-span-2"><div className="card-header"><h3 className="text-sm font-medium text-white">Hourly Alert Volume</h3><span className="text-xs text-dark-400">Live updating</span></div><div className="card-body"><ResponsiveContainer width="100%" height={200}><BarChart data={hourlyAlerts}><CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid}/><XAxis dataKey="hour" tick={AXIS_TICK_SM} tickLine={false} axisLine={false} interval={3}/><YAxis tick={AXIS_TICK_SM} tickLine={false} axisLine={false}/><Tooltip {...TOOLTIP_STYLE}/><Bar dataKey="alerts" fill={CHART_COLORS.primary} radius={[2,2,0,0]} maxBarSize={16}/></BarChart></ResponsiveContainer></div></div>
        <div className="card"><div className="card-header"><h3 className="text-sm font-medium text-white">Network Activity</h3></div><div className="card-body"><NetworkActivityChart/><div className="mt-4"><SystemHealthIndicators/></div></div></div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="card"><div className="card-header"><h3 className="text-sm font-medium text-white">Team Status</h3><Shield size={14} className="text-dark-400"/></div><div className="card-body space-y-3">{analysts.map(a=><div key={a.id} className="flex items-center gap-3 p-2 rounded-md hover:bg-dark-700/30 transition-colors"><div className="relative"><div className="w-9 h-9 rounded-full bg-dark-600 flex items-center justify-center text-xs font-medium text-dark-200">{a.avatar}</div><span className={cn('absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-dark-800',statusColors[a.status])}/></div><div className="flex-1 min-w-0"><p className="text-sm text-dark-100 truncate">{a.name}</p><p className="text-xs text-dark-400">{a.role}</p></div><div className="text-right"><p className="text-sm font-medium text-dark-100">{a.openCases}</p><p className="text-[10px] text-dark-400">open</p></div></div>)}</div></div>
        <div className="card"><div className="card-header"><h3 className="text-sm font-medium text-white">Open Investigations</h3><span className="text-xs text-dark-400">{incidents.filter(i=>i.status==='investigating'||i.status==='open').length} active</span></div><div className="card-body overflow-x-auto"><table className="data-table"><thead><tr><th>ID</th><th>Severity</th><th>Incident</th><th>Status</th><th>TTD</th></tr></thead><tbody>{incidents.filter(i=>i.status!=='closed'&&i.status!=='resolved').map(inc=><tr key={inc.id}><td className="text-xs text-accent-400 font-mono">{inc.id}</td><td><SeverityBadge severity={inc.severity}/></td><td><p className="text-sm text-dark-100 max-w-[200px] truncate">{inc.title}</p></td><td><span className={cn('badge',inc.status==='investigating'?'text-blue-400 bg-blue-500/10':inc.status==='contained'?'text-yellow-400 bg-yellow-500/10':'text-red-400 bg-red-500/10')}>{inc.status}</span></td><td className="text-xs text-dark-400">{inc.ttd}m</td></tr>)}</tbody></table></div></div>
      </div>
    </div>
  );
}
