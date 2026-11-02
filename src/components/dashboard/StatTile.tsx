import type { ReactNode } from 'react';

interface StatTileProps {
  label: string;
  value: string;
  hint: string;
  icon: ReactNode;
}

export default function StatTile({ label, value, hint, icon }: StatTileProps) {
  return (
    <div className="flex flex-col gap-3 rounded-3xl border border-slate-800 bg-slate-900/70 p-4">
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gold-400/15 text-gold-300">{icon}</div>
      <div>
        <p className="text-xs font-medium text-slate-400">{label}</p>
        <p className="mt-1 text-xl font-bold text-slate-50">{value}</p>
        <p className="mt-1 text-xs text-slate-400">{hint}</p>
      </div>
    </div>
  );
}
