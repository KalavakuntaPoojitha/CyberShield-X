import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSearchOpen, useAppActions } from '@/store/useAppStore';
import { ROUTES } from '@/config/routes';
import { alerts, incidents, iocs, assets } from '@/data/mock';
import { Search, X, AlertTriangle, FileWarning, Fingerprint, Server } from 'lucide-react';
import { cn } from '@/utils/cn';

function buildResults(query) {
  if (!query || query.length < 2) return [];
  const q = query.toLowerCase();
  const results = [];
  alerts.filter(a => a.title.toLowerCase().includes(q) || a.id.toLowerCase().includes(q)).slice(0, 3).forEach(a => results.push({ id: a.id, title: a.title, subtitle: `${a.severity.toUpperCase()} • ${a.source}`, type: 'alert', path: ROUTES.alerts }));
  incidents.filter(i => i.title.toLowerCase().includes(q) || i.id.toLowerCase().includes(q)).slice(0, 3).forEach(i => results.push({ id: i.id, title: i.title, subtitle: `${i.severity.toUpperCase()} • ${i.status}`, type: 'incident', path: ROUTES.incidents }));
  iocs.filter(i => i.value.toLowerCase().includes(q)).slice(0, 3).forEach(i => results.push({ id: i.id, title: i.value, subtitle: `${i.type.toUpperCase()} • ${i.severity}`, type: 'ioc', path: ROUTES.iocExplorer }));
  assets.filter(a => a.hostname.toLowerCase().includes(q) || a.ip.includes(q)).slice(0, 3).forEach(a => results.push({ id: a.id, title: a.hostname, subtitle: `${a.ip} • ${a.type}`, type: 'asset', path: ROUTES.assets }));
  return results;
}

const typeIcons = { alert: <AlertTriangle size={14} className="text-orange-400" />, incident: <FileWarning size={14} className="text-red-400" />, ioc: <Fingerprint size={14} className="text-purple-400" />, asset: <Server size={14} className="text-blue-400" /> };

export function SearchModal() {
  const searchOpen = useSearchOpen();
  const { setSearchOpen } = useAppActions();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);
  const navigate = useNavigate();
  const results = buildResults(query);

  useEffect(() => { if (searchOpen) { setQuery(''); setSelectedIndex(0); setTimeout(() => inputRef.current?.focus(), 50); } }, [searchOpen]);
  useEffect(() => { setSelectedIndex(0); }, [query]);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setSelectedIndex(i => Math.min(i + 1, results.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setSelectedIndex(i => Math.max(i - 1, 0)); }
    else if (e.key === 'Enter' && results[selectedIndex]) { navigate(results[selectedIndex].path); setSearchOpen(false); }
    else if (e.key === 'Escape') { setSearchOpen(false); }
  };

  if (!searchOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh]">
      <div className="fixed inset-0 bg-black/70" onClick={() => setSearchOpen(false)} />
      <div className="relative w-full max-w-2xl mx-4 bg-dark-800 border border-dark-600 rounded-xl shadow-2xl overflow-hidden" role="dialog" aria-label="Search">
        <div className="flex items-center gap-3 px-4 border-b border-dark-700"><Search size={18} className="text-dark-400 shrink-0" /><input ref={inputRef} type="text" value={query} onChange={e => setQuery(e.target.value)} onKeyDown={handleKeyDown} placeholder="Search alerts, incidents, IOCs, assets..." className="flex-1 bg-transparent py-4 text-sm text-white placeholder:text-dark-400 focus:outline-none" /><button onClick={() => setSearchOpen(false)} className="btn-ghost p-1 rounded"><X size={16} /></button></div>
        {results.length > 0 ? (<div className="max-h-80 overflow-y-auto py-2" role="listbox">{results.map((r, i) => (<button key={r.id} onClick={() => { navigate(r.path); setSearchOpen(false); }} className={cn('w-full text-left px-4 py-2.5 flex items-center gap-3 hover:bg-dark-700/50 transition-colors', i === selectedIndex && 'bg-dark-700/50')} role="option" aria-selected={i === selectedIndex}>{typeIcons[r.type]}<div className="min-w-0 flex-1"><p className="text-sm text-white truncate">{r.title}</p><p className="text-xs text-dark-400 truncate">{r.subtitle}</p></div><span className="text-[10px] text-dark-500 uppercase">{r.type}</span></button>))}</div>)
        : query.length >= 2 ? <div className="py-8 text-center text-sm text-dark-400">No results found for &quot;{query}&quot;</div>
        : <div className="py-8 text-center text-sm text-dark-400"><p>Type at least 2 characters to search</p><div className="mt-3 flex flex-wrap justify-center gap-2">{['cobalt', 'WS-142', '185.220', 'phishing'].map(term => <button key={term} onClick={() => setQuery(term)} className="text-xs bg-dark-700 text-dark-300 px-2 py-1 rounded hover:bg-dark-600 transition-colors">{term}</button>)}</div></div>}
        <div className="px-4 py-2 border-t border-dark-700 flex items-center gap-4 text-[10px] text-dark-500"><span>↑↓ Navigate</span><span>↵ Open</span><span>Esc Close</span></div>
      </div>
    </div>
  );
}
