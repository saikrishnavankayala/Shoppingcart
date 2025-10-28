/*
  # Shopping Cart Database Schema

  1. New Tables
    - `invoices`
      - `id` (uuid, primary key)
      - `customer_name` (text)
      - `invoice_date` (timestamptz)
      - `subtotal` (decimal)
      - `discount` (decimal)
      - `sgst` (decimal)
      - `cgst` (decimal)
      - `total_amount` (decimal)
      - `created_at` (timestamptz)
    
    - `invoice_items`
      - `id` (uuid, primary key)
      - `invoice_id` (uuid, foreign key)
      - `product_id` (text)
      - `product_name` (text)
      - `quantity` (integer)
      - `price` (decimal)
      - `total_price` (decimal)
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Add policies for public access (since this is a shopping cart demo)
*/

CREATE TABLE IF NOT EXISTS invoices (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name text NOT NULL,
  invoice_date timestamptz DEFAULT now(),
  subtotal decimal(10,2) DEFAULT 0,
  discount decimal(10,2) DEFAULT 0,
  sgst decimal(10,2) DEFAULT 0,
  cgst decimal(10,2) DEFAULT 0,
  total_amount decimal(10,2) DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS invoice_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  invoice_id uuid REFERENCES invoices(id) ON DELETE CASCADE,
  product_id text NOT NULL,
  product_name text NOT NULL,
  quantity integer NOT NULL DEFAULT 1,
  price decimal(10,2) NOT NULL,
  total_price decimal(10,2) NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE invoice_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to invoices"
  ON invoices FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow public insert access to invoices"
  ON invoices FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow public read access to invoice_items"
  ON invoice_items FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow public insert access to invoice_items"
  ON invoice_items FOR INSERT
  TO anon
  WITH CHECK (true);