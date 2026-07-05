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
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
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
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}

        {/* Overlay */}
        {st.overlay && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <span className="text-white font-bold text-base tracking-wide">{st.label}</span>
          </div>
        )}

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 items-start">
          <span className={`badge ${st.badge}`}>{st.label}</span>
          {hasPromotion && <span className="badge badge-promo">โปรโมชั่น</span>}
        </div>

        {/* Image count */}
        {images && images.length > 1 && (
          <div className="absolute bottom-2.5 right-2.5 px-2 py-1 rounded-md bg-black/50 text-white text-[11px] font-medium flex items-center gap-1">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            {images.length}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Title */}
        <h3 className="text-sm font-semibold text-slate-800 mb-0.5 group-hover:text-[#1e3a5f] transition-colors leading-snug truncate">
          {displayName}
        </h3>
        <p className="text-xs text-slate-400 mb-3">ปี {year}</p>

        {/* Specs — dot separated */}
        <p className="text-xs text-slate-500 mb-3 truncate">
          {[
            mileage ? `${mileage.toLocaleString()} กม.` : null,
            transmission,
            fuel_type,
          ].filter(Boolean).join(' · ')}
        </p>

        {/* Condition Highlights */}
        {highlights.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {highlights.slice(0, 2).map((h) => (
              <span key={h} className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">
                ✓ {h}
              </span>
            ))}
          </div>
        )}

        {/* Price */}
        <div className="pt-3 border-t border-slate-100">
          <p className="text-lg font-extrabold text-[#0f1b2d] leading-tight">
            {formatPrice(primaryPrice)}
          </p>
          {hasPromotion && (
            <p className="text-[11px] text-slate-400 line-through mt-0.5">
              {formatPrice(cash_price)}
            </p>
          )}
          {monthly_installment && monthly_installment > 0 && (
            <p className="text-[11px] text-blue-600 font-medium mt-0.5">
              เริ่ม {formatPrice(monthly_installment)}/เดือน
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}
