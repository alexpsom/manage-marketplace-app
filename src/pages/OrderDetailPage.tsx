import { ArrowLeft } from 'lucide-react';
import DecisionPanel from '@/components/order/DecisionPanel';
import InspectionReportCard from '@/components/order/InspectionReportCard';
import InspectionTracker from '@/components/order/InspectionTracker';
import PresenterControls from '@/components/order/PresenterControls';
import StatusPill from '@/components/order/StatusPill';
import StatePanel from '@/components/ui/StatePanel';
import { useMarketplace } from '@/context/MarketplaceContext';
import { INSPECTION_FEE_EUR, SELLER_PENALTY_EUR, STATUS_COPY } from '@/lib/constants';
import { formatEur, orderReference } from '@/lib/format';
import { canSetVerdict, hasIssuedVerdict, nextStatus } from '@/lib/orderFlow';
import type { Order } from '@/types';

interface OrderDetailPageProps {
  orderId: string;
  onBack: () => void;
}

function decisionLabel(order: Order): string {
  if (order.decision === 'accepted') return 'Accepted with discovered condition';
  if (order.decision === 'rejected') return 'Rejected and refunded';
  if (order.status === 'awaiting_decision') return 'Pending your decision';
  return 'No decision required';
}

export default function OrderDetailPage({ orderId, onBack }: OrderDetailPageProps) {
  const { getOrder, getReport } = useMarketplace();
  const order = getOrder(orderId);

  if (!order) {
    return (
      <div className="px-4 pt-6">
        <StatePanel title="We could not find this order" description="It may have been removed. Head back to your orders.">
          <button
            type="button"
            onClick={onBack}
            className="rounded-2xl border border-slate-600 bg-slate-800/70 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-slate-400"
          >
            Back to orders
          </button>
        </StatePanel>
      </div>
    );
  }

  const report = getReport(order.id);
  const showReport = order.inspection_opt_in && report !== undefined && hasIssuedVerdict(order.status);
  const showPresenter = order.inspection_opt_in
    ? canSetVerdict(order) || nextStatus(order, report?.verdict) !== null
    : nextStatus(order, report?.verdict) !== null;
  const copy = STATUS_COPY[order.status];

  return (
    <div className="animate-fade-up space-y-6 px-4 pb-16 pt-4">
      <header className="flex items-center gap-3">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back to orders"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-700 bg-slate-900 text-slate-100 transition hover:border-slate-500 active:scale-95"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">Order {orderReference(order.id)}</p>
          <p className="truncate text-base font-semibold text-slate-50">{order.listings.title}</p>
        </div>
      </header>

      <section className="space-y-3 rounded-3xl border border-slate-800 bg-slate-900/70 p-5">
        <StatusPill status={order.status} />
        <h1 className="text-xl font-bold leading-snug text-slate-50">{copy.label}</h1>
        <p className="text-sm leading-relaxed text-slate-300">{copy.description}</p>
      </section>

      {order.inspection_opt_in && <InspectionTracker status={order.status} />}

      {order.status === 'awaiting_decision' && <DecisionPanel order={order} />}

      {showReport && report && <InspectionReportCard report={report} listing={order.listings} />}

      <section aria-label="Payment summary" className="space-y-3 rounded-3xl border border-slate-800 bg-slate-900/70 p-5 text-sm">
        <div className="flex justify-between text-slate-300">
          <span>Item price</span>
          <span className="font-medium text-slate-100">{formatEur(order.item_price_eur)}</span>
        </div>
        <div className="flex justify-between text-slate-300">
          <span>Legit check fee</span>
          <span className="font-medium text-slate-100">
            {order.inspection_opt_in ? formatEur(INSPECTION_FEE_EUR) : 'Not included'}
          </span>
        </div>
        <div className="flex justify-between gap-4 border-t border-slate-800 pt-3 text-slate-300">
          <span>Decision</span>
          <span className="text-right font-medium text-slate-100">
            {decisionLabel(order)}
          </span>
        </div>
        {order.seller_penalty_eur > 0 && (
          <div className="flex justify-between text-amber-200">
            <span>Seller penalty applied</span>
            <span className="font-medium">{formatEur(SELLER_PENALTY_EUR)}</span>
          </div>
        )}
      </section>

      {showPresenter && <PresenterControls order={order} report={report} />}
    </div>
  );
}
