-- ============================================================
-- Migration: Enhance Cars Table for Full Platform Redesign
-- Compatible with existing data — all new columns are nullable
-- or have sensible defaults. No breaking changes.
-- ============================================================

-- Run this in Supabase Dashboard → SQL Editor

-- 1. Vehicle Information (new fields)
ALTER TABLE cars ADD COLUMN IF NOT EXISTS sub_model TEXT;
ALTER TABLE cars ADD COLUMN IF NOT EXISTS engine_size TEXT;
ALTER TABLE cars ADD COLUMN IF NOT EXISTS fuel_type TEXT DEFAULT 'เบนซิน';
ALTER TABLE cars ADD COLUMN IF NOT EXISTS drive_type TEXT DEFAULT '2WD';
ALTER TABLE cars ADD COLUMN IF NOT EXISTS body_type TEXT DEFAULT 'Sedan';
ALTER TABLE cars ADD COLUMN IF NOT EXISTS license_plate TEXT;
ALTER TABLE cars ADD COLUMN IF NOT EXISTS vin TEXT;
ALTER TABLE cars ADD COLUMN IF NOT EXISTS previous_owners INTEGER DEFAULT 1;

-- 2. Vehicle Condition (JSONB for flexible condition data)
-- Structure: {
--   "one_owner": true,
--   "full_service_history": true,
--   "service_center": true,
--   "no_flood": true,
--   "no_major_accident": true,
--   "original_paint": true,
--   "engine_condition": "good",       -- good | fair | poor
--   "transmission_condition": "good",  -- good | fair | poor
--   "tire_condition": "good",          -- good | fair | poor
--   "battery_condition": "good"        -- good | fair | poor
-- }
ALTER TABLE cars ADD COLUMN IF NOT EXISTS condition JSONB DEFAULT '{}';

-- 3. Categorized Images (JSONB for organized photo management)
-- Structure: {
--   "exterior": { "front": "url", "rear": "url", ... },
--   "interior": { "dashboard": "url", ... },
--   "engine": { "engine_bay": "url", ... },
--   "additional": { "accessories": [], "documents": [], "other": [] }
-- }
ALTER TABLE cars ADD COLUMN IF NOT EXISTS categorized_images JSONB DEFAULT '{}';

-- 4. Pricing (additional price fields)
ALTER TABLE cars ADD COLUMN IF NOT EXISTS finance_price INTEGER;
ALTER TABLE cars ADD COLUMN IF NOT EXISTS promotion_price INTEGER;
ALTER TABLE cars ADD COLUMN IF NOT EXISTS discount INTEGER DEFAULT 0;
ALTER TABLE cars ADD COLUMN IF NOT EXISTS monthly_installment INTEGER;

-- 5. Add updated_at column for tracking last edit
ALTER TABLE cars ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ DEFAULT NOW();

-- 6. Create a function to auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
   NEW.updated_at = NOW();
   RETURN NEW;
END;
$$ language 'plpgsql';

-- 7. Create trigger (drop if exists first to be idempotent)
DROP TRIGGER IF EXISTS set_updated_at ON cars;
CREATE TRIGGER set_updated_at
  BEFORE UPDATE ON cars
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- 8. Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_cars_status ON cars(status);
CREATE INDEX IF NOT EXISTS idx_cars_brand ON cars(brand);
CREATE INDEX IF NOT EXISTS idx_cars_slug ON cars(slug);
