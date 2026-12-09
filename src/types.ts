export type Category = 'smart_electronics' | 'gaming' | 'luxury_fashion' | 'collectibles';

export type OrderStatus =
  | 'purchased'
  | 'in_transit'
  | 'inspecting'
  | 'verdict'
  | 'awaiting_decision'
  | 'shipped'
  | 'refunded';

export type Verdict = 'matches' | 'mismatch';

export type Decision = 'accepted' | 'rejected';

export interface Listing {
  id: string;
  title: string;
  category: Category;
  price_eur: number;
  declared_condition: string;
  seller_name: string;
  seller_verified: boolean;
  auth_included: boolean;
  image_url: string;
  description: string;
  specs: string[];
  created_at: string;
}

export interface Order {
  id: string;
  listing_id: string;
  buyer_name: string;
  item_price_eur: number;
  inspection_opt_in: boolean;
  inspection_fee_eur: number;
  status: OrderStatus;
  decision: Decision | null;
  seller_penalty_eur: number;
  created_at: string;
  updated_at: string;
  listings: Listing;
}

export interface InspectionPhoto {
  label: string;
  url: string;
}

export interface InspectionReport {
  id: string;
  order_id: string;
  battery_health_pct: number | null;
  surface_condition: string;
  authenticity_check: string;
  inspector_note: string;
  verdict: Verdict;
  discovered_defects: string[];
  photos: InspectionPhoto[];
  created_at: string;
  updated_at: string;
}

export interface SellerReview {
  id: string;
  buyer_name: string;
  rating: number;
  date: string;
  item_bought: string;
  comment: string;
  verified_inspection: boolean;
}

export interface SellerTrustProfile {
  rating: number;
  reviewCount: number;
  passedChecks: number;
  reviews: SellerReview[];
}
