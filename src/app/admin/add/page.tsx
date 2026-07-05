'use client';

import React, { useState, useCallback } from 'react';
import { supabase, generateSlug } from '@/libs/supabase';
import {
  BRANDS, TRANSMISSIONS, FUEL_TYPES, DRIVE_TYPES,
  BODY_TYPES, COLORS, CONDITION_BOOLEAN_FIELDS, CONDITION_RATING_FIELDS,
  CONDITION_RATINGS,
} from '@/libs/constants';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import ImageUploader from '@/components/ImageUploader';
import type { CarCondition, ComponentCondition } from '@/types';

export default function AddCarPage() {
  const router = useRouter();

  // Basic Info
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [subModel, setSubModel] = useState('');
  const [year, setYear] = useState(new Date().getFullYear());
  const [color, setColor] = useState('');

  // Specifications
  const [mileage, setMileage] = useState(0);
  const [engineSize, setEngineSize] = useState('');
  const [transmission, setTransmission] = useState('Auto');
  const [fuelType, setFuelType] = useState('เบนซิน');
  const [driveType, setDriveType] = useState('2WD');
  const [bodyType, setBodyType] = useState('Sedan');

  // Ownership
  const [previousOwners, setPreviousOwners] = useState(1);
  const [vin, setVin] = useState('');
  const [licensePlate, setLicensePlate] = useState('');

  // Pricing
  const [cashPrice, setCashPrice] = useState(0);
  const [financePrice, setFinancePrice] = useState(0);
  const [promotionPrice, setPromotionPrice] = useState(0);
  const [discount, setDiscount] = useState(0);

  // Condition
  const [condition, setCondition] = useState<CarCondition>({});

  // Notes & Tracking
  const [note, setNote] = useState('');
  const [tent, setTent] = useState('');

  // Images & Status
  const [files, setFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState('');
  const [saveAsDraft, setSaveAsDraft] = useState(false);

  const handleFilesReady = useCallback((readyFiles: File[]) => {
    setFiles(readyFiles);
  }, []);

  const updateConditionBoolean = (key: string, value: boolean) => {
    setCondition((prev) => ({ ...prev, [key]: value }));
  };

  const updateConditionRating = (key: string, value: ComponentCondition) => {
    setCondition((prev) => ({ ...prev, [key]: value }));
  };

  // Calculate completeness
  const completeness = (() => {
    let filled = 0;
    let total = 10;
    if (brand) filled++;
    if (model) filled++;
    if (year) filled++;
    if (color) filled++;
    if (mileage > 0) filled++;
    if (cashPrice > 0) filled++;
    if (engineSize) filled++;
    if (files.length > 0) filled++;
    if (Object.keys(condition).length > 0) filled++;
    if (note || tent) filled++;
    return Math.round((filled / total) * 100);
  })();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!brand || !model || !cashPrice) {
      alert('กรุณากรอกข้อมูลยี่ห้อ, รุ่น และราคาให้ครบถ้วน');
      return;
    }

    setLoading(true);
    setProgress('กำลังเตรียมข้อมูล...');

    try {
      const slug = generateSlug(brand, model, year);
      const uploadedUrls: string[] = [];

      // Upload images
      if (files.length > 0) {
        for (let i = 0; i < files.length; i++) {
          setProgress(`กำลังอัปโหลดรูปภาพ ${i + 1}/${files.length}...`);
          const file = files[i];
          const fileExt = file.name.split('.').pop() || 'jpg';
          const fileName = `${Date.now()}-${i}.${fileExt}`;
          const filePath = `${slug}/${fileName}`;

          const { error: uploadError } = await supabase.storage
            .from('car-images')
            .upload(filePath, file);

          if (uploadError) {
            console.error('Image upload error:', uploadError);
            alert(`ไม่สามารถอัปโหลดรูปที่ ${i + 1} ได้: ${uploadError.message || 'Unknown Error'}\n\n*โปรดตรวจสอบว่าได้สร้าง Bucket "car-images" ใน Supabase แล้วหรือยัง*`);
          } else {
            const { data } = supabase.storage
              .from('car-images')
              .getPublicUrl(filePath);
            if (data?.publicUrl) uploadedUrls.push(data.publicUrl);
          }
        }
      }

      setProgress('กำลังบันทึกข้อมูล...');

      const { error } = await supabase.from('cars').insert([
        {
          brand,
          model,
          sub_model: subModel || null,
          year,
          color: color || 'ไม่ระบุ',
          mileage,
          engine_size: engineSize || null,
          transmission,
          fuel_type: fuelType,
          drive_type: driveType,
          body_type: bodyType,
          license_plate: licensePlate || null,
          vin: vin || null,
          previous_owners: previousOwners,
          cash_price: cashPrice,
          finance_price: financePrice || null,
          promotion_price: promotionPrice || null,
          discount: discount || 0,
          condition: Object.keys(condition).length > 0 ? condition : null,
          slug,
          images: uploadedUrls,
          status: saveAsDraft ? 'draft' : 'available',
          note: note || null,
          tent: tent || null,
        },
      ]);

      if (error) throw error;

      alert('🎉 บันทึกข้อมูลรถยนต์เรียบร้อยแล้ว!');
      router.push('/admin');
    } catch (err: any) {
      console.error('Save error deeply:', err);
      const strError = typeof err === 'object' ? JSON.stringify(err, Object.getOwnPropertyNames(err)) : String(err);
      const message = err?.message || err?.details || strError;
      alert(`เกิดข้อผิดพลาด: ${message}`);
    } finally {
      setLoading(false);
      setProgress('');
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 sm:py-12">
      {/* Header */}
      <div className="mb-8">
        <Link
          href="/admin"
          className="text-sm text-[#1e3a5f] font-medium hover:underline inline-flex items-center gap-1 mb-4"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          กลับหน้า Dashboard
        </Link>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight">
              เพิ่มรถยนต์คันใหม่
            </h1>
            <p className="text-slate-500 mt-1 text-sm">กรอกข้อมูลรถยนต์ให้ครบถ้วนเพื่อคุณภาพการแสดงผลที่ดี</p>
          </div>
          {/* Completeness */}
          <div className="hidden sm:flex flex-col items-center">
            <div className="relative w-14 h-14">
              <svg className="w-14 h-14 -rotate-90" viewBox="0 0 56 56">
                <circle cx="28" cy="28" r="24" fill="none" stroke="#e2e8f0" strokeWidth="4" />
                <circle
                  cx="28" cy="28" r="24" fill="none"
                  stroke={completeness >= 80 ? '#16a34a' : completeness >= 50 ? '#f59e0b' : '#ef4444'}
                  strokeWidth="4"
                  strokeDasharray={`${(completeness / 100) * 150.8} 150.8`}
                  strokeLinecap="round"
                />
              </svg>
              <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-slate-700">
                {completeness}%
              </span>
            </div>
            <span className="text-[10px] text-slate-400 mt-1">ข้อมูลครบ</span>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Section 1: Basic Info */}
        <div className="section-card">
          <h2 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">ข้อมูลพื้นฐาน</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="input-label input-label-required">ยี่ห้อ</label>
              <select value={brand} onChange={(e) => setBrand(e.target.value)} className="input-field" required>
                <option value="">เลือกยี่ห้อ</option>
                {BRANDS.map((b) => (<option key={b} value={b}>{b}</option>))}
              </select>
            </div>
            <div>
              <label className="input-label input-label-required">รุ่น</label>
              <input type="text" required value={model} onChange={(e) => setModel(e.target.value)} className="input-field" placeholder="เช่น Camry, Civic" />
            </div>
            <div>
              <label className="input-label">รุ่นย่อย</label>
              <input type="text" value={subModel} onChange={(e) => setSubModel(e.target.value)} className="input-field" placeholder="เช่น 2.0 HEV Premium" />
            </div>
            <div>
              <label className="input-label input-label-required">ปี (Year)</label>
              <select value={year} onChange={(e) => setYear(Number(e.target.value))} className="input-field">
                {Array.from({ length: 30 }, (_, i) => currentYear - i).map((y) => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="input-label">สี</label>
              <select value={color} onChange={(e) => setColor(e.target.value)} className="input-field">
                <option value="">เลือกสี</option>
                {COLORS.map((c) => (<option key={c.value} value={c.value}>{c.label}</option>))}
              </select>
            </div>
          </div>
        </div>

        {/* Section 2: Specifications */}
        <div className="section-card">
          <h2 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">สเปครถยนต์</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="input-label">ขนาดเครื่องยนต์</label>
              <input type="text" value={engineSize} onChange={(e) => setEngineSize(e.target.value)} className="input-field" placeholder="เช่น 1.5L, 2.0L Turbo" />
            </div>
            <div>
              <label className="input-label">ประเภทเกียร์</label>
              <select value={transmission} onChange={(e) => setTransmission(e.target.value)} className="input-field">
                {TRANSMISSIONS.map((t) => (<option key={t.value} value={t.value}>{t.label}</option>))}
              </select>
            </div>
            <div>
              <label className="input-label">เชื้อเพลิง</label>
              <select value={fuelType} onChange={(e) => setFuelType(e.target.value)} className="input-field">
                {FUEL_TYPES.map((f) => (<option key={f.value} value={f.value}>{f.label}</option>))}
              </select>
            </div>
            <div>
              <label className="input-label">ระบบขับเคลื่อน</label>
              <select value={driveType} onChange={(e) => setDriveType(e.target.value)} className="input-field">
                {DRIVE_TYPES.map((d) => (<option key={d.value} value={d.value}>{d.label}</option>))}
              </select>
            </div>
            <div>
              <label className="input-label">ประเภทตัวถัง</label>
              <select value={bodyType} onChange={(e) => setBodyType(e.target.value)} className="input-field">
                {BODY_TYPES.map((b) => (<option key={b.value} value={b.value}>{b.label}</option>))}
              </select>
            </div>
          </div>
        </div>

        {/* Section 3: Mileage & Ownership */}
        <div className="section-card">
          <h2 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">ไมล์ & ความเป็นเจ้าของ</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="input-label">เลขไมล์ (กม.)</label>
              <input type="number" value={mileage} onChange={(e) => setMileage(Number(e.target.value))} className="input-field" placeholder="0" min={0} />
            </div>
            <div>
              <label className="input-label">จำนวนเจ้าของ</label>
              <input type="number" value={previousOwners} onChange={(e) => setPreviousOwners(Number(e.target.value))} className="input-field" min={1} max={20} />
            </div>
            <div>
              <label className="input-label">VIN / เลขตัวถัง</label>
              <input type="text" value={vin} onChange={(e) => setVin(e.target.value)} className="input-field" placeholder="ไม่บังคับ" />
            </div>
            <div>
              <label className="input-label">ทะเบียนรถ (เฉพาะแอดมิน)</label>
              <input type="text" value={licensePlate} onChange={(e) => setLicensePlate(e.target.value)} className="input-field" placeholder="ไม่แสดงหน้าเว็บ" />
            </div>
          </div>
        </div>

        {/* Section 4: Pricing */}
        <div className="section-card">
          <h2 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">ราคา</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="input-label input-label-required">ราคาเงินสด (บาท)</label>
              <input type="number" required value={cashPrice} onChange={(e) => setCashPrice(Number(e.target.value))} className="input-field text-lg font-bold" placeholder="0" min={0} />
            </div>
            <div>
              <label className="input-label">ราคาไฟแนนซ์ (บาท)</label>
              <input type="number" value={financePrice} onChange={(e) => setFinancePrice(Number(e.target.value))} className="input-field" placeholder="0" min={0} />
            </div>
            <div>
              <label className="input-label">ราคาโปรโมชั่น (บาท)</label>
              <input type="number" value={promotionPrice} onChange={(e) => setPromotionPrice(Number(e.target.value))} className="input-field" placeholder="0" min={0} />
            </div>
            <div>
              <label className="input-label">ส่วนลด (บาท)</label>
              <input type="number" value={discount} onChange={(e) => setDiscount(Number(e.target.value))} className="input-field" placeholder="0" min={0} />
            </div>
          </div>
        </div>

        {/* Section 5: Vehicle Condition */}
        <div className="section-card">
          <h2 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">สภาพรถยนต์</h2>

          {/* Boolean Conditions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
            {CONDITION_BOOLEAN_FIELDS.map((field) => (
              <label key={field.key} className="flex items-center gap-3 p-3 rounded-xl border border-slate-100 hover:bg-slate-50 transition-colors cursor-pointer">
                <input
                  type="checkbox"
                  checked={!!condition[field.key as keyof CarCondition]}
                  onChange={(e) => updateConditionBoolean(field.key, e.target.checked)}
                  className="w-5 h-5 rounded text-[#1e3a5f]"
                />
                <span className="text-lg">{field.icon}</span>
                <span className="text-sm font-medium text-slate-700">{field.label}</span>
              </label>
            ))}
          </div>

          {/* Rating Conditions */}
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">สภาพชิ้นส่วน</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CONDITION_RATING_FIELDS.map((field) => (
              <div key={field.key}>
                <label className="input-label flex items-center gap-2">
                  <span>{field.icon}</span> {field.label}
                </label>
                <select
                  value={(condition[field.key as keyof CarCondition] as string) || ''}
                  onChange={(e) => updateConditionRating(field.key, e.target.value as ComponentCondition)}
                  className="input-field"
                >
                  <option value="">ไม่ระบุ</option>
                  {CONDITION_RATINGS.map((r) => (
                    <option key={r.value} value={r.value}>{r.label}</option>
                  ))}
                </select>
              </div>
            ))}
          </div>
        </div>

        {/* Section 6: Images */}
        <div className="section-card">
          <h2 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">รูปภาพรถยนต์</h2>
          <ImageUploader onFilesReady={handleFilesReady} />
        </div>

        {/* Section 7: Tracking & Notes */}
        <div className="section-card">
          <h2 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">ข้อมูลนายหน้า & หมายเหตุ</h2>
          
          <div className="mb-4">
            <label className="input-label" htmlFor="tent">เต็นท์รถ / แหล่งที่มา (ดูได้เฉพาะแอดมิน)</label>
            <input
              id="tent"
              type="text"
              value={tent}
              onChange={(e) => setTent(e.target.value)}
              className="input-field"
              placeholder="เช่น เต็นท์สมชาย, รับมาจากคนรู้จัก..."
            />
          </div>

          <div>
            <label className="input-label" htmlFor="note">หมายเหตุ</label>
            <textarea
              id="note"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="input-field min-h-[100px] resize-y"
              placeholder="รายละเอียดเพิ่มเติม เช่น ประวัติการซ่อม, อุปกรณ์เสริม..."
            />
          </div>
        </div>

        {/* Submit Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="submit"
            disabled={loading}
            onClick={() => setSaveAsDraft(false)}
            className="btn-primary flex-1 text-base py-4 rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading && !saveAsDraft ? progress || 'กำลังดำเนินการ...' : '✅ บันทึกและเปิดขาย'}
          </button>
          <button
            type="submit"
            disabled={loading}
            onClick={() => setSaveAsDraft(true)}
            className="btn-secondary flex-1 text-base py-4 rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading && saveAsDraft ? progress || 'กำลังดำเนินการ...' : '📝 บันทึกเป็นร่าง'}
          </button>
        </div>
      </form>
    </div>
  );
}
