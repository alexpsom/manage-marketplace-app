import Badge from '@/components/ui/Badge';
import { STATUS_COPY } from '@/lib/constants';
import type { OrderStatus } from '@/types';

export default function StatusPill({ status }: { status: OrderStatus }) {
  const copy = STATUS_COPY[status];
  return <Badge tone={copy.tone}>{copy.label}</Badge>;
}
