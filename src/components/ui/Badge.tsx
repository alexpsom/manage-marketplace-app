import type { ReactNode } from 'react';

export type BadgeTone = 'gold' | 'cyan' | 'emerald' | 'amber' | 'rose' | 'slate';

const TONE_CLASSES: Record<BadgeTone, string> = {
  gold: 'border-gold-400/40 bg-gold-400/10 text-gold-200',
  cyan: 'border-cyan-400/40 bg-cyan-400/10 text-cyan-200',
  emerald: 'border-emerald-400/40 bg-emerald-400/10 text-emerald-200',
  amber: 'border-amber-400/40 bg-amber-400/10 text-amber-200',
  rose: 'border-rose-400/40 bg-rose-400/10 text-rose-200',
  slate: 'border-slate-600 bg-slate-900/80 text-slate-200',
};

interface BadgeProps {
  tone?: BadgeTone;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
}

export default function Badge({ tone = 'slate', icon, children, className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold tracking-wide ${TONE_CLASSES[tone]} ${className}`}
    >
      {icon}
      {children}
    </span>
  );
}
