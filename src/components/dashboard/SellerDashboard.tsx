import { AlertTriangle, Banknote, Clock, ShieldAlert } from 'lucide-react';
import Badge from '@/components/ui/Badge';
import StatTile from '@/components/dashboard/StatTile';
import SellerSaleRow from '@/components/dashboard/SellerSaleRow';
import { useMarketplace } from '@/context/MarketplaceContext';
import { SELLER_PENALTY_EUR } from '@/lib/constants';
import { formatEur } from '@/lib/format';
import { payoutState } from '@/lib/orderFlow';

interface SellerDashboardProps {
  onOpenOrder: (orderId: string) => void;
}

const GRADING_GUIDE = [
  { grade: 'Mint 9.5-10', text: 'No visible wear. Every component is original and fully working.' },
  { grade: 'Excellent 9.0', text: 'Light signs of use. Fully functional with all accessories disclosed.' },
  { grade: 'Good 8.0', text: 'Visible wear or replaced parts. Every defect must be written in the listing.' },
];

export default function SellerDashboard({ onOpenOrder }: SellerDashboardProps) {
  const { orders } = useMarketplace();

  const pendingPayouts = orders
    .filter((order) => ['pending', 'on_hold'].includes(payoutState(order)))
    .reduce((sum, order) => sum + order.item_price_eur, 0);
  const releasedPayouts = orders
    .filter((order) => payoutState(order) === 'released')
    .reduce((sum, order) => sum + order.item_price_eur, 0);
  const penalties = orders.reduce((sum, order) => sum + order.seller_penalty_eur, 0);

  return (
    <div className="space-y-8">
      <section
        role="alert"
        className="flex gap-3 rounded-3xl border border-amber-400/40 bg-amber-400/10 p-5"
      >
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
        <div className="space-y-1">
          <p className="text-sm font-semibold text-amber-100">Penalty warning for inaccurate listings</p>
          <p className="text-sm leading-relaxed text-amber-50/90">
            If a buyer rejects an order because the item does not match your declared condition, a{' '}
            {formatEur(SELLER_PENALTY_EUR)} penalty fee is charged to you.
          </p>
        </div>
      </section>

      <div className="grid grid-cols-3 gap-3">
        <StatTile label="Pending" value={formatEur(pendingPayouts)} hint="Awaiting payout" icon={<Clock className="h-4 w-4" />} />
        <StatTile label="Released" value={formatEur(releasedPayouts)} hint="Paid out" icon={<Banknote className="h-4 w-4" />} />
        <StatTile label="Penalties" value={formatEur(penalties)} hint="Charged" icon={<ShieldAlert className="h-4 w-4" />} />
      </div>

      <section className="space-y-3">
        <div className="flex items-end justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-slate-50">Sales & inspections</h2>
            <p className="mt-1 text-xs text-slate-400">Tap a verdict to flip it live. Tap an order to open it.</p>
          </div>
        </div>
        {orders.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-slate-700 p-4 text-sm text-slate-400">
            Sales will appear here once buyers purchase your listings.
          </p>
        ) : (
          <div className="space-y-3">
            {orders.map((order) => (
              <SellerSaleRow key={order.id} order={order} onOpen={onOpenOrder} />
            ))}
          </div>
        )}
      </section>

      <section className="space-y-4 rounded-3xl border border-slate-800 bg-slate-900/70 p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-50">Condition guidelines</h2>
          <Badge tone="cyan">Seller policy</Badge>
        </div>
        <ul className="space-y-3">
          {GRADING_GUIDE.map((item) => (
            <li key={item.grade} className="space-y-1 border-t border-slate-800 pt-3 first:border-t-0 first:pt-0">
              <p className="text-sm font-semibold text-emerald-300">{item.grade}</p>
              <p className="text-sm leading-relaxed text-slate-300">{item.text}</p>
            </li>
          ))}
        </ul>
        <p className="rounded-2xl bg-slate-950/60 p-4 text-sm leading-relaxed text-slate-300">
          Declare every defect, battery issue, and replaced part. Undeclared issues found at inspection trigger a
          mismatch and the penalty above.
        </p>
      </section>
    </div>
  );
}
