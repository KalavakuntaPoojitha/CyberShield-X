import { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAppActions } from '@/store/useAppStore';
import { ROUTES } from '@/config/routes';
import { userRoles } from '@/data/mock';
import { Shield, ChevronRight, ArrowLeft } from 'lucide-react';
import { cn } from '@/utils/cn';

const roleDescriptions = { soc_analyst: 'Monitor alerts, investigate threats, manage the analyst queue', incident_responder: 'Lead incident investigations, coordinate response efforts', threat_intel: 'Analyze threat actors, track campaigns, manage IOCs', security_manager: 'Oversee security operations, review reports and compliance', compliance_officer: 'Monitor compliance posture across frameworks', executive: 'View executive security summaries and KPIs', admin: 'Full platform access with administrative privileges' };

export function LoginPage() {
  const [selectedRole, setSelectedRole] = useState('soc_analyst');
  const { login } = useAppActions();
  const navigate = useNavigate();
  const location = useLocation();
  const intendedDestination = location.state?.from;

  const handleLogin = (e) => { e.preventDefault(); login(selectedRole); navigate(intendedDestination ?? ROUTES.app, { replace: true }); };

  return (
    <div className="min-h-screen bg-dark-950 flex items-center justify-center p-4">
      <div className="fixed inset-0 overflow-hidden pointer-events-none"><div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-500/5 rounded-full blur-3xl" /><div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-violet-500/5 rounded-full blur-3xl" /></div>
      <div className="w-full max-w-md relative">
        <Link to="/" className="inline-flex items-center gap-2 text-dark-400 hover:text-white text-sm mb-6 transition-colors"><ArrowLeft size={16} />Back to home</Link>
        <div className="flex flex-col items-center mb-8"><div className="w-14 h-14 rounded-2xl bg-accent-500 flex items-center justify-center mb-4 shadow-lg shadow-accent-500/20"><Shield size={28} className="text-white" /></div><h1 className="text-2xl font-bold text-white">SentinelCore</h1><p className="text-sm text-dark-300 mt-1">Cyber Threat Intelligence & Security Operations</p></div>
        <form onSubmit={handleLogin} className="card p-6">
          <h2 className="text-lg font-semibold text-white mb-1">Sign In</h2><p className="text-sm text-dark-400 mb-6">Select a role to explore the platform demo</p>
          <div className="space-y-2 mb-6" role="radiogroup">{userRoles.map(role => (
            <button key={role.id} type="button" onClick={() => setSelectedRole(role.id)} className={cn('w-full text-left p-3 rounded-lg border transition-all duration-150', selectedRole === role.id ? 'border-accent-500 bg-accent-500/10 ring-1 ring-accent-500/30' : 'border-dark-700 bg-dark-800 hover:border-dark-500')} role="radio" aria-checked={selectedRole === role.id}>
              <div className="flex items-center justify-between"><div><p className={cn('text-sm font-medium', selectedRole === role.id ? 'text-accent-400' : 'text-dark-100')}>{role.label}</p><p className="text-xs text-dark-400 mt-0.5">{roleDescriptions[role.id]}</p></div>{selectedRole === role.id && <div className="w-5 h-5 rounded-full bg-accent-500 flex items-center justify-center shrink-0"><div className="w-2 h-2 bg-white rounded-full" /></div>}</div>
            </button>))}</div>
          <button type="submit" className="btn btn-primary w-full py-2.5"><span>Continue to Platform</span><ChevronRight size={16} /></button>
        </form>
        <p className="text-center text-xs text-dark-500 mt-6">This is a demo environment • Navigation and features adapt per role</p>
      </div>
    </div>
  );
}
