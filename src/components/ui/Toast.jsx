import { createContext, memo, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { cn } from '@/utils/cn';
import { AlertTriangle, CheckCircle, Info, XCircle, X } from 'lucide-react';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const counterRef = useRef(0);
  const removeToast = useCallback((id) => setToasts(prev => prev.filter(t => t.id !== id)), []);
  const addToast = useCallback((toast) => { counterRef.current += 1; const id = `toast-${counterRef.current}`; setToasts(prev => [...prev, { ...toast, id }].slice(-4)); }, []);
  const actions = useMemo(() => ({ addToast, removeToast }), [addToast, removeToast]);
  return (<ToastContext.Provider value={actions}>{children}<ToastViewport toasts={toasts} onRemove={removeToast} /></ToastContext.Provider>);
}

export function useToast() { const ctx = useContext(ToastContext); if (!ctx) throw new Error('useToast must be used within ToastProvider'); return ctx; }

const ICONS = { success: <CheckCircle size={16} className="text-green-400" />, error: <XCircle size={16} className="text-red-400" />, warning: <AlertTriangle size={16} className="text-yellow-400" />, info: <Info size={16} className="text-blue-400" /> };
const ACCENTS = { success: 'border-green-500/30', error: 'border-red-500/30', warning: 'border-yellow-500/30', info: 'border-blue-500/30' };

const ToastViewport = memo(function ToastViewport({ toasts, onRemove }) {
  return (<div className="fixed bottom-4 right-4 z-[200] flex flex-col gap-2 w-[min(24rem,calc(100vw-2rem))] pointer-events-none" role="region" aria-label="Notifications" aria-live="polite">
    {toasts.map(toast => <ToastItem key={toast.id} toast={toast} onRemove={onRemove} />)}
  </div>);
});

const ToastItem = memo(function ToastItem({ toast, onRemove }) {
  useEffect(() => { const timer = setTimeout(() => onRemove(toast.id), toast.duration ?? 5000); return () => clearTimeout(timer); }, [toast.id, toast.duration, onRemove]);
  return (
    <div className={cn('pointer-events-auto flex items-start gap-3 p-3 rounded-lg border bg-dark-800 shadow-lg shadow-black/40 motion-safe:animate-toast-in', ACCENTS[toast.type])} role="alert">
      <span className="mt-0.5 shrink-0">{ICONS[toast.type]}</span>
      <div className="flex-1 min-w-0"><p className="text-sm font-medium text-white">{toast.title}</p>{toast.message && <p className="text-xs text-dark-300 mt-0.5 line-clamp-2">{toast.message}</p>}</div>
      <button onClick={() => onRemove(toast.id)} className="btn-ghost p-1 rounded shrink-0" aria-label="Dismiss"><X size={14} className="text-dark-400" /></button>
    </div>
  );
});
