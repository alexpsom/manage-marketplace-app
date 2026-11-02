/*
# VaultSelect marketplace: listings, orders, and inspection reports

1. New Tables
- `listings`: items for sale. Title, category (smart_electronics, gaming, luxury_fashion, collectibles), price in euros, declared condition (e.g. "Mint 9.5/10"), seller name, seller verification flag, whether physical authentication is included, image, description, and specs.
- `orders`: a buyer's purchase of a listing. Tracks the purchase price, whether the buyer opted in to the in-house legit check (+EUR 25), the current stage of the order, the buyer's decision after a condition mismatch, and any seller penalty charged.
- `inspection_reports`: one physical inspection per order. Battery health, surface condition, authenticity check, verdict (matches or mismatch), discovered defects, inspector note, and photos.

2. Seed data
- 10 sample listings, 5 sample orders at different stages of the flow, and 3 inspection reports (one matching, one mismatch, one matching).

3. Security
- Row level security is enabled on all three tables.
- No sign-in exists in this app, so every request runs as the anonymous role. Policies are granted to `anon` and `authenticated` and are intentionally public, because this is a shared demo marketplace.
- Listings: read only.
- Orders and inspection reports: read, create, and update. No deletes are allowed from the app.

4. Important notes
- Statements are idempotent: tables use IF NOT EXISTS, seed rows use fixed IDs with ON CONFLICT DO NOTHING, and policies are dropped before they are recreated.
- Money values are whole euros.
*/

CREATE TABLE IF NOT EXISTS listings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  category text NOT NULL CHECK (category IN ('smart_electronics', 'gaming', 'luxury_fashion', 'collectibles')),
  price_eur integer NOT NULL CHECK (price_eur >= 500),
  declared_condition text NOT NULL,
  seller_name text NOT NULL,
  seller_verified boolean NOT NULL DEFAULT true,
  auth_included boolean NOT NULL DEFAULT false,
  image_url text NOT NULL,
  description text NOT NULL DEFAULT '',
  specs text[] NOT NULL DEFAULT '{}',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  listing_id uuid NOT NULL REFERENCES listings(id) ON DELETE RESTRICT,
  buyer_name text NOT NULL,
  item_price_eur integer NOT NULL CHECK (item_price_eur >= 0),
  inspection_opt_in boolean NOT NULL DEFAULT false,
  inspection_fee_eur integer NOT NULL DEFAULT 0 CHECK (inspection_fee_eur >= 0),
  status text NOT NULL DEFAULT 'purchased' CHECK (status IN ('purchased', 'in_transit', 'inspecting', 'verdict', 'awaiting_decision', 'shipped', 'refunded')),
  decision text CHECK (decision IN ('accepted', 'rejected')),
  seller_penalty_eur integer NOT NULL DEFAULT 0 CHECK (seller_penalty_eur >= 0),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS orders_listing_id_idx ON orders (listing_id);

CREATE TABLE IF NOT EXISTS inspection_reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid NOT NULL UNIQUE REFERENCES orders(id) ON DELETE CASCADE,
  battery_health_pct integer CHECK (battery_health_pct BETWEEN 0 AND 100),
  surface_condition text NOT NULL DEFAULT '',
  authenticity_check text NOT NULL DEFAULT '',
  inspector_note text NOT NULL DEFAULT '',
  verdict text NOT NULL DEFAULT 'matches' CHECK (verdict IN ('matches', 'mismatch')),
  discovered_defects text[] NOT NULL DEFAULT '{}',
  photos jsonb NOT NULL DEFAULT '[]'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE listings ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE inspection_reports ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON listings TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE ON orders TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE ON inspection_reports TO anon, authenticated;

DROP POLICY IF EXISTS "public_select_listings" ON listings;
CREATE POLICY "public_select_listings" ON listings FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "public_select_orders" ON orders;
CREATE POLICY "public_select_orders" ON orders FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "public_insert_orders" ON orders;
CREATE POLICY "public_insert_orders" ON orders FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "public_update_orders" ON orders;
CREATE POLICY "public_update_orders" ON orders FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "public_select_reports" ON inspection_reports;
CREATE POLICY "public_select_reports" ON inspection_reports FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "public_insert_reports" ON inspection_reports;
CREATE POLICY "public_insert_reports" ON inspection_reports FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "public_update_reports" ON inspection_reports;
CREATE POLICY "public_update_reports" ON inspection_reports FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

