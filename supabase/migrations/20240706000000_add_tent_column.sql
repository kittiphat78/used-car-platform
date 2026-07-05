-- Migration to add 'tent' column for broker tracking
ALTER TABLE cars ADD COLUMN IF NOT EXISTS tent TEXT;
