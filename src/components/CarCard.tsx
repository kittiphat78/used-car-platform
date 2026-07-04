import Image from 'next/image';
import Link from 'next/link';
import type { CarCardData } from '@/types';
import { formatPrice } from '@/libs/supabase';

type CarCardProps = CarCardData;

export default function CarCard({
  brand,
  model,
  sub_model,
  year,
  mileage,
  transmission,
  fuel_type,
  body_type,
  cash_price,
  promotion_price,
  monthly_installment,
  slug,
  images,
  status,
  condition,
}: CarCardProps) {
  const imageUrl = images && images.length > 0 ? images[0] : '';
  const displayName = `${brand} ${model}${sub_model ? ` ${sub_model}` : ''}`;
  const hasPromotion = promotion_price && promotion_price > 0 && promotion_price < cash_price;
  const primaryPrice = hasPromotion ? promotion_price : cash_price;

  // Condition highlights
  const highlights: string[] = [];
  if (condition?.one_owner) highlights.push('เจ้าของเดียว');
  if (condition?.no_flood) highlights.push('ไม่เคยจมน้ำ');
  if (condition?.no_major_accident) highlights.push('ไม่เคยชนหนัก');

  const statusConfig: Record<string, { badge: string; label: string; overlay?: boolean }> = {
    available: { badge: 'badge-available', label: 'พร้อมขาย' },
    reserved: { badge: 'badge-reserved', label: 'จอง', overlay: true },
    sold: { badge: 'badge-sold', label: 'ขายแล้ว', overlay: true },
    draft: { badge: 'badge-draft', label: 'ร่าง' },
  };

  const st = statusConfig[status] || statusConfig.available;

  return (
    <Link
      href={`/cars/${slug}`}
      className="block car-card group"
      aria-label={`${displayName} ปี ${year} ราคา ${formatPrice(primaryPrice)}`}
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        {images && images.length > 0 ? (
          <Image
            src={imageUrl}
            alt={`${displayName} ปี ${year}`}
            fill
            className="object-cover car-card-image"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-slate-100 text-slate-300">
            <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}

        {/* Overlays */}
        {st.overlay && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <span className="text-white font-bold text-lg tracking-wide">{st.label}</span>
          </div>
        )}

        {/* Status Badge */}
        <div className="absolute top-3 right-3 flex flex-col gap-1.5 items-end">
          <span className={`badge ${st.badge}`}>{st.label}</span>
          {hasPromotion && <span className="badge badge-promo">โปรโมชั่น</span>}
        </div>

        {/* Image count */}
        {images && images.length > 1 && (
          <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-black/60 text-white text-xs font-medium flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            {images.length}
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-5">
        <h3 className="text-base font-bold text-slate-800 mb-0.5 group-hover:text-[#1e3a5f] transition-colors leading-tight">
          {displayName}
        </h3>
        <p className="text-sm text-slate-500 mb-3">ปี {year}</p>

        {/* Spec Pills */}
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-3">
          <span className="inline-flex items-center gap-1 px-2 py-1 bg-slate-50 rounded-md">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            {mileage ? `${mileage.toLocaleString()} กม.` : 'ไม่ระบุ'}
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-1 bg-slate-50 rounded-md">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            {transmission}
          </span>
          {fuel_type && (
            <span className="inline-flex items-center gap-1 px-2 py-1 bg-slate-50 rounded-md">
              {fuel_type}
            </span>
          )}
        </div>

        {/* Condition Highlights */}
        {highlights.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-3">
            {highlights.slice(0, 2).map((h) => (
              <span key={h} className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100">
                ✓ {h}
              </span>
            ))}
          </div>
        )}

        {/* Price */}
        <div className="flex items-end justify-between pt-2 border-t border-slate-100">
          <div>
            <p className="text-xl font-extrabold text-[#0f1b2d]">
              {formatPrice(primaryPrice)}
            </p>
            {hasPromotion && (
              <p className="text-xs text-slate-400 line-through mt-0.5">
                {formatPrice(cash_price)}
              </p>
            )}
            {monthly_installment && monthly_installment > 0 && (
              <p className="text-xs text-blue-600 font-medium mt-0.5">
                เริ่ม {formatPrice(monthly_installment)}/เดือน
              </p>
            )}
          </div>
          <span className="text-xs font-medium text-[#2c5282] group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
            ดูรายละเอียด
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
}
