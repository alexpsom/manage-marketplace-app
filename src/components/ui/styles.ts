export const buttonBase =
  'inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-semibold transition duration-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950';

export const buttonVariants = {
  primary: 'bg-gold-400 text-slate-950 shadow-lg shadow-gold-500/20 hover:bg-gold-300',
  secondary: 'border border-slate-600 bg-slate-800/70 text-slate-100 hover:border-slate-400 hover:bg-slate-800',
  danger: 'bg-rose-400 text-slate-950 shadow-lg shadow-rose-500/20 hover:bg-rose-300',
} as const;
