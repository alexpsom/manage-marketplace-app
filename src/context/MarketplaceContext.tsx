import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  advanceOrder as advanceOrderRecord,
  createOrder,
  decideOrder as decideOrderRecord,
  fetchListings,
  fetchOrders,
  fetchReports,
  setInspectionVerdict,
} from '@/lib/marketplace';
import type { Decision, InspectionReport, Listing, Order, Verdict } from '@/types';

interface MarketplaceValue {
  listings: Listing[];
  orders: Order[];
  reports: InspectionReport[];
  loading: boolean;
  error: string | null;
  dismissError: () => void;
  getListing: (id: string) => Listing | undefined;
  getOrder: (id: string) => Order | undefined;
  getReport: (orderId: string) => InspectionReport | undefined;
  placeOrder: (listing: Listing, inspectionOptIn: boolean) => Promise<string | null>;
  setVerdict: (order: Order, verdict: Verdict) => Promise<boolean>;
  advanceOrder: (order: Order) => Promise<boolean>;
  decideOrder: (order: Order, decision: Decision) => Promise<boolean>;
}

const MarketplaceContext = createContext<MarketplaceValue | null>(null);

export function MarketplaceProvider({ children }: { children: ReactNode }) {
  const [listings, setListings] = useState<Listing[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [reports, setReports] = useState<InspectionReport[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      const [nextListings, nextOrders, nextReports] = await Promise.all([
        fetchListings(),
        fetchOrders(),
        fetchReports(),
      ]);
      setListings(nextListings);
      setOrders(nextOrders);
      setReports(nextReports);
      setError(null);
    } catch (err) {
      console.error(err);
      setError('We could not load the marketplace. Check your connection and refresh.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const getReport = useCallback(
    (orderId: string) => reports.find((report) => report.order_id === orderId),
    [reports],
  );

  const run = useCallback(
    async <T,>(action: () => Promise<T>, failureMessage: string): Promise<T | null> => {
      try {
        const result = await action();
        await load();
        return result;
      } catch (err) {
        console.error(err);
        setError(failureMessage);
        return null;
      }
    },
    [load],
  );

  const placeOrder = useCallback(
    (listing: Listing, inspectionOptIn: boolean) =>
      run(() => createOrder(listing, inspectionOptIn), 'We could not place your order. Please try again.'),
    [run],
  );

  const setVerdict = useCallback(
    async (order: Order, verdict: Verdict) => {
      const result = await run(
        () => setInspectionVerdict(order, getReport(order.id), verdict),
        'We could not update the inspection verdict. Please try again.',
      );
      return result !== null;
    },
    [run, getReport],
  );

  const advanceOrder = useCallback(
    async (order: Order) => {
      const result = await run(
        () => advanceOrderRecord(order, getReport(order.id)),
        'We could not move the order to the next stage. Please try again.',
      );
      return result !== null;
    },
    [run, getReport],
  );

  const decideOrder = useCallback(
    async (order: Order, decision: Decision) => {
      const result = await run(
        () => decideOrderRecord(order, decision),
        'We could not record your decision. Please try again.',
      );
      return result !== null;
    },
    [run],
  );

  const dismissError = useCallback(() => setError(null), []);

  const value = useMemo<MarketplaceValue>(
    () => ({
      listings,
      orders,
      reports,
      loading,
      error,
      dismissError,
      getListing: (id) => listings.find((listing) => listing.id === id),
      getOrder: (id) => orders.find((order) => order.id === id),
      getReport,
      placeOrder,
      setVerdict,
      advanceOrder,
      decideOrder,
    }),
    [listings, orders, reports, loading, error, dismissError, getReport, placeOrder, setVerdict, advanceOrder, decideOrder],
  );

  return <MarketplaceContext.Provider value={value}>{children}</MarketplaceContext.Provider>;
}

export function useMarketplace(): MarketplaceValue {
  const context = useContext(MarketplaceContext);
  if (!context) {
    throw new Error('useMarketplace must be used inside MarketplaceProvider');
  }
  return context;
}
