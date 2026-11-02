import { Loader2, ShoppingBag } from 'lucide-react';
import OrderCard from '@/components/order/OrderCard';
import StatePanel from '@/components/ui/StatePanel';
import { useMarketplace } from '@/context/MarketplaceContext';

interface OrdersPageProps {
  onOpenOrder: (orderId: string) => void;
  onDiscover: () => void;
}

export default function OrdersPage({ onOpenOrder, onDiscover }: OrdersPageProps) {
  const { orders, loading } = useMarketplace();

  return (
    <div className="animate-fade-up space-y-6 px-4 pb-32 pt-6">
      <section className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">Your purchases</p>
        <h1 className="text-3xl font-bold text-slate-50">Orders</h1>
        <p className="text-sm leading-relaxed text-slate-300">Track each inspection and review your reports in one place.</p>
      </section>

      {loading && orders.length === 0 ? (
        <StatePanel icon={<Loader2 className="h-6 w-6 animate-spin" />} title="Loading your orders" />
      ) : orders.length === 0 ? (
        <StatePanel
          icon={<ShoppingBag className="h-6 w-6" />}
          title="No orders yet"
          description="Purchases you make in the vault will appear here with their inspection progress."
        >
          <button
            type="button"
            onClick={onDiscover}
            className="rounded-2xl bg-gold-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-gold-300"
          >
            Browse the vault
          </button>
        </StatePanel>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <OrderCard key={order.id} order={order} onOpen={onOpenOrder} />
          ))}
        </div>
      )}
    </div>
  );
}
