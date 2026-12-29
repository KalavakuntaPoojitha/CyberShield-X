import { cn } from '@/utils/cn';

const badgeStyles = { critical: 'badge-critical', high: 'badge-high', medium: 'badge-medium', low: 'badge-low', info: 'badge-info' };
const dotStyles = { critical: 'bg-red-500', high: 'bg-amber-500', medium: 'bg-yellow-500', low: 'bg-green-500', info: 'bg-accent-500' };

export function SeverityBadge({ severity, className }) {
  return <span className={cn('badge', badgeStyles[severity], className)}>{severity.charAt(0).toUpperCase() + severity.slice(1)}</span>;
}
export function SeverityDot({ severity }) { return <span className={cn('severity-dot', dotStyles[severity])} aria-label={severity} />; }
export function getRiskColor(score) { if (score >= 80) return 'text-red-400'; if (score >= 60) return 'text-amber-400'; if (score >= 40) return 'text-yellow-400'; return 'text-green-400'; }
export function getRiskBg(score) { if (score >= 80) return 'bg-red-500'; if (score >= 60) return 'bg-amber-500'; if (score >= 40) return 'bg-yellow-500'; return 'bg-green-500'; }
