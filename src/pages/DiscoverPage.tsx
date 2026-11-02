import { useMemo, useState } from 'react';
import { Loader2, PackageSearch } from 'lucide-react';
import CategoryFilter, { type CategoryFilterValue } from '@/components/catalog/CategoryFilter';
import ListingCard from '@/components/catalog/ListingCard';
import StatePanel from '@/components/ui/StatePanel';
import { useMarketplace } from '@/context/MarketplaceContext';

interface DiscoverPageProps {
  onOpenListing: (listingId: string) => void;
}

export default function DiscoverPage({ onOpenListing }: DiscoverPageProps) {
  const { listings, loading } = useMarketplace();
  const [category, setCategory] = useState<CategoryFilterValue>('all');

  const visibleListings = useMemo(
    () => (category === 'all' ? listings : listings.filter((listing) => listing.category === category)),
    [listings, category],
  );

  return (
    <div className="animate-fade-up space-y-6 px-4 pb-32 pt-6">
      <section className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">Verified high-value resale</p>
        <h1 className="text-3xl font-bold leading-[1.15] text-slate-50">
          Premium pieces, <span className="text-gold-300">physically verified.</span>
        </h1>
        <p className="text-sm leading-relaxed text-slate-300">
          Every listing starts at €500. Add an in-house legit check to inspect the item before it reaches you.
        </p>
      </section>

      <CategoryFilter value={category} onChange={setCategory} />

      {loading && listings.length === 0 ? (
        <StatePanel icon={<Loader2 className="h-6 w-6 animate-spin" />} title="Loading the vault" />
      ) : visibleListings.length === 0 ? (
        <StatePanel
          icon={<PackageSearch className="h-6 w-6" />}
          title="No listings in this category yet"
          description="Try another category to explore what is currently in the vault."
        />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2">
          {visibleListings.map((listing) => (
            <ListingCard key={listing.id} listing={listing} onOpen={onOpenListing} />
          ))}
        </div>
      )}
    </div>
  );
}
