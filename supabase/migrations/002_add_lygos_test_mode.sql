-- Add missing columns to profiles table
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS lygos_test_mode BOOLEAN DEFAULT true;
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS language TEXT DEFAULT 'fr';

-- Update existing profiles to have default values
UPDATE profiles SET lygos_test_mode = true WHERE lygos_test_mode IS NULL;
UPDATE profiles SET language = 'fr' WHERE language IS NULL;