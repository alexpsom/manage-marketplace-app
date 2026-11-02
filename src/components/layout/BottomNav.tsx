import { Compass, LayoutDashboard, Package, type LucideIcon } from 'lucide-react';

export type Tab = 'discover' | 'orders' | 'dashboard';

const TABS: { value: Tab; label: string; icon: LucideIcon }[] = [
  { value: 'discover', label: 'Discover', icon: Compass },
  { value: 'orders', label: 'Orders', icon: Package },
  { value: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
];

interface BottomNavProps {
  active: Tab;
  onChange: (tab: Tab) => void;
}

export default function BottomNav({ active, onChange }: BottomNavProps) {
  return (
    <nav
      aria-label="Main"
      className="fixed bottom-0 left-1/2 z-40 w-full max-w-md -translate-x-1/2 border-t border-slate-800 bg-slate-950/90 px-4 pb-[max(env(safe-area-inset-bottom),12px)] pt-2 backdrop-blur-xl"
    >
      <ul className="grid grid-cols-3 gap-2">
        {TABS.map(({ value, label, icon: Icon }) => {
          const isActive = value === active;
          return (
            <li key={value}>
              <button
                type="button"
                onClick={() => onChange(value)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex w-full flex-col items-center gap-1 rounded-2xl py-2 text-xs font-semibold transition duration-300 active:scale-95 ${
                  isActive ? 'text-gold-300' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <span
                  className={`flex h-8 w-14 items-center justify-center rounded-full transition duration-300 ${
                    isActive ? 'bg-gold-400/15' : ''
                  }`}
                >
                  <Icon className="h-5 w-5" strokeWidth={isActive ? 2.25 : 1.75} />
                </span>
                {label}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
