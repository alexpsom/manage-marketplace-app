import { supabase } from '@/lib/supabase';
import { DEMO_BUYER_NAME, DEMO_MISMATCH_FINDINGS, INSPECTION_FEE_EUR, SELLER_PENALTY_EUR } from '@/lib/constants';
import { nextStatus, statusAfterVerdict } from '@/lib/orderFlow';
import type { Decision, InspectionReport, Listing, Order, OrderStatus, Verdict } from '@/types';

export async function fetchListings(): Promise<Listing[]> {
  const { data, error } = await supabase
    .from('listings')
    .select('*')
    .order('created_at', { ascending: true });
  if (error) throw error;
  return data as Listing[];
}

export async function fetchOrders(): Promise<Order[]> {
  const { data, error } = await supabase
    .from('orders')
    .select('*, listings(*)')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data as Order[];
}

export async function fetchReports(): Promise<InspectionReport[]> {
  const { data, error } = await supabase.from('inspection_reports').select('*');
  if (error) throw error;
  return data as InspectionReport[];
}

export async function createOrder(listing: Listing, inspectionOptIn: boolean): Promise<string> {
  const { data, error } = await supabase
    .from('orders')
    .insert({
      listing_id: listing.id,
      buyer_name: DEMO_BUYER_NAME,
      item_price_eur: listing.price_eur,
      inspection_opt_in: inspectionOptIn,
      inspection_fee_eur: inspectionOptIn ? INSPECTION_FEE_EUR : 0,
      status: 'purchased',
    })
    .select('id')
    .single();
  if (error) throw error;
  return data.id as string;
}

async function updateOrder(
  orderId: string,
  patch: { status?: OrderStatus; decision?: Decision | null; seller_penalty_eur?: number },
): Promise<void> {
  const { error } = await supabase
    .from('orders')
    .update({ ...patch, updated_at: new Date().toISOString() })
    .eq('id', orderId);
  if (error) throw error;
}

export async function setInspectionVerdict(
  order: Order,
  report: InspectionReport | undefined,
  verdict: Verdict,
): Promise<void> {
  const existingDefects = report?.discovered_defects ?? [];
  const defects =
    verdict === 'mismatch' && existingDefects.length === 0 ? DEMO_MISMATCH_FINDINGS : existingDefects;

  const { error } = await supabase.from('inspection_reports').upsert(
    {
      order_id: order.id,
      verdict,
      discovered_defects: defects,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'order_id' },
  );
  if (error) throw error;

  const status = statusAfterVerdict(order.status, verdict);
  if (status) {
    await updateOrder(order.id, { status, decision: null, seller_penalty_eur: 0 });
  }
}

export async function advanceOrder(order: Order, report: InspectionReport | undefined): Promise<void> {
  const status = nextStatus(order, report?.verdict);
  if (!status) return;
  await updateOrder(order.id, { status });
}

export async function decideOrder(order: Order, decision: Decision): Promise<void> {
  const { error } = await supabase
    .from('orders')
    .update(
      decision === 'accepted'
        ? { status: 'shipped', decision, seller_penalty_eur: 0 }
        : { status: 'refunded', decision, seller_penalty_eur: SELLER_PENALTY_EUR },
    )
    .eq('id', order.id)
    .eq('status', 'awaiting_decision');
  if (error) throw error;
}
