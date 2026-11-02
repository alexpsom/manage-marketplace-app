import { Check } from 'lucide-react';
import { TRACKER_STEP_LABELS } from '@/lib/constants';
import { trackerStepIndex } from '@/lib/orderFlow';
import type { OrderStatus } from '@/types';

interface InspectionTrackerProps {
  status: OrderStatus;
}

export default function InspectionTracker({ status }: InspectionTrackerProps) {
  const currentIndex = trackerStepIndex(status);

  return (
    <section aria-label="Inspection progress" className="rounded-3xl border border-slate-800 bg-slate-900/70 p-5">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">Live inspection progress</p>
      <ol className="mt-5">
        {TRACKER_STEP_LABELS.map((label, index) => {
          const done = index < currentIndex;
          const current = index === currentIndex;
          const isLast = index === TRACKER_STEP_LABELS.length - 1;
          return (
            <li key={label} className="relative flex gap-4 pb-6 last:pb-0">
              {!isLast && (
                <span
                  aria-hidden="true"
                  className={`absolute left-[15px] top-8 h-[calc(100%-32px)] w-0.5 rounded-full transition-colors duration-500 ${
                    done ? 'bg-gold-400' : 'bg-slate-700'
                  }`}
                />
              )}
              <span className="relative flex h-8 w-8 shrink-0 items-center justify-center">
                {current && <span className="absolute inset-0 animate-ping rounded-full bg-gold-400/40" />}
                <span
                  className={`relative flex h-8 w-8 items-center justify-center rounded-full border-2 transition-colors duration-500 ${
                    done || current
                      ? 'border-gold-400 bg-gold-400 text-slate-950'
                      : 'border-slate-600 bg-slate-900 text-slate-400'
                  }`}
                >
                  {done ? <Check className="h-4 w-4" strokeWidth={3} /> : <span className="text-xs font-bold">{index + 1}</span>}
                </span>
              </span>
              <div className="pt-1">
                <p className={`text-sm font-semibold ${done || current ? 'text-slate-50' : 'text-slate-400'}`}>{label}</p>
                {current && <p className="mt-0.5 text-xs font-medium text-gold-200">Current stage</p>}
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
