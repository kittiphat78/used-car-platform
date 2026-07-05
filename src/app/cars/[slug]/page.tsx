import { supabase, formatPrice } from '@/libs/supabase';
import { CONTACT_INFO } from '@/libs/constants';
import { notFound } from 'next/navigation';
import ImageGallery from '@/components/ImageGallery';
import FinanceCalculator from '@/components/FinanceCalculator';
import ConditionBadges from '@/components/ConditionBadges';
import PriceDisplay from '@/components/PriceDisplay';
import SpecGrid from '@/components/SpecGrid';
import StickyContactBar from '@/components/StickyContactBar';
import CarCard from '@/components/CarCard';
import Link from 'next/link';
import type { Metadata } from 'next';
import type { Car } from '@/types';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { data: car } = await supabase
    .from('cars')
    .select('brand, model, sub_model, year, cash_price, promotion_price, images')
    .eq('slug', slug)
    .single();

  if (!car) {
    return { title: 'ไม่พบรถยนต์ — Cars Center HUB' };
  }

  const title = `${car.brand} ${car.model}${car.sub_model ? ` ${car.sub_model}` : ''} ปี ${car.year} — Cars Center HUB`;
  const price = car.promotion_price && car.promotion_price > 0 ? car.promotion_price : car.cash_price;
  const description = `${car.brand} ${car.model} ปี ${car.year} ราคา ${formatPrice(price)} พร้อมเครื่องคำนวณค่างวดไฟแนนซ์ สภาพดี พร้อมขาย`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'website',
      images: car.images && car.images.length > 0 ? [{ url: car.images[0], width: 1200, height: 630 }] : [],
    },
  };
}

