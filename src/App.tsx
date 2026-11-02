import { useState, type ReactNode } from 'react';
import { AlertTriangle, Loader2 } from 'lucide-react';
import AppHeader from '@/components/layout/AppHeader';
import BottomNav, { type Tab } from '@/components/layout/BottomNav';
import StatePanel from '@/components/ui/StatePanel';
import { MarketplaceProvider, useMarketplace } from '@/context/MarketplaceContext';
import DashboardPage from '@/pages/DashboardPage';
import DiscoverPage from '@/pages/DiscoverPage';
import OrderDetailPage from '@/pages/OrderDetailPage';
import OrdersPage from '@/pages/OrdersPage';
import ProductPage from '@/pages/ProductPage';

type View =
  | { name: 'tab'; tab: Tab }
  | { name: 'product'; listingId: string }
  | { name: 'order'; orderId: string };

function VaultSelectShell() {
  const { loading, error, dismissError, listings } = useMarketplace();
  const [view, setView] = useState<View>({ name: 'tab', tab: 'discover' });

  const goToTab = (tab: Tab) => setView({ name: 'tab', tab });
  const openListing = (listingId: string) => setView({ name: 'product', listingId });
  const openOrder = (orderId: string) => setView({ name: 'order', orderId });

  let content: ReactNode;
  if (loading && listings.length === 0 && !error) {
    content = (
      <div className="px-4 pt-6">
        <StatePanel icon={<Loader2 className="h-6 w-6 animate-spin" />} title="Opening the vault" />
      </div>
    );
  } else if (view.name === 'product') {
    content = <ProductPage listingId={view.listingId} onBack={() => goToTab('discover')} onOrderPlaced={openOrder} />;
  } else if (view.name === 'order') {
    content = <OrderDetailPage orderId={view.orderId} onBack={() => goToTab('orders')} />;
  } else if (view.tab === 'orders') {
    content = <OrdersPage onOpenOrder={openOrder} onDiscover={() => goToTab('discover')} />;
  } else if (view.tab === 'dashboard') {
    content = <DashboardPage onOpenOrder={openOrder} />;
  } else {
    content = <DiscoverPage onOpenListing={openListing} />;
  }

  const isTabView = view.name === 'tab';

  return (
    <div className="relative mx-auto min-h-screen max-w-md bg-slate-950 shadow-2xl shadow-black/60 sm:border-x sm:border-slate-800/70">
      {isTabView && <AppHeader />}

      {error && (
        <div role="alert" className="mx-4 mt-4 flex animate-fade-up items-start gap-3 rounded-2xl border border-rose-400/40 bg-rose-400/10 p-4">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-rose-300" />
          <p className="flex-1 text-sm leading-relaxed text-rose-100">{error}</p>
          <button type="button" onClick={dismissError} className="text-xs font-semibold text-rose-200 underline underline-offset-4">
            Dismiss
          </button>
        </div>
      )}

      {content}

      {isTabView && <BottomNav active={view.tab} onChange={goToTab} />}
    </div>
  );
}

export default function App() {
  return (
    <MarketplaceProvider>
      <VaultSelectShell />
    </MarketplaceProvider>
  );
}
