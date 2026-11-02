import { useState } from 'react';
import { Clapperboard, ArrowRight } from 'lucide-react';
import Segmented from '@/components/ui/Segmented';
import { buttonBase, buttonVariants } from '@/components/ui/styles';
import { STATUS_COPY } from '@/lib/constants';
import { canSetVerdict, nextStatus } from '@/lib/orderFlow';
import { useMarketplace } from '@/context/MarketplaceContext';
import type { InspectionReport, Order, Verdict } from '@/types';

const VERDICT_OPTIONS: { value: Verdict; label: string }[] = [
  { value: 'matches', label: 'Approved' },
  { value: 'mismatch', label: 'Condition Mismatch' },
];

interface PresenterControlsProps {
  order: Order;
  report: InspectionReport | undefined;
}

export default function PresenterControls({ order, report }: PresenterControlsProps) {
  const { setVerdict, advanceOrder } = useMarketplace();
  const [busy, setBusy] = useState(false);

  const currentVerdict: Verdict = report?.verdict ?? 'matches';
  const verdictEditable = canSetVerdict(order);
  const upcoming = nextStatus(order, report?.verdict);
  const upcomingLabel = upcoming ? STATUS_COPY[upcoming].label : null;

  async function handleVerdict(verdict: Verdict) {
    if (verdict === currentVerdict || busy) return;
    setBusy(true);
    await setVerdict(order, verdict);
    setBusy(false);
  }

  async function handleAdvance() {
    if (!upcoming || busy) return;
    setBusy(true);
    await advanceOrder(order);
    setBusy(false);
  }

  return (
    <section aria-label="Presenter controls" className="space-y-4 rounded-3xl border border-dashed border-gold-400/50 bg-slate-900/60 p-5">
      <div className="flex items-center gap-2">
        <Clapperboard className="h-4 w-4 text-gold-300" />
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-200">Live demo controls</p>
      </div>

      {verdictEditable && (
        <div className="space-y-2">
          <p className="text-sm font-medium text-slate-200">Inspection outcome</p>
          <Segmented
            label="Inspection outcome"
            options={VERDICT_OPTIONS}
            value={currentVerdict}
            onChange={handleVerdict}
            disabled={busy}
          />
        </div>
      )}

      <button
        type="button"
        onClick={handleAdvance}
        disabled={!upcoming || busy}
        className={`${buttonBase} ${buttonVariants.primary} w-full`}
      >
        {upcomingLabel ? (
          <>
            Advance to: {upcomingLabel}
            <ArrowRight className="h-4 w-4" />
          </>
        ) : (
          'Waiting on buyer decision'
        )}
      </button>
    </section>
  );
}
