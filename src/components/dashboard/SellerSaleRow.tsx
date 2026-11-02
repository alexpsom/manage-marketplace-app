import { ChevronRight, ShieldCheck, ShieldAlert } from 'lucide-react';
import Badge from '@/components/ui/Badge';
import { useMarketplace } from '@/context/MarketplaceContext';
import { PAYOUT_LABELS } from '@/lib/constants';
import { formatEur } from '@/lib/format';
import { canSetVerdict, payoutState } from '@/lib/orderFlow';
import type { Order, Verdict } from '@/types';

interface SellerSaleRowProps {
  order: Order;
  onOpen: (orderId: string) => void;
}

export default function SellerSaleRow({ order, onOpen }: SellerSaleRowProps) {
  const { reports, setVerdict } = useMarketplace();
  const report = reports.find((item) => item.order_id === order.id);
  const payout = PAYOUT_LABELS[payoutState(order)];
  const editable = canSetVerdict(order);
  const hasInspection = order.inspection_opt_in;

  const currentVerdict: Verdict = report?.verdict ?? 'matches';
  const mismatch = currentVerdict === 'mismatch';
  const nextVerdict: Verdict = mismatch ? 'matches' : 'mismatch';

  return (
    <article className="rounded-3xl border border-slate-800 bg-slate-900/70 p-4 transition hover:border-slate-600">
      <button type="button" onClick={() => onOpen(order.id)} className="group flex w-full items-start gap-3 text-left">
        <img src={order.listings.image_url} alt="" loading="lazy" className="h-14 w-14 shrink-0 rounded-xl object-cover" />
        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex items-start justify-between gap-2">
            <p className="truncate text-sm font-semibold text-slate-50">{order.listings.title}</p>
            <ChevronRight className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-gold-300" />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone={payout.tone}>{payout.label}</Badge>
            <span className="text-sm font-semibold text-gold-300">{formatEur(order.item_price_eur)}</span>
          </div>
        </div>
      </button>

      <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-800 pt-4">
        <p className="text-xs font-medium text-slate-400">Inspection verdict</p>
        {hasInspection ? (
          <button
            type="button"
            disabled={!editable}
            onClick={() => setVerdict(order, nextVerdict)}
            aria-label={`Switch verdict to ${nextVerdict === 'matches' ? 'Approved' : 'Condition Mismatch'}`}
            className={`flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold transition duration-300 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60 ${
              mismatch
                ? 'border-rose-400/50 bg-rose-400/15 text-rose-100 hover:bg-rose-400/25'
                : 'border-emerald-400/50 bg-emerald-400/15 text-emerald-100 hover:bg-emerald-400/25'
            }`}
          >
            {mismatch ? <ShieldAlert className="h-3.5 w-3.5" /> : <ShieldCheck className="h-3.5 w-3.5" />}
            {mismatch ? 'Condition Mismatch' : 'Approved'}
          </button>
        ) : (
          <Badge>No inspection</Badge>
        )}
      </div>
    </article>
  );
}
