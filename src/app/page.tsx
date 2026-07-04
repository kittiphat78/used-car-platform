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

  return (
    <>
      {/* Hero Section */}
      <section
        className="relative overflow-hidden py-20 sm:py-28"
        style={{ background: 'var(--gradient-hero)' }}
        aria-labelledby="hero-heading"
      >
        {/* Decorative elements */}
        <div className="absolute inset-0 opacity-[0.07]" aria-hidden="true">
          <div className="absolute top-10 left-10 w-72 h-72 bg-blue-400 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-indigo-500 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-300 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-blue-200 text-sm font-medium mb-6 backdrop-blur-sm border border-white/10 animate-fade-in-up">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            กำลังรับรถใหม่ทุกสัปดาห์
          </div>

          <h1 id="hero-heading" className="font-extrabold text-white mb-4 animate-fade-in-up tracking-tight">
            ค้นหา<span className="text-[#f6ad55]">รถยนต์</span>ที่ใช่สำหรับคุณ
          </h1>
          <p className="text-lg sm:text-xl text-blue-200 max-w-2xl mx-auto animate-fade-in-up-delay-1 leading-relaxed">
            รถยนต์มือสองคุณภาพดี ราคาเป็นธรรม ผ่อนสบายทุกเดือน
            <br className="hidden sm:block" />
            พร้อมเครื่องคำนวณค่างวดไฟแนนซ์เบื้องต้น
          </p>

          {/* Stats */}
          <div className="flex justify-center gap-8 sm:gap-16 mt-10 animate-fade-in-up-delay-2">
            <div className="text-center">
              <p className="text-3xl sm:text-4xl font-extrabold text-white">{(cars || []).length}+</p>
              <p className="text-sm text-blue-300 mt-1">คันพร้อมขาย</p>
            </div>
            <div className="text-center">
              <p className="text-3xl sm:text-4xl font-extrabold text-white">100%</p>
              <p className="text-sm text-blue-300 mt-1">ตรวจสภาพ</p>
            </div>
            <div className="text-center">
              <p className="text-3xl sm:text-4xl font-extrabold text-white">0%</p>
              <p className="text-sm text-blue-300 mt-1">ดาวน์เริ่มต้น</p>
            </div>
          </div>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center mt-10 animate-fade-in-up-delay-3">
            <a href="#listings" className="btn-accent px-8 py-3.5 text-base rounded-xl">
              🚗 ดูรถทั้งหมด
            </a>
            <Link href="/financing" className="btn-secondary px-8 py-3.5 text-base rounded-xl border-white/20 text-white hover:bg-white/10 hover:text-white bg-transparent">
              💰 สินเชื่อรถยนต์
            </Link>
          </div>
        </div>
      </section>

      {/* Filter + Listings */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12" id="listings" aria-labelledby="listings-heading">
        {/* Filter Bar */}
        <form className="section-card p-5 sm:p-6 mb-10">
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-end">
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

            <button type="submit" className="btn-primary h-[48px]">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              ค้นหา
            </button>
          </div>
        </form>

        {/* Section Title */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 id="listings-heading" className="text-2xl font-bold text-slate-800">รถยนต์ทั้งหมด</h2>
            <p className="text-sm text-slate-500 mt-1">
              พบ {(cars || []).length} คัน
              {brand ? ` ในยี่ห้อ "${brand}"` : ''}
            </p>
          </div>
          {(brand || minPrice || maxPrice) && (
            <Link
              href="/"
              className="text-sm font-medium text-[#1e3a5f] hover:underline inline-flex items-center gap-1"
            >
              ล้างตัวกรอง
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </Link>
          )}
        </div>

        {/* Car Grid */}
        {cars && cars.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {(cars as Car[]).map((car, index) => (
              <div
                key={car.id}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <CarCard {...car} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="w-20 h-20 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4">
              <svg className="w-10 h-10 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-slate-700 mb-2">ยังไม่มีรถยนต์ในระบบ</h3>
            <p className="text-slate-500 text-sm">กรุณาลองค้นหาด้วยเงื่อนไขอื่น</p>
          </div>
        )}
      </section>
    </>
  );
}
