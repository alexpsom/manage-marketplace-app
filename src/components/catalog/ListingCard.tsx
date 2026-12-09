import { BadgeCheck, Star } from 'lucide-react';
import Badge from '@/components/ui/Badge';
import ListingBadges from '@/components/catalog/ListingBadges';
import { CATEGORY_LABELS, getSellerTrustProfile } from '@/lib/constants';
import { formatEur } from '@/lib/format';
import type { Listing } from '@/types';

interface ListingCardProps {
  listing: Listing;
  onOpen: (listingId: string) => void;
}

export default function ListingCard({ listing, onOpen }: ListingCardProps) {
  const trust = getSellerTrustProfile(listing.seller_name, listing.seller_verified);

  return (
    <button
      type="button"
      onClick={() => onOpen(listing.id)}
      className="group w-full overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/70 text-left transition duration-300 hover:-translate-y-1 hover:border-gold-400/40 hover:shadow-[0_24px_60px_-24px_rgba(229,180,68,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-800">
        <img
          src={listing.image_url}
          alt={listing.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
        <div className="absolute left-3 top-3">
          <Badge>{CATEGORY_LABELS[listing.category]}</Badge>
        </div>
        {listing.seller_verified && (
          <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full border border-emerald-400/30 bg-slate-950/80 px-2.5 py-1 text-[11px] font-semibold text-emerald-300 backdrop-blur-md">
            <BadgeCheck className="h-3.5 w-3.5" />
            Verified
          </div>
        )}
      </div>

      <div className="space-y-4 p-4">
        <div className="space-y-2.5">
          <h3 className="text-base font-semibold leading-snug text-slate-50">{listing.title}</h3>

          <div className="flex items-center justify-between gap-2 text-xs text-slate-300">
            <span className="truncate font-medium text-slate-300">{listing.seller_name}</span>
            <span className="flex shrink-0 items-center gap-1 font-semibold text-gold-300">
              <Star className="h-3.5 w-3.5 fill-gold-300 text-gold-300" />
              {trust.rating.toFixed(1)}
              <span className="font-normal text-slate-400">({trust.reviewCount})</span>
            </span>
          </div>

          <ListingBadges listing={listing} />
        </div>

        <div className="flex items-end justify-between gap-3 border-t border-slate-800 pt-4">
          <div>
            <p className="text-xs font-medium text-slate-400">Declared condition</p>
            <p className="mt-0.5 text-sm font-semibold text-emerald-300">{listing.declared_condition}</p>
          </div>
          <p className="text-xl font-bold text-gold-300">{formatEur(listing.price_eur)}</p>
        </div>
      </div>
    </button>
  );
}