export default async function CarDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const { data: car, error } = await supabase
    .from('cars')
    .select('*')
    .eq('slug', slug)
    .single();

  if (!car) {
    console.error('Car not found for slug:', slug, 'Error:', error);
    notFound();
  }

  const carData = car as Car;
  const displayName = `${carData.brand} ${carData.model}${carData.sub_model ? ` ${carData.sub_model}` : ''}`;
  const hasCondition = carData.condition && Object.keys(carData.condition).length > 0;

  // Fetch similar vehicles (same brand, exclude current)
  const { data: similarCars } = await supabase
    .from('cars')
    .select('*')
    .eq('status', 'available')
    .eq('brand', carData.brand)
    .neq('id', carData.id)
    .limit(3);

  // JSON-LD structured data
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Vehicle',
    name: displayName,
    brand: { '@type': 'Brand', name: carData.brand },
    model: carData.model,
    vehicleModelDate: String(carData.year),
    mileageFromOdometer: carData.mileage ? {
      '@type': 'QuantitativeValue',
      value: carData.mileage,
      unitCode: 'KMT',
    } : undefined,
    vehicleTransmission: carData.transmission,
    fuelType: carData.fuel_type,
    color: carData.color,
    offers: {
      '@type': 'Offer',
      price: carData.promotion_price || carData.cash_price,
      priceCurrency: 'THB',
      availability: carData.status === 'available' ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
    },
    image: carData.images?.[0],
  };

  // Status config
  const statusConfig: Record<string, { badge: string; label: string }> = {
    available: { badge: 'badge-available', label: 'พร้อมขาย' },
    reserved: { badge: 'badge-reserved', label: 'จองแล้ว' },
    sold: { badge: 'badge-sold', label: 'ขายแล้ว' },
    draft: { badge: 'badge-draft', label: 'ร่าง' },
  };
  const st = statusConfig[carData.status] || statusConfig.available;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 pb-28 sm:pb-10" id="main-content">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#1e3a5f] transition-colors">หน้าหลัก</Link>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          <span className="text-slate-800 font-medium truncate">{displayName}</span>
        </nav>

        {/* ========== 2-COLUMN LAYOUT ========== */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-10 mb-12">
          
          {/* LEFT COLUMN: Gallery, Specs, Condition, Dealer Info */}
          <div className="w-full lg:w-[60%] flex flex-col gap-10">
            {/* Gallery */}
            <div className="animate-fade-in-up">
              <ImageGallery images={carData.images || []} alt={displayName} />
            </div>

            {/* Vehicle Specifications */}
            <section aria-labelledby="specs-heading">
              <h2 id="specs-heading" className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                <span className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                  <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </span>
                รายละเอียดรถยนต์
              </h2>
              <div className="section-card p-6 sm:p-8">
                <SpecGrid car={carData} />
              </div>
            </section>

            {/* Vehicle Condition */}
            {hasCondition && (
              <section aria-labelledby="condition-heading">
                <h2 id="condition-heading" className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center">
                    <svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </span>
                  สภาพรถยนต์
                </h2>
                <div className="section-card p-6 sm:p-8">
                  <ConditionBadges condition={carData.condition!} />
                </div>
              </section>
            )}

            {/* Dealer Info */}
            <section aria-labelledby="dealer-heading">
              <h2 id="dealer-heading" className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                <span className="w-8 h-8 rounded-lg bg-purple-50 flex items-center justify-center">
                  <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </span>
                ข้อมูลร้าน
              </h2>
              <div className="section-card p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row items-start gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#0f1b2d] to-[#2c5282] flex items-center justify-center flex-shrink-0">
                    <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8 17h8M8 17l-2-6h12l-2 6M8 17H6a2 2 0 01-2-2V9l2-4h12l2 4v6a2 2 0 01-2 2h-2" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-slate-800 mb-1">Cars Center HUB</h3>
                    <p className="text-sm text-slate-500 mb-3">รถยนต์มือสองคุณภาพดี ราคาเป็นธรรม</p>
                    <div className="flex flex-col gap-2 text-sm text-slate-600">
                      <div className="flex items-center gap-2">
                        <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        {CONTACT_INFO.address}
                      </div>
                      <div className="flex items-center gap-2">
                        <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {CONTACT_INFO.businessHours}
                      </div>
                      <div className="flex items-center gap-2">
                        <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                        {CONTACT_INFO.phone}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* RIGHT COLUMN: Sticky Sidebar (Summary, Price, CTA, Calculator) */}
          <div className="w-full lg:w-[40%]">
            <div className="sticky top-24 flex flex-col gap-6">
              
              {/* Main Summary Card */}
              <div className="section-card p-6 sm:p-8 animate-fade-in-up-delay-1">
                {/* Title & Status */}
                <div className="mb-4">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight leading-tight">
                      {displayName}
                    </h1>
                    <span className={`badge ${st.badge} flex-shrink-0 mt-1`}>{st.label}</span>
                  </div>
                  <p className="text-slate-500">ปี {carData.year}</p>
                </div>

                {/* Key Highlights */}
                {hasCondition && (
                  <div className="mb-5">
                    <ConditionBadges condition={carData.condition!} compact />
                  </div>
                )}

                {/* Price */}
                <div className="mb-6 pb-6 border-b border-slate-100">
                  <PriceDisplay
                    cash_price={carData.cash_price}
                    finance_price={carData.finance_price}
                    promotion_price={carData.promotion_price}
                    discount={carData.discount}
                    monthly_installment={carData.monthly_installment}
                  />
                </div>

                {/* Quick Specs */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  {[
                    { label: 'เลขไมล์', value: carData.mileage ? `${carData.mileage.toLocaleString()} กม.` : 'ไม่ระบุ' },
                    { label: 'เกียร์', value: carData.transmission },
                    { label: 'เชื้อเพลิง', value: carData.fuel_type || '-' },
                    { label: 'ตัวถัง', value: carData.body_type || '-' },
                  ].map((item) => (
                    <div key={item.label} className="px-3 py-2.5 bg-slate-50 rounded-xl">
                      <p className="text-[11px] text-slate-400 font-medium">{item.label}</p>
                      <p className="text-sm font-semibold text-slate-700">{item.value}</p>
                    </div>
                  ))}
                </div>

                {/* Note */}
                {carData.note && (
                  <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 mb-6">
                    <h3 className="text-xs font-bold text-amber-700 mb-1.5 uppercase tracking-wider">หมายเหตุ</h3>
                    <p className="text-sm text-amber-900 leading-relaxed">{carData.note}</p>
                  </div>
                )}

                {/* Desktop Contact Buttons */}
                <div className="hidden sm:grid grid-cols-2 gap-3">
                  <a
                    href={`tel:${CONTACT_INFO.phone.replace(/-/g, '')}`}
                    className="btn-contact btn-contact-call justify-center"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    โทรสอบถาม
                  </a>
                  <a
                    href={`${CONTACT_INFO.lineUrl}?text=${encodeURIComponent(`สนใจ ${displayName} ปี ${carData.year}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-contact btn-contact-line justify-center"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12.001 2C6.478 2 2 6.477 2 11.998c0 2.035.61 3.929 1.658 5.51L2 22l4.63-1.618A9.94 9.94 0 0012 22c5.523 0 10-4.477 10-10.002C22 6.477 17.523 2 12.001 2z" />
                    </svg>
                    LINE สอบถาม
                  </a>
                  <a
                    href={`${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(`สนใจ ${displayName} ปี ${carData.year}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-contact btn-contact-whatsapp justify-center"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                      <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.955 9.955 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z" />
                    </svg>
                    WhatsApp
                  </a>
                  <a
                    href={CONTACT_INFO.messenger}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-contact btn-contact-messenger justify-center"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.477 2 2 6.145 2 11.243c0 2.908 1.438 5.503 3.686 7.198V22l3.452-1.896c.92.256 1.895.396 2.862.396 5.523 0 10-4.145 10-9.257C22 6.145 17.523 2 12 2z" />
                    </svg>
                    Messenger
                  </a>
                </div>
              </div>

              {/* Finance Calculator */}
              <div className="section-card p-6 sm:p-8 animate-fade-in-up-delay-2">
                <FinanceCalculator cashPrice={carData.promotion_price || carData.cash_price} minDown={0} />
              </div>

            </div>
          </div>
        </div>

        {/* ========== SIMILAR VEHICLES ========== */}
        {similarCars && similarCars.length > 0 && (
          <section aria-labelledby="similar-heading">
            <h2 id="similar-heading" className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center">
                <svg className="w-4 h-4 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
              </span>
              รถยนต์ที่คล้ายกัน
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {(similarCars as Car[]).map((car) => (
                <CarCard key={car.id} {...car} />
              ))}
            </div>
          </section>
        )}
      </article>

      {/* Mobile Sticky Contact Bar */}
      <StickyContactBar carName={`${displayName} ปี ${carData.year}`} />
    </>
  );
}
