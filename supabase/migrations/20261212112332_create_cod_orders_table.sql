/*
# Create orders table for COD landing page

1. New Tables
- `orders`
  - `id` (uuid, primary key)
  - `customer_name` (text, not null) — full name entered at checkout
  - `whatsapp_number` (text, not null) — Pakistani mobile number for order confirmation
  - `address` (text, not null) — full delivery address
  - `city` (text, not null) — delivery city
  - `bundle` (text, not null) — which bundle was ordered ("1-unit" or "2-units")
  - `quantity` (integer, not null) — number of trimmer units
  - `total_price` (integer, not null) — total PKR amount to collect on delivery
  - `status` (text, default 'new') — order status for the store owner
  - `created_at` (timestamp)

2. Security
- Enable RLS on `orders`.
- Grant INSERT to `anon` + `authenticated` (checkout form, no sign-in) and
  SELECT to `service_role` only conceptually — anon gets INSERT-only, no read.
- Insert-only policy: visitors can place orders but never read anyone's data.
*/

CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name text NOT NULL,
  whatsapp_number text NOT NULL,
  address text NOT NULL,
  city text NOT NULL,
  bundle text NOT NULL,
  quantity integer NOT NULL,
  total_price integer NOT NULL,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON orders TO anon, authenticated;

DROP POLICY IF EXISTS "anon_can_place_orders" ON orders;
CREATE POLICY "anon_can_place_orders"
ON orders FOR INSERT
TO anon, authenticated
WITH CHECK (true);
