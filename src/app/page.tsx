import { supabase } from '@/libs/supabase';
import CarCard from '@/components/CarCard';
import Link from 'next/link';
import type { Car } from '@/types';

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { brand, minPrice, maxPrice } = await searchParams;

  // Build query
  let query = supabase
    .from('cars')
    .select('*')
    .eq('status', 'available')
    .order('created_at', { ascending: false });

  if (brand && typeof brand === 'string' && brand !== '') {
    query = query.ilike('brand', `%${brand}%`);
  }
  if (minPrice && typeof minPrice === 'string') {
    query = query.gte('cash_price', Number(minPrice));
  }
  if (maxPrice && typeof maxPrice === 'string') {
    query = query.lte('cash_price', Number(maxPrice));
  }

  const { data: cars } = await query;

  // Get unique brands for filter
  const { data: allCars } = await supabase
    .from('cars')
    .select('brand')
    .eq('status', 'available');

  const uniqueBrands = [...new Set((allCars || []).map((c: { brand: string }) => c.brand))].sort();

  const carCount = (cars || []).length;

  return (
    <>
      {/* ─── Hero ─── */}
      <section
        className="relative overflow-hidden py-16 sm:py-24"
        style={{ background: 'var(--gradient-hero)' }}
        aria-labelledby="hero-heading"
      >
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-blue-200 text-xs font-medium mb-6 border border-white/10 animate-fade-in-up">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            กำลังรับรถใหม่ทุกสัปดาห์
          </div>

          <h1 id="hero-heading" className="text-white mb-4 animate-fade-in-up tracking-tight">
            ค้นหา<span className="text-[#f6ad55]">รถยนต์</span>ที่ใช่สำหรับคุณ
          </h1>
          <p className="text-base sm:text-lg text-blue-200/90 max-w-xl mx-auto animate-fade-in-up-delay-1 leading-relaxed">
            รถยนต์มือสองคุณภาพดี ราคาเป็นธรรม ผ่อนสบายทุกเดือน
            พร้อมเครื่องคำนวณค่างวดไฟแนนซ์เบื้องต้น
          </p>

          {/* Stats */}
          <div className="flex justify-center items-center gap-6 sm:gap-12 mt-10 animate-fade-in-up-delay-2">
            <div className="text-center">
              <p className="text-2xl sm:text-3xl font-extrabold text-white">{carCount}+</p>
              <p className="text-xs text-blue-300/80 mt-1">คันพร้อมขาย</p>
            </div>
            <div className="w-px h-10 bg-white/15" />
            <div className="text-center">
              <p className="text-2xl sm:text-3xl font-extrabold text-white">100%</p>
              <p className="text-xs text-blue-300/80 mt-1">ตรวจสภาพ</p>
            </div>
            <div className="w-px h-10 bg-white/15" />
            <div className="text-center">
              <p className="text-2xl sm:text-3xl font-extrabold text-white">0%</p>
              <p className="text-xs text-blue-300/80 mt-1">ดาวน์เริ่มต้น</p>
            </div>
          </div>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center mt-10 animate-fade-in-up-delay-3">
            <a href="#listings" className="btn-accent">
              ดูรถทั้งหมด
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </a>
            <Link
              href="/financing"
              className="inline-flex items-center justify-center gap-2 h-12 px-8 rounded-[10px] text-[0.9375rem] font-semibold text-white border border-white/25 hover:bg-white/10 transition-colors"
            >
              สินเชื่อรถยนต์
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Filter + Listings ─── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12" id="listings" aria-labelledby="listings-heading">
        {/* Filter Bar */}
        <form className="section-card mb-8">
          <div className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_1fr_auto] gap-4 items-end">
            <div>
              <label className="input-label" htmlFor="filter-brand">ยี่ห้อรถ</label>
              <select
                id="filter-brand"
                name="brand"
                defaultValue={(brand as string) || ''}
                className="input-field"
              >
                <option value="">ทุกยี่ห้อ</option>
                {uniqueBrands.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="input-label" htmlFor="filter-min-price">ราคาเริ่มต้น</label>
              <input
                id="filter-min-price"
                type="number"
                name="minPrice"
                defaultValue={(minPrice as string) || ''}
                placeholder="฿0"
                className="input-field"
              />
            </div>

            <div>
              <label className="input-label" htmlFor="filter-max-price">ราคาสูงสุด</label>
              <input
                id="filter-max-price"
                type="number"
                name="maxPrice"
                defaultValue={(maxPrice as string) || ''}
                placeholder="฿ ไม่จำกัด"
                className="input-field"
              />
            </div>

            <button type="submit" className="btn-primary h-[40px]">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <span className="hidden sm:inline">ค้นหา</span>
            </button>
          </div>
        </form>

        {/* Section Title */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 id="listings-heading" className="text-xl font-bold text-slate-800">รถยนต์ทั้งหมด</h2>
            <p className="text-sm text-slate-500 mt-0.5">
              พบ {carCount} คัน
              {brand ? ` ในยี่ห้อ "${brand}"` : ''}
            </p>
          </div>
          {(brand || minPrice || maxPrice) && (
            <Link
              href="/"
              className="text-sm font-medium text-slate-500 hover:text-slate-800 transition-colors inline-flex items-center gap-1"
            >
              ล้างตัวกรอง
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </Link>
          )}
        </div>

        {/* Car Grid */}
        {cars && cars.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {(cars as Car[]).map((car) => (
              <CarCard key={car.id} {...car} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h3 className="text-base font-semibold text-slate-700 mb-1">ยังไม่มีรถยนต์ในระบบ</h3>
            <p className="text-sm text-slate-500">กรุณาลองค้นหาด้วยเงื่อนไขอื่น</p>
          </div>
        )}
      </section>
    </>
  );
}
