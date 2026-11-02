interface SegmentedOption<T extends string> {
  value: T;
  label: string;
}

interface SegmentedProps<T extends string> {
  options: SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  disabled?: boolean;
  label: string;
}

export default function Segmented<T extends string>({ options, value, onChange, disabled, label }: SegmentedProps<T>) {
  return (
    <div
      role="group"
      aria-label={label}
      className="grid gap-1 rounded-2xl border border-slate-800 bg-slate-900 p-1"
      style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}
    >
      {options.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            disabled={disabled}
            onClick={() => onChange(option.value)}
            className={`rounded-xl px-3 py-2.5 text-sm font-semibold transition duration-200 disabled:cursor-not-allowed disabled:opacity-50 ${
              active ? 'bg-gold-400 text-slate-950 shadow-md shadow-gold-500/20' : 'text-slate-300 hover:text-slate-50'
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
