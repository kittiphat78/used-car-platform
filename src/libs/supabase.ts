import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

/**
 * Shared Supabase client.
 * Used by both server components (SSR data fetching) and client components (auth, mutations).
 * For production, consider using @supabase/ssr for proper cookie-based auth in server components.
 */
export const supabase = createClient(supabaseUrl, supabaseKey);

/**
 * Generate a URL-friendly slug from car details.
 * Format: brand-model-year-random4digits
 */
export function generateSlug(brand: string, model: string, year: number): string {
  const normalize = (str: string) =>
    str
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-');

  const suffix = Date.now().toString(36).slice(-4);
  return `${normalize(brand)}-${normalize(model)}-${year}-${suffix}`;
}

/**
 * Format a number as Thai Baht currency.
 */
export function formatPrice(price: number): string {
  return `฿${price.toLocaleString('th-TH')}`;
}

/**
 * Format mileage with comma separators.
 */
export function formatMileage(mileage: number): string {
  return `${mileage.toLocaleString('th-TH')} กม.`;
}

/**
 * Get the primary display price for a car (promotion > finance > cash).
 */
export function getDisplayPrice(car: {
  cash_price: number;
  promotion_price?: number;
  finance_price?: number;
}): { price: number; label: string; hasDiscount: boolean } {
  if (car.promotion_price && car.promotion_price > 0) {
    return { price: car.promotion_price, label: 'ราคาโปรโมชั่น', hasDiscount: true };
  }
  return { price: car.cash_price, label: 'ราคาเงินสด', hasDiscount: false };
}

/**
 * Get the public URL for a Supabase storage file.
 */
export function getStorageUrl(bucket: string, path: string): string {
  const { data } = supabase.storage.from(bucket).getPublicUrl(path);
  return data?.publicUrl || '';
}
