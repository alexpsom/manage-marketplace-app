import { CheckCircle2, ClipboardList, FileSearch, Wallet } from 'lucide-react';
import OrderCard from '@/components/order/OrderCard';
import Badge from '@/components/ui/Badge';
import StatTile from '@/components/dashboard/StatTile';
import { useMarketplace } from '@/context/MarketplaceContext';
import { formatEur } from '@/lib/format';
import { hasIssuedVerdict } from '@/lib/orderFlow';
import { STATUS_COPY } from '@/lib/constants';

import type { Order } from '@/types';

interface BuyerDashboardProps {
  onOpenOrder: (orderId: string) => void;
}

function isActive(order: Order): boolean {
  return order.status !== 'shipped' && order.status !== 'refunded';
}

export default function BuyerDashboard({ onOpenOrder }: BuyerDashboardProps) {
  const { orders, reports } = useMarketplace();

  const activeOrders = orders.filter(isActive);
  const actionOrders = orders.filter((order) => order.status === 'awaiting_decision');
  const reportOrders = orders.filter(
    (order) => order.inspection_opt_in && hasIssuedVerdict(order.status) && reports.some((r) => r.order_id === order.id),
  );

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-3 gap-3">
        <StatTile label="Active" value={String(activeOrders.length)} hint="In progress" icon={<ClipboardList className="h-4 w-4" />} />
        <StatTile label="Reports" value={String(reportOrders.length)} hint="Ready to view" icon={<FileSearch className="h-4 w-4" />} />
        <StatTile label="Decisions" value={String(actionOrders.length)} hint="Needs you" icon={<CheckCircle2 className="h-4 w-4" />} />
      </div>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-slate-50">Action needed</h2>
        {actionOrders.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-slate-700 p-4 text-sm text-slate-400">
            Nothing needs your attention. Mismatch decisions will appear here.
          </p>
        ) : (
          <div className="space-y-3">
            {actionOrders.map((order) => (
              <OrderCard key={order.id} order={order} onOpen={onOpenOrder} />
            ))}
          </div>
        )}
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-slate-50">Inspection reports</h2>
        {reportOrders.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-slate-700 p-4 text-sm text-slate-400">
            Reports appear once an inspection reaches its verdict.
          </p>
        ) : (
          <ul className="space-y-3">
            {reportOrders.map((order) => {
              const report = reports.find((r) => r.order_id === order.id);
              const matches = report?.verdict === 'matches';
              return (
                <li key={order.id}>
                  <button
                    type="button"
                    onClick={() => onOpenOrder(order.id)}
                    className="flex w-full items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-900/70 p-4 text-left transition hover:border-gold-400/40"
                  >
                    <div className="min-w-0 space-y-2">
                      <p className="truncate text-sm font-semibold text-slate-50">{order.listings.title}</p>
                      <p className="text-xs text-slate-400">{STATUS_COPY[order.status].label}</p>
                    </div>
                    <Badge tone={matches ? 'emerald' : 'rose'}>{matches ? 'Matches' : 'Mismatch'}</Badge>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section className="flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-900/60 p-4 text-sm text-slate-300">
        <Wallet className="h-4 w-4 shrink-0 text-gold-300" />
        Total in active orders: {formatEur(activeOrders.reduce((sum, order) => sum + order.item_price_eur, 0))}
      </section>
    </div>
  );
}
