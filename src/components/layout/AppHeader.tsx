import { Gem } from 'lucide-react';

export default function AppHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-slate-950/85 px-4 py-4 backdrop-blur-xl">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-gold-300 to-gold-600 text-slate-950 shadow-lg shadow-gold-500/20">
            <Gem className="h-5 w-5" strokeWidth={2.25} />
          </div>
          <div>
            <p className="text-base font-bold tracking-tight text-slate-50">VaultSelect</p>
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-slate-400">Verified resale</p>
          </div>
        </div>
        <span className="flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1.5 text-xs font-semibold text-cyan-200">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_8px_rgba(103,232,249,0.9)]" />
          Live
        </span>
      </div>
    </header>
  );
}
