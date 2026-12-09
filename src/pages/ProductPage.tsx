import { useState } from 'react';
import { ArrowLeft, BadgeCheck, ChevronDown, ChevronUp, Fingerprint, Loader2, ShieldCheck, Star, Store } from 'lucide-react';
import ListingBadges from '@/components/catalog/ListingBadges';
import StatePanel from '@/components/ui/StatePanel';
import { buttonBase, buttonVariants } from '@/components/ui/styles';
import { useMarketplace } from '@/context/MarketplaceContext';
import { CATEGORY_LABELS, getSellerTrustProfile, INSPECTION_FEE_EUR } from '@/lib/constants';
import { formatEur } from '@/lib/format';

interface ProductPageProps {
  listingId: string;
  onBack: () => void;
  onOrderPlaced: (orderId: string) => void;
}

export default function ProductPage({ listingId, onBack, onOrderPlaced }: ProductPageProps) {
  const { getListing, placeOrder } = useMarketplace();
  const [inspectionOptIn, setInspectionOptIn] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [showAllReviews, setShowAllReviews] = useState(false);

  const listing = getListing(listingId);

  if (!listing) {
    return (
      <div className="px-4 pt-6">
        <StatePanel title="This listing is no longer available" description="It may have been sold or removed from the vault.">
          <button type="button" onClick={onBack} className={`${buttonBase} ${buttonVariants.secondary}`}>
            Back to Discover
          </button>
        </StatePanel>
      </div>
    );
  }

  const trust = getSellerTrustProfile(listing.seller_name, listing.seller_verified);
  const visibleReviews = showAllReviews ? trust.reviews : trust.reviews.slice(0, 2);
  const total = listing.price_eur + (inspectionOptIn ? INSPECTION_FEE_EUR : 0);

  async function handlePurchase() {
    if (!listing) return;
    setSubmitting(true);
    const orderId = await placeOrder(listing, inspectionOptIn);
    setSubmitting(false);
    if (orderId) onOrderPlaced(orderId);
  }

  return (
    <div className="animate-fade-up pb-40">
      <div className="relative">
        <img src={listing.image_url} alt={listing.title} className="aspect-[4/5] max-h-[440px] w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-transparent to-slate-950" />
        <button
          type="button"
          onClick={onBack}
          aria-label="Back"
          className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-slate-950/60 text-slate-50 backdrop-blur-md transition hover:bg-slate-900 active:scale-95"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
      </div>

      <div className="-mt-16 relative space-y-6 px-4">
        <section className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">{CATEGORY_LABELS[listing.category]}</p>
          <h1 className="text-2xl font-bold leading-tight text-slate-50">{listing.title}</h1>
          <ListingBadges listing={listing} />
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-slate-400">Price</p>
              <p className="text-3xl font-bold text-gold-300">{formatEur(listing.price_eur)}</p>
            </div>
            <div className="text-right">
              <p className="text-xs font-medium text-slate-400">Declared condition</p>
              <p className="flex items-center justify-end gap-1.5 text-sm font-semibold text-emerald-300">
                <ShieldCheck className="h-4 w-4" />
                {listing.declared_condition}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-800 bg-slate-900/70 px-3.5 py-2.5 text-sm">
            <div className="flex items-center gap-2 text-slate-200">
              <Store className="h-4 w-4 text-slate-400" />
              <span className="font-medium">{listing.seller_name}</span>
              {listing.seller_verified && (
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 text-xs font-semibold text-emerald-300">
                  <BadgeCheck className="h-3.5 w-3.5" />
                  Verified Seller
                </span>
              )}
            </div>
            <div className="flex items-center gap-1 text-xs font-semibold text-gold-300">
              <Star className="h-3.5 w-3.5 fill-gold-300 text-gold-300" />
              <span>{trust.rating.toFixed(1)}</span>
              <span className="font-normal text-slate-400">({trust.reviewCount} reviews)</span>
            </div>
          </div>
        </section>

        <section className="space-y-3 rounded-3xl border border-slate-800 bg-slate-900/70 p-5">
          <h2 className="text-sm font-semibold text-slate-50">About this item</h2>
          <p className="text-sm leading-relaxed text-slate-300">{listing.description}</p>
          <ul className="flex flex-wrap gap-2 pt-1">
            {listing.specs.map((spec) => (
              <li key={spec} className="rounded-full border border-slate-700 bg-slate-950/60 px-3 py-1.5 text-xs font-medium text-slate-200">
                {spec}
              </li>
            ))}
          </ul>
        </section>

        <section aria-label="Seller trust and reviews" className="space-y-4 rounded-3xl border border-slate-800 bg-slate-900/70 p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-semibold text-slate-50">Seller Trust & Buyer Reviews</h2>
                {listing.seller_verified && (
                  <span className="rounded-full bg-emerald-400/15 px-2 py-0.5 text-[11px] font-semibold text-emerald-300">
                    {trust.passedChecks} Passed HQ Checks
                  </span>
                )}
              </div>
              <p className="mt-1 text-xs text-slate-400">
                Feedback from buyers who purchased high-value items from {listing.seller_name}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-1 rounded-2xl border border-gold-400/30 bg-gold-400/10 px-3 py-1.5">
              <Star className="h-4 w-4 fill-gold-300 text-gold-300" />
              <span className="text-sm font-bold text-gold-300">{trust.rating.toFixed(1)}</span>
              <span className="text-xs text-slate-400">/ 5</span>
            </div>
          </div>

          <div className="space-y-3">
            {visibleReviews.map((review) => (
              <div key={review.id} className="space-y-2 rounded-2xl border border-slate-800/90 bg-slate-950/60 p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-slate-100">{review.buyer_name}</span>
                    {review.verified_inspection && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-300">
                        <ShieldCheck className="h-3 w-3" />
                        Verified Legit Check
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] text-slate-500">{review.date}</span>
                </div>

                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className={`h-3 w-3 ${
                        idx < Math.round(review.rating) ? 'fill-gold-300 text-gold-300' : 'text-slate-700'
                      }`}
                    />
                  ))}
                  <span className="ml-1.5 text-[11px] text-slate-400">· {review.item_bought}</span>
                </div>

                <p className="text-xs leading-relaxed text-slate-300">{review.comment}</p>
              </div>
            ))}
          </div>

          {trust.reviews.length > 2 && (
            <button
              type="button"
              onClick={() => setShowAllReviews((prev) => !prev)}
              className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-800 bg-slate-950/50 py-2 text-xs font-semibold text-slate-300 transition hover:border-slate-700 hover:text-slate-100"
            >
              {showAllReviews ? (
                <>
                  Show fewer reviews <ChevronUp className="h-3.5 w-3.5" />
                </>
              ) : (
                <>
                  View all {trust.reviews.length} buyer reviews <ChevronDown className="h-3.5 w-3.5" />
                </>
              )}
            </button>
          )}
        </section>

        <section
          aria-label="In-house legit check"
          className={`space-y-4 rounded-3xl border p-5 transition duration-300 ${
            inspectionOptIn ? 'border-gold-400/60 bg-gold-400/10' : 'border-slate-800 bg-slate-900/70'
          }`}
        >
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold-400 text-slate-950">
              <Fingerprint className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-slate-50">In-House Legit Check</h2>
              <p className="mt-1 text-sm leading-relaxed text-slate-300">
                Our team inspects the item physically at HQ, checks battery health, surfaces, and authenticity tags, then
                sends you a full photo report before it ships.
              </p>
            </div>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={inspectionOptIn}
            onClick={() => setInspectionOptIn((value) => !value)}
            className="flex w-full items-center justify-between gap-4 rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3.5 text-left transition hover:border-gold-400/50"
          >
            <span className="text-sm font-semibold text-slate-50">
              Opt-in for In-House Legit Check & Condition Inspection (+{formatEur(INSPECTION_FEE_EUR)})
            </span>
            <span
              className={`relative h-7 w-12 shrink-0 rounded-full transition duration-300 ${
                inspectionOptIn ? 'bg-gold-400' : 'bg-slate-700'
              }`}
            >
              <span
                className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all duration-300 ${
                  inspectionOptIn ? 'left-6' : 'left-1'
                }`}
              />
            </span>
          </button>
        </section>

        <section className="space-y-3 rounded-3xl border border-slate-800 bg-slate-900/70 p-5 text-sm">
          <div className="flex justify-between text-slate-300">
            <span>Item price</span>
            <span className="font-medium text-slate-100">{formatEur(listing.price_eur)}</span>
          </div>
          <div className="flex justify-between text-slate-300">
            <span>Legit check fee</span>
            <span className="font-medium text-slate-100">{inspectionOptIn ? formatEur(INSPECTION_FEE_EUR) : 'Not included'}</span>
          </div>
          <div className="flex justify-between border-t border-slate-800 pt-3 text-base">
            <span className="font-semibold text-slate-50">Total</span>
            <span className="font-bold text-gold-300">{formatEur(total)}</span>
          </div>
        </section>
      </div>

      <div className="fixed bottom-0 left-1/2 z-40 w-full max-w-md -translate-x-1/2 border-t border-slate-800 bg-slate-950/95 px-4 pb-[max(env(safe-area-inset-bottom),16px)] pt-4 backdrop-blur-xl">
        <button
          type="button"
          onClick={handlePurchase}
          disabled={submitting}
          className={`${buttonBase} ${buttonVariants.primary} w-full`}
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Placing order...
            </>
          ) : (
            <>Buy now · {formatEur(total)}</>
          )}
        </button>
      </div>
    </div>
  );
}
