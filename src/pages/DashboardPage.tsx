import { useState } from 'react';
import Segmented from '@/components/ui/Segmented';
import BuyerDashboard from '@/components/dashboard/BuyerDashboard';
import SellerDashboard from '@/components/dashboard/SellerDashboard';

type Role = 'buyer' | 'seller';

const ROLE_OPTIONS: { value: Role; label: string }[] = [
  { value: 'buyer', label: 'Buyer' },
  { value: 'seller', label: 'Seller' },
];

interface DashboardPageProps {
  onOpenOrder: (orderId: string) => void;
}

export default function DashboardPage({ onOpenOrder }: DashboardPageProps) {
  const [role, setRole] = useState<Role>('buyer');

  return (
    <div className="animate-fade-up space-y-6 px-4 pb-32 pt-6">
      <section className="space-y-4">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">Your account</p>
          <h1 className="text-3xl font-bold text-slate-50">Dashboard</h1>
        </div>
        <Segmented label="Dashboard view" options={ROLE_OPTIONS} value={role} onChange={setRole} />
      </section>

      {role === 'buyer' ? <BuyerDashboard onOpenOrder={onOpenOrder} /> : <SellerDashboard onOpenOrder={onOpenOrder} />}
    </div>
  );
}
