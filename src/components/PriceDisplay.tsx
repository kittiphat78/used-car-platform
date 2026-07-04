import { formatPrice } from '@/libs/supabase';
import type { PricingInfo } from '@/types';

interface PriceDisplayProps extends PricingInfo {
  size?: 'sm' | 'md' | 'lg';
}

export default function PriceDisplay({
  cash_price,
  finance_price,
  promotion_price,
  discount,
  monthly_installment,
  size = 'lg',
}: PriceDisplayProps) {
  const hasPromotion = promotion_price && promotion_price > 0 && promotion_price < cash_price;
  const hasFinancePrice = finance_price && finance_price > 0;
  const hasDiscount = discount && discount > 0;
  const primaryPrice = hasPromotion ? promotion_price : cash_price;

  const sizeClasses = {
    sm: { price: 'text-xl', sub: 'text-sm', label: 'text-[10px]' },
    md: { price: 'text-2xl', sub: 'text-base', label: 'text-xs' },
    lg: { price: 'text-3xl sm:text-4xl', sub: 'text-lg', label: 'text-xs' },
  };

  const s = sizeClasses[size];

  return (
    <div className="space-y-2">
      {/* Primary Price */}
      <div className="flex items-baseline gap-3 flex-wrap">
        <p className={`${s.price} font-extrabold text-[#0f1b2d] tracking-tight`}>
          {formatPrice(primaryPrice)}
        </p>
        {hasPromotion && (
          <span className="badge badge-promo">โปรโมชั่น</span>
        )}
      </div>

      {/* Original Price (if promotion) */}
      {hasPromotion && (
        <div className="flex items-center gap-2">
          <span className={`${s.label} font-medium text-slate-400 uppercase tracking-wider`}>
            ราคาปกติ
          </span>
          <span className={`${s.sub} text-slate-400 line-through`}>
            {formatPrice(cash_price)}
          </span>
          {hasDiscount && (
            <span className="text-xs font-bold text-red-500">
              -{formatPrice(discount)}
            </span>
          )}
        </div>
      )}

      {/* Finance Price */}
      {hasFinancePrice && (
        <div className="flex items-center gap-2">
          <span className={`${s.label} font-medium text-slate-400 uppercase tracking-wider`}>
            ราคาไฟแนนซ์
          </span>
          <span className={`text-base font-semibold text-slate-600`}>
            {formatPrice(finance_price)}
          </span>
        </div>
      )}

      {/* Monthly Installment */}
      {monthly_installment && monthly_installment > 0 && (
        <div className="flex items-center gap-2 mt-1">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 border border-blue-100">
            <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
            <span className="text-sm font-semibold text-blue-700">
              เริ่มต้น {formatPrice(monthly_installment)}/เดือน
            </span>
          </span>
        </div>
      )}
    </div>
  );
}
