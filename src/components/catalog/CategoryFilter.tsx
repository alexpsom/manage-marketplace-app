import { CATEGORIES, CATEGORY_LABELS } from '@/lib/constants';
import type { Category } from '@/types';
import { Gamepad2, Gem, Layers, LayoutGrid, Smartphone, type LucideIcon } from 'lucide-react';

export type CategoryFilterValue = Category | 'all';

const CATEGORY_ICONS: Record<Category, LucideIcon> = {
  smart_electronics: Smartphone,
  gaming: Gamepad2,
  luxury_fashion: Gem,
  collectibles: Layers,
};

interface CategoryFilterProps {
  value: CategoryFilterValue;
  onChange: (value: CategoryFilterValue) => void;
}

export default function CategoryFilter({ value, onChange }: CategoryFilterProps) {
  const options: { value: CategoryFilterValue; label: string; icon: LucideIcon }[] = [
    { value: 'all', label: 'All', icon: LayoutGrid },
    ...CATEGORIES.map((category) => ({
      value: category,
      label: CATEGORY_LABELS[category],
      icon: CATEGORY_ICONS[category],
    })),
  ];

  return (
    <div role="group" aria-label="Filter by category" className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
      {options.map(({ value: optionValue, label, icon: Icon }) => {
        const active = optionValue === value;
        return (
          <button
            key={optionValue}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(optionValue)}
            className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition duration-200 active:scale-95 ${
              active
                ? 'border-gold-400 bg-gold-400 text-slate-950 shadow-lg shadow-gold-500/20'
                : 'border-slate-700 bg-slate-900/70 text-slate-300 hover:border-slate-500 hover:text-slate-50'
            }`}
          >
            <Icon className="h-4 w-4" />
            {label}
          </button>
        );
      })}
    </div>
  );
}
