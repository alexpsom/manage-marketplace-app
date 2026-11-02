import { useState } from 'react';
import { Info, ShieldCheck, Undo2 } from 'lucide-react';
import ActionSheet from '@/components/ui/ActionSheet';
import { buttonBase, buttonVariants } from '@/components/ui/styles';
import { INSPECTION_FEE_EUR, SELLER_PENALTY_EUR } from '@/lib/constants';
import { formatEur } from '@/lib/format';
import { useMarketplace } from '@/context/MarketplaceContext';
import type { Decision, Order } from '@/types';

interface DecisionPanelProps {
  order: Order;
}

export default function DecisionPanel({ order }: DecisionPanelProps) {
  const { decideOrder } = useMarketplace();
  const [pending, setPending] = useState<Decision | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function confirmDecision() {
    if (!pending) return;
    setSubmitting(true);
    await decideOrder(order, pending);
    setSubmitting(false);
    setPending(null);
  }

  const isReject = pending === 'rejected';

  return (
    <section aria-label="Buyer decision" className="animate-fade-up space-y-4 rounded-3xl border border-rose-400/40 bg-rose-400/5 p-5">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-rose-200">Your decision</p>
        <h2 className="mt-2 text-lg font-semibold text-slate-50">The item does not match its listing</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">
          Our inspection found defects the seller did not declare. Choose how you want to proceed.
        </p>
      </div>

      <div className="space-y-3">
        <button
          type="button"
          onClick={() => setPending('accepted')}
          className={`${buttonBase} ${buttonVariants.secondary} w-full justify-between`}
        >
          <span className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-gold-300" />
            Accept with Discovered Condition
          </span>
        </button>
        <button
          type="button"
          onClick={() => setPending('rejected')}
          className={`${buttonBase} ${buttonVariants.danger} w-full justify-between`}
        >
          <span className="flex items-center gap-2">
            <Undo2 className="h-4 w-4" />
            Reject & Refund
          </span>
        </button>
      </div>

      <div className="flex gap-3 rounded-2xl border border-slate-700 bg-slate-900/80 p-4">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
        <div className="space-y-2 text-sm leading-relaxed text-slate-300">
          <p>
            <span className="font-semibold text-slate-100">If rejected,</span> the seller is charged a penalty fee of{' '}
            {formatEur(SELLER_PENALTY_EUR)}.
          </p>
          <p>
            <span className="font-semibold text-slate-100">If accepted,</span> the regular inspection fee of{' '}
            {formatEur(INSPECTION_FEE_EUR)} applies to your order.
          </p>
        </div>
      </div>

      <ActionSheet
        open={pending !== null}
        title={isReject ? 'Reject and request a refund?' : 'Accept the item in its discovered condition?'}
        description={
          isReject
            ? `You will receive a full refund. The seller is charged a ${formatEur(SELLER_PENALTY_EUR)} penalty fee for the inaccurate listing.`
            : `You keep the item as inspected. The regular ${formatEur(INSPECTION_FEE_EUR)} inspection fee applies and the item ships to you.`
        }
        onClose={() => setPending(null)}
      >
        <button
          type="button"
          disabled={submitting}
          onClick={confirmDecision}
          className={`${buttonBase} ${isReject ? buttonVariants.danger : buttonVariants.primary} w-full`}
        >
          {submitting ? 'Saving decision...' : isReject ? 'Confirm rejection and refund' : 'Confirm and accept item'}
        </button>
        <button
          type="button"
          disabled={submitting}
          onClick={() => setPending(null)}
          className={`${buttonBase} ${buttonVariants.secondary} w-full`}
        >
          Go back
        </button>
      </ActionSheet>
    </section>
  );
}