INSERT INTO listings (id, title, category, price_eur, declared_condition, seller_name, seller_verified, auth_included, image_url, description, specs) VALUES
  ('a0000000-0000-4000-8000-000000000001', 'iPhone 15 Pro Max 256GB Natural Titanium', 'smart_electronics', 1049, 'Mint 9.5/10', 'Nova Vault', true, true,
   'https://images.pexels.com/photos/13570145/pexels-photo-13570145.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
   'Unlocked and carrier-free. Battery health at 96 percent, original box and cable included.', ARRAY['256GB storage', '96% battery health', 'Unlocked', 'Original box']),
  ('a0000000-0000-4000-8000-000000000002', 'MacBook Pro 14" M3 Pro 36GB / 1TB', 'smart_electronics', 2290, 'Mint 9.5/10', 'Nova Vault', true, true,
   'https://images.pexels.com/photos/4069064/pexels-photo-4069064.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
   'AppleCare+ active until 2027. Cycle count 42. Keyboard and trackpad show no wear.', ARRAY['M3 Pro chip', '36GB memory', '1TB SSD', '42 cycles']),
  ('a0000000-0000-4000-8000-000000000003', 'Sennheiser HD 800 S Reference Headphones', 'smart_electronics', 1190, 'Excellent 9.0/10', 'Nova Vault', true, false,
   'https://images.pexels.com/photos/9154412/pexels-photo-9154412.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
   'Open-back reference headphones. Pads replaced last year, cable is original.', ARRAY['Open-back', 'Original cable', 'Pads replaced 2025']),
  ('a0000000-0000-4000-8000-000000000004', 'PlayStation 5 Pro 2TB Disc Edition', 'gaming', 849, 'Excellent 9.0/10', 'Nova Vault', true, false,
   'https://images.pexels.com/photos/7862390/pexels-photo-7862390.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
   'Used for light gaming. Includes two DualSense controllers with no stick drift.', ARRAY['2TB storage', '2 controllers', 'Disc edition']),
  ('a0000000-0000-4000-8000-000000000005', 'Meta Quest 3 512GB Bundle', 'gaming', 599, 'Mint 9.5/10', 'Nova Vault', true, true,
   'https://images.pexels.com/photos/12719135/pexels-photo-12719135.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
   'Sealed lens protectors, full bundle with Elite strap and both Touch Plus controllers.', ARRAY['512GB', 'Elite strap', 'Touch Plus controllers']),
  ('a0000000-0000-4000-8000-000000000006', 'Monogram Leather Speedy 30 Handbag', 'luxury_fashion', 1650, 'Pristine 9.5/10', 'Nova Vault', true, true,
   'https://images.pexels.com/photos/7953286/pexels-photo-7953286.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
   'Carried twice, stored in dust bag. Date code and stitching verified before listing.', ARRAY['Leather exterior', 'Dust bag included', 'Date code verified']),
  ('a0000000-0000-4000-8000-000000000007', 'Cognac Leather Tote, Hand-Stitched', 'luxury_fashion', 1890, 'Mint 9.5/10', 'Nova Vault', true, true,
   'https://images.pexels.com/photos/6167276/pexels-photo-6167276.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
   'Full-grain cognac leather with brass hardware. Never used outdoors.', ARRAY['Full-grain leather', 'Brass hardware', 'Unused']),
  ('a0000000-0000-4000-8000-000000000008', 'Limited Retro High Sneakers, Size 44', 'luxury_fashion', 740, 'Excellent 9.0/10', 'Nova Vault', true, true,
   'https://images.pexels.com/photos/18155788/pexels-photo-18155788.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
   'Worn twice indoors. Original box, laces, and extra set of laces included.', ARRAY['Size 44', 'Original box', 'Worn twice']),
  ('a0000000-0000-4000-8000-000000000009', 'Vintage Gold Automatic Wristwatch, 1978', 'collectibles', 4800, 'Mint 9.5/10', 'Nova Vault', true, true,
   'https://images.pexels.com/photos/29638625/pexels-photo-29638625.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
   'Original gold case and dial. Serviced in 2024. Papers from first owner.', ARRAY['Automatic movement', 'Original dial', 'Papers included']),
  ('a0000000-0000-4000-8000-000000000010', 'Holo Base Set Charizard Card (Graded 8)', 'collectibles', 1500, 'Graded 8/10', 'Nova Vault', true, true,
   'https://images.pexels.com/photos/8811594/pexels-photo-8811594.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
   'Professionally graded and sealed in a protective slab. Centering and edges verified.', ARRAY['Graded 8', 'Sealed slab', '1999 release'])
