import type { BadgeTone } from '@/components/ui/Badge';
import type { PayoutState } from '@/lib/orderFlow';
import type { Category, OrderStatus } from '@/types';

export const INSPECTION_FEE_EUR = 25;
export const SELLER_PENALTY_EUR = 75;
export const HIGH_VALUE_THRESHOLD_EUR = 500;
export const DEMO_BUYER_NAME = 'Guest Buyer';

export const DEMO_MISMATCH_FINDINGS = [
  'Undeclared surface damage found during inspection',
  'Component replaced without disclosure',
];

export const CATEGORIES: Category[] = ['smart_electronics', 'gaming', 'luxury_fashion', 'collectibles'];

export const CATEGORY_LABELS: Record<Category, string> = {
  smart_electronics: 'Smart Electronics',
  gaming: 'Gaming & Consoles',
  luxury_fashion: 'Luxury Fashion',
  collectibles: 'Collectibles',
};

export const TRACKER_STEP_LABELS = [
  'Purchased',
  'Item In Transit to HQ',
  'Under Physical Inspection',
  'Verdict Issued',
  'Shipped to Buyer',
];

export const PAYOUT_LABELS: Record<PayoutState, { label: string; tone: BadgeTone }> = {
  released: { label: 'Payout released', tone: 'emerald' },
  on_hold: { label: 'On hold', tone: 'amber' },
  pending: { label: 'Pending inspection', tone: 'slate' },
  penalty: { label: 'Penalty applied', tone: 'rose' },
};

export const STATUS_COPY: Record<OrderStatus, { label: string; description: string; tone: BadgeTone }> = {
  purchased: {
    label: 'Purchased',
    description: 'Payment received. The seller is preparing your item for dispatch.',
    tone: 'slate',
  },
  in_transit: {
    label: 'In transit to HQ',
    description: 'The item is on its way to our inspection headquarters.',
    tone: 'cyan',
  },
  inspecting: {
    label: 'Under physical inspection',
    description: 'Our inspectors are checking battery health, surfaces, and authenticity tags.',
    tone: 'cyan',
  },
  verdict: {
    label: 'Verdict issued',
    description: 'Inspection complete. The item matches the seller listing.',
    tone: 'emerald',
  },
  awaiting_decision: {
    label: 'Your decision needed',
    description: 'Undeclared defects were found. Choose whether to accept the item or reject it.',
    tone: 'rose',
  },
  shipped: {
    label: 'Shipped to buyer',
    description: 'Your item has left HQ and is on its way to you.',
    tone: 'gold',
  },
  refunded: {
    label: 'Refunded',
    description: 'The order was rejected and refunded. The seller penalty has been applied.',
    tone: 'amber',
  },
};

import type { SellerTrustProfile } from '@/types';

const SELLER_PROFILES_BY_NAME: Record<string, SellerTrustProfile> = {
  default_verified: {
    rating: 4.9,
    reviewCount: 14,
    passedChecks: 14,
    reviews: [
      {
        id: 'rev-1',
        buyer_name: 'Nikos K.',
        rating: 5,
        date: '2 weeks ago',
        item_bought: 'PlayStation 5 Pro 2TB',
        comment: 'Passed VaultSelect HQ inspection with 0 discrepancies. Packaging was immaculate and serial matched 100%.',
        verified_inspection: true,
      },
      {
        id: 'rev-2',
        buyer_name: 'Elena M.',
        rating: 5,
        date: '1 month ago',
        item_bought: 'iPhone 16 Pro Max 256GB',
        comment: 'Battery health came back at 99% just as declared in the listing. Super reliable seller.',
        verified_inspection: true,
      },
      {
        id: 'rev-3',
        buyer_name: 'Dimitris P.',
        rating: 4.5,
        date: '2 months ago',
        item_bought: 'Sony WH-1000XM5',
        comment: 'Shipped to HQ the same day I placed the order. Smooth transaction.',
        verified_inspection: true,
      },
    ],
  },
  default_unverified: {
    rating: 4.6,
    reviewCount: 3,
    passedChecks: 2,
    reviews: [
      {
        id: 'rev-4',
        buyer_name: 'Maria S.',
        rating: 5,
        date: '3 weeks ago',
        item_bought: 'Nintendo Switch OLED',
        comment: 'Everything matched the photos and inspection report.',
        verified_inspection: true,
      },
      {
        id: 'rev-5',
        buyer_name: 'Giorgos T.',
        rating: 4,
        date: '2 months ago',
        item_bought: 'AirPods Max',
        comment: 'Good condition overall, fast dispatch to HQ.',
        verified_inspection: false,
      },
    ],
  },
};

export function getSellerTrustProfile(sellerName: string, sellerVerified: boolean): SellerTrustProfile {
  if (SELLER_PROFILES_BY_NAME[sellerName]) {
    return SELLER_PROFILES_BY_NAME[sellerName];
  }
  return sellerVerified ? SELLER_PROFILES_BY_NAME.default_verified : SELLER_PROFILES_BY_NAME.default_unverified;
}
