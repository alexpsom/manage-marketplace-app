import type { Order, OrderStatus, Verdict } from '@/types';

const INSPECTION_ACTIVE_STATUSES: OrderStatus[] = ['inspecting', 'verdict', 'awaiting_decision'];
const VERDICT_ISSUED_STATUSES: OrderStatus[] = ['verdict', 'awaiting_decision', 'shipped', 'refunded'];

export function trackerStepIndex(status: OrderStatus): number {
  switch (status) {
    case 'purchased':
      return 0;
    case 'in_transit':
      return 1;
    case 'inspecting':
      return 2;
    case 'verdict':
    case 'awaiting_decision':
    case 'refunded':
      return 3;
    case 'shipped':
      return 4;
  }
}

export function nextStatus(order: Order, verdict: Verdict | undefined): OrderStatus | null {
  if (!order.inspection_opt_in) {
    return order.status === 'purchased' ? 'shipped' : null;
  }
  switch (order.status) {
    case 'purchased':
      return 'in_transit';
    case 'in_transit':
      return 'inspecting';
    case 'inspecting':
      return 'verdict';
    case 'verdict':
      return verdict === 'mismatch' ? 'awaiting_decision' : 'shipped';
    default:
      return null;
  }
}

export function statusAfterVerdict(status: OrderStatus, verdict: Verdict): OrderStatus | null {
  if (verdict === 'mismatch' && status === 'verdict') return 'awaiting_decision';
  if (verdict === 'matches' && status === 'awaiting_decision') return 'verdict';
  return null;
}

export function canSetVerdict(order: Order): boolean {
  return order.inspection_opt_in && INSPECTION_ACTIVE_STATUSES.includes(order.status);
}

export function hasIssuedVerdict(status: OrderStatus): boolean {
  return VERDICT_ISSUED_STATUSES.includes(status);
}

export type PayoutState = 'released' | 'on_hold' | 'pending' | 'penalty';

export function payoutState(order: Order): PayoutState {
  if (order.status === 'refunded') return 'penalty';
  if (order.status === 'shipped') return 'released';
  if (order.status === 'awaiting_decision') return 'on_hold';
  return 'pending';
}