ON CONFLICT (id) DO NOTHING;

INSERT INTO orders (id, listing_id, buyer_name, item_price_eur, inspection_opt_in, inspection_fee_eur, status, decision, seller_penalty_eur, created_at, updated_at) VALUES
  ('b0000000-0000-4000-8000-000000000001', 'a0000000-0000-4000-8000-000000000002', 'Elena Ritter', 2290, true, 25, 'verdict', NULL, 0, now() - interval '2 days', now() - interval '3 hours'),
  ('b0000000-0000-4000-8000-000000000002', 'a0000000-0000-4000-8000-000000000009', 'Marcus Vogel', 4800, true, 25, 'awaiting_decision', NULL, 0, now() - interval '4 days', now() - interval '1 hour'),
  ('b0000000-0000-4000-8000-000000000003', 'a0000000-0000-4000-8000-000000000001', 'Sofia Laurent', 1049, true, 25, 'in_transit', NULL, 0, now() - interval '1 day', now() - interval '1 day'),
  ('b0000000-0000-4000-8000-000000000004', 'a0000000-0000-4000-8000-000000000004', 'Jonas Becker', 849, false, 0, 'shipped', NULL, 0, now() - interval '9 days', now() - interval '5 days'),
  ('b0000000-0000-4000-8000-000000000005', 'a0000000-0000-4000-8000-000000000006', 'Amira Haddad', 1650, true, 25, 'shipped', 'accepted', 0, now() - interval '12 days', now() - interval '6 days')
ON CONFLICT (id) DO NOTHING;

INSERT INTO inspection_reports (id, order_id, battery_health_pct, surface_condition, authenticity_check, inspector_note, verdict, discovered_defects, photos) VALUES
  ('c0000000-0000-4000-8000-000000000001', 'b0000000-0000-4000-8000-000000000001', 96, 'Chassis, hinges, and keys match listing photos. No dents or scratches.', 'Serial number and logic board match. Apple certificate verified.', 'Unit powers on cleanly, all ports tested. Matches the declared Mint 9.5/10 condition.', 'matches', '{}',
   '[{"label": "Battery health", "url": "https://images.pexels.com/photos/36594160/pexels-photo-36594160.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"}, {"label": "Internal components", "url": "https://images.pexels.com/photos/31862950/pexels-photo-31862950.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"}, {"label": "Authenticity check", "url": "https://images.pexels.com/photos/6755048/pexels-photo-6755048.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"}]'::jsonb),
  ('c0000000-0000-4000-8000-000000000002', 'b0000000-0000-4000-8000-000000000002', NULL, 'Dial and bezel show age-consistent wear. Crystal is a replacement, not original.', 'Movement serial does not match the case papers. Hands are non-original.', 'Watch runs well, but several components differ from the declared original specification.', 'mismatch', ARRAY['Replacement crystal not declared in listing', 'Movement re-serviced with non-original hands'],
   '[{"label": "Crystal close-up", "url": "https://images.pexels.com/photos/16739804/pexels-photo-16739804.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"}, {"label": "Movement and dial", "url": "https://images.pexels.com/photos/29638625/pexels-photo-29638625.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"}]'::jsonb),
  ('c0000000-0000-4000-8000-000000000003', 'b0000000-0000-4000-8000-000000000005', NULL, 'Stitching is even on all seams. Hardware is free of corrosion.', 'Date code and stamp verified against listing photos.', 'Bag matches the Pristine 9.5/10 declaration.', 'matches', '{}',
   '[{"label": "Stitching", "url": "https://images.pexels.com/photos/6653236/pexels-photo-6653236.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"}, {"label": "Hardware", "url": "https://images.pexels.com/photos/6167276/pexels-photo-6167276.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"}]'::jsonb)
ON CONFLICT (id) DO NOTHING;
