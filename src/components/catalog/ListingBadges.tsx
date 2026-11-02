import { BadgeCheck, CircleDollarSign, ShieldCheck } from 'lucide-react';
import Badge from '@/components/ui/Badge';
import { HIGH_VALUE_THRESHOLD_EUR } from '@/lib/constants';
import type { Listing } from '@/types';

interface ListingBadgesProps {
  listing: Listing;
}

export default function ListingBadges({ listing }: ListingBadgesProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {listing.seller_verified && (
        <Badge tone="cyan" icon={<BadgeCheck className="h-3.5 w-3.5" />}>
          Verified Seller
        </Badge>
      )}
      <Badge tone="gold" icon={<CircleDollarSign className="h-3.5 w-3.5" />}>
        {listing.price_eur > HIGH_VALUE_THRESHOLD_EUR ? 'Price > €500' : 'Vault Tier €500'}
      </Badge>
      {listing.auth_included && (
        <Badge tone="emerald" icon={<ShieldCheck className="h-3.5 w-3.5" />}>
          Physical Authentication Included
        </Badge>
      )}
    </div>
  );
}
