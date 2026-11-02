import { ChevronRight } from 'lucide-react';
import StatusPill from '@/components/order/StatusPill';
import { TRACKER_STEP_LABELS } from '@/lib/constants';
import { formatEur, formatDate, orderReference } from '@/lib/format';
import { trackerStepIndex } from '@/lib/orderFlow';
import type { Order } from '@/types';

interface OrderCardProps {
  order: Order;
  onOpen: (orderId: string) => void;
}

export default function OrderCard({ order, onOpen }: OrderCardProps) {
  const progress = order.inspection_opt_in ? trackerStepIndex(order.status) + 1 : null;

  return (
    <button
      type="button"
      onClick={() => onOpen(order.id)}
      className="group flex w-full gap-4 rounded-3xl border border-slate-800 bg-slate-900/70 p-4 text-left transition duration-300 hover:border-gold-400/40 hover:bg-slate-900 active:scale-[0.99]"
    >
      <img
        src={order.listings.image_url}
        alt=""
        loading="lazy"
        className="h-20 w-20 shrink-0 rounded-2xl object-cover"
      />
      <div className="min-w-0 flex-1 space-y-2">
        <div className="flex items-start justify-between gap-2">
          <p className="truncate text-sm font-semibold text-slate-50">{order.listings.title}</p>
          <ChevronRight className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-gold-300" />
        </div>
        <StatusPill status={order.status} />
        <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
          <span>
            {orderReference(order.id)} · {formatDate(order.created_at)}
          </span>
          <span className="font-semibold text-slate-100">{formatEur(order.item_price_eur)}</span>
        </div>
        {progress !== null && (
          <div className="flex gap-1" aria-label={`Stage ${progress} of ${TRACKER_STEP_LABELS.length}`}>
            {TRACKER_STEP_LABELS.map((label, index) => (
              <span
                key={label}
                className={`h-1 flex-1 rounded-full ${index < progress ? 'bg-gold-400' : 'bg-slate-700'}`}
              />
            ))}
          </div>
        )}
      </div>
    </button>
  );
}
