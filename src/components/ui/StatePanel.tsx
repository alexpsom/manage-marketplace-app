import type { ReactNode } from 'react';

interface StatePanelProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  children?: ReactNode;
}

export default function StatePanel({ icon, title, description, children }: StatePanelProps) {
  return (
    <div className="flex animate-fade-up flex-col items-center gap-3 rounded-3xl border border-dashed border-slate-700 bg-slate-900/40 px-6 py-12 text-center">
      {icon && <div className="text-gold-300">{icon}</div>}
      <p className="text-base font-semibold text-slate-100">{title}</p>
      {description && <p className="max-w-xs text-sm leading-relaxed text-slate-300">{description}</p>}
      {children}
    </div>
  );
}
