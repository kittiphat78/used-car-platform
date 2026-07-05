'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/libs/supabase';
import {
  BRANDS, TRANSMISSIONS, FUEL_TYPES, DRIVE_TYPES,
  BODY_TYPES, COLORS, CONDITION_BOOLEAN_FIELDS, CONDITION_RATING_FIELDS,
  CONDITION_RATINGS,
} from '@/libs/constants';
import { useRouter, useParams } from 'next/navigation';
import ImageUploader from '@/components/ImageUploader';
import Image from 'next/image';
import Link from 'next/link';
import type { Car, CarCondition, ComponentCondition } from '@/types';

export default function EditCarPage() {
  const router = useRouter();
  const params = useParams();
  const carId = params.id as string;

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [progress, setProgress] = useState('');

  // Form state
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [subModel, setSubModel] = useState('');
  const [year, setYear] = useState(new Date().getFullYear());
  const [color, setColor] = useState('');
  const [mileage, setMileage] = useState(0);
  const [engineSize, setEngineSize] = useState('');
  const [transmission, setTransmission] = useState('Auto');
  const [fuelType, setFuelType] = useState('เบนซิน');
  const [driveType, setDriveType] = useState('2WD');
  const [bodyType, setBodyType] = useState('Sedan');
  const [previousOwners, setPreviousOwners] = useState(1);
  const [vin, setVin] = useState('');
  const [licensePlate, setLicensePlate] = useState('');
  const [cashPrice, setCashPrice] = useState(0);
  const [financePrice, setFinancePrice] = useState(0);
  const [promotionPrice, setPromotionPrice] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [condition, setCondition] = useState<CarCondition>({});
  const [note, setNote] = useState('');
  const [tent, setTent] = useState('');
  const [existingImages, setExistingImages] = useState<string[]>([]);
  const [newFiles, setNewFiles] = useState<File[]>([]);
  const [status, setStatus] = useState('available');

  // Load existing car data
  useEffect(() => {
    const loadCar = async () => {
      const { data, error } = await supabase
        .from('cars')
        .select('*')
        .eq('id', carId)
        .single();

      if (error || !data) {
        alert('ไม่พบข้อมูลรถยนต์');
        router.push('/admin');
        return;
      }

      const car = data as Car;
      setBrand(car.brand);
      setModel(car.model);
      setSubModel(car.sub_model || '');
      setYear(car.year);
      setColor(car.color || '');
      setMileage(car.mileage || 0);
      setEngineSize(car.engine_size || '');
      setTransmission(car.transmission);
      setFuelType(car.fuel_type || 'เบนซิน');
      setDriveType(car.drive_type || '2WD');
      setBodyType(car.body_type || 'Sedan');
      setPreviousOwners(car.previous_owners || 1);
      setVin(car.vin || '');
      setLicensePlate(car.license_plate || '');
      setCashPrice(car.cash_price);
      setFinancePrice(car.finance_price || 0);
      setPromotionPrice(car.promotion_price || 0);
      setDiscount(car.discount || 0);
      setCondition(car.condition || {});
      setNote(car.note || '');
      setTent(car.tent || '');
      setExistingImages(car.images || []);
      setStatus(car.status);
      setLoading(false);
    };
    loadCar();
  }, [carId, router]);

  const handleFilesReady = useCallback((readyFiles: File[]) => {
    setNewFiles(readyFiles);
  }, []);

  const removeExistingImage = (index: number) => {
    setExistingImages((prev) => prev.filter((_, i) => i !== index));
  };

  const updateConditionBoolean = (key: string, value: boolean) => {
    setCondition((prev) => ({ ...prev, [key]: value }));
  };

  const updateConditionRating = (key: string, value: ComponentCondition) => {
    setCondition((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!brand || !model || !cashPrice) {
      alert('กรุณากรอกข้อมูลยี่ห้อ, รุ่น และราคาให้ครบถ้วน');
      return;
    }

    setSaving(true);
    setProgress('กำลังเตรียมข้อมูล...');

    try {
      let allImages = [...existingImages];

      // Upload new images
      if (newFiles.length > 0) {
        const { data: carData } = await supabase.from('cars').select('slug').eq('id', carId).single();
        const slug = carData?.slug || `car-${carId}`;

        for (let i = 0; i < newFiles.length; i++) {
          setProgress(`กำลังอัปโหลดรูปภาพ ${i + 1}/${newFiles.length}...`);
          const file = newFiles[i];
          const fileExt = file.name.split('.').pop() || 'jpg';
          const fileName = `${Date.now()}-${i}.${fileExt}`;
          const filePath = `${slug}/${fileName}`;

          const { error: uploadError } = await supabase.storage
            .from('car-images')
            .upload(filePath, file);

          if (!uploadError) {
            const { data } = supabase.storage.from('car-images').getPublicUrl(filePath);
            if (data?.publicUrl) allImages.push(data.publicUrl);
          }
        }
      }

      setProgress('กำลังบันทึกข้อมูล...');

      const { error } = await supabase
        .from('cars')
        .update({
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
          images: allImages,
          status,
          note: note || null,
          tent: tent || null,
        })
        .eq('id', carId);

      if (error) throw error;

      alert('✅ อัปเดตข้อมูลเรียบร้อยแล้ว!');
      router.push('/admin');
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unknown error';
      alert(`เกิดข้อผิดพลาด: ${message}`);
    } finally {
      setSaving(false);
      setProgress('');
    }
  };

  const currentYear = new Date().getFullYear();

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="space-y-4">
          {[1, 2, 3].map((i) => <div key={i} className="skeleton h-24 w-full rounded-2xl" />)}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 sm:py-12">
      {/* Header */}
      <div className="mb-8">
        <Link href="/admin" className="text-sm text-[#1e3a5f] font-medium hover:underline inline-flex items-center gap-1 mb-4">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          กลับหน้า Dashboard
        </Link>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight">
          แก้ไขรถยนต์
        </h1>
        <p className="text-slate-500 mt-1 text-sm">{brand} {model} {subModel}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Info */}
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
              <input type="text" required value={model} onChange={(e) => setModel(e.target.value)} className="input-field" />
            </div>
            <div>
              <label className="input-label">รุ่นย่อย</label>
              <input type="text" value={subModel} onChange={(e) => setSubModel(e.target.value)} className="input-field" />
            </div>
            <div>
              <label className="input-label input-label-required">ปี</label>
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

        {/* Specifications */}
        <div className="section-card">
          <h2 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">สเปครถยนต์</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="input-label">ขนาดเครื่องยนต์</label>
              <input type="text" value={engineSize} onChange={(e) => setEngineSize(e.target.value)} className="input-field" />
            </div>
            <div>
              <label className="input-label">เกียร์</label>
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

        {/* Mileage & Ownership */}
        <div className="section-card">
          <h2 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">ไมล์ & ความเป็นเจ้าของ</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="input-label">เลขไมล์ (กม.)</label>
              <input type="number" value={mileage} onChange={(e) => setMileage(Number(e.target.value))} className="input-field" min={0} />
            </div>
            <div>
              <label className="input-label">จำนวนเจ้าของ</label>
              <input type="number" value={previousOwners} onChange={(e) => setPreviousOwners(Number(e.target.value))} className="input-field" min={1} />
            </div>
            <div>
              <label className="input-label">VIN</label>
              <input type="text" value={vin} onChange={(e) => setVin(e.target.value)} className="input-field" />
            </div>
            <div>
              <label className="input-label">ทะเบียนรถ</label>
              <input type="text" value={licensePlate} onChange={(e) => setLicensePlate(e.target.value)} className="input-field" />
            </div>
          </div>
        </div>

        {/* Pricing */}
        <div className="section-card">
          <h2 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">ราคา</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="input-label input-label-required">ราคาเงินสด (บาท)</label>
              <input type="number" required value={cashPrice} onChange={(e) => setCashPrice(Number(e.target.value))} className="input-field text-lg font-bold" min={0} />
            </div>
            <div>
              <label className="input-label">ราคาไฟแนนซ์</label>
              <input type="number" value={financePrice} onChange={(e) => setFinancePrice(Number(e.target.value))} className="input-field" min={0} />
            </div>
            <div>
              <label className="input-label">ราคาโปรโมชั่น</label>
              <input type="number" value={promotionPrice} onChange={(e) => setPromotionPrice(Number(e.target.value))} className="input-field" min={0} />
            </div>
            <div>
              <label className="input-label">ส่วนลด</label>
              <input type="number" value={discount} onChange={(e) => setDiscount(Number(e.target.value))} className="input-field" min={0} />
            </div>
          </div>
        </div>

        {/* Condition */}
        <div className="section-card">
          <h2 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">สภาพรถยนต์</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
            {CONDITION_BOOLEAN_FIELDS.map((field) => (
              <label key={field.key} className="flex items-center gap-3 p-3 rounded-xl border border-slate-100 hover:bg-slate-50 cursor-pointer">
                <input
                  type="checkbox"
                  checked={!!condition[field.key as keyof CarCondition]}
                  onChange={(e) => updateConditionBoolean(field.key, e.target.checked)}
                  className="w-5 h-5 rounded"
                />
                <span className="text-lg">{field.icon}</span>
                <span className="text-sm font-medium text-slate-700">{field.label}</span>
              </label>
            ))}
          </div>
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

        {/* Existing Images */}
        <div className="section-card">
          <h2 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">
            รูปภาพปัจจุบัน ({existingImages.length} รูป)
          </h2>
          {existingImages.length > 0 ? (
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 mb-4">
              {existingImages.map((url, index) => (
                <div key={index} className="relative group rounded-xl overflow-hidden aspect-square bg-slate-100">
                  <Image src={url} alt={`รูปที่ ${index + 1}`} fill className="object-cover" sizes="150px" />
                  <button
                    type="button"
                    onClick={() => removeExistingImage(index)}
                    className="absolute top-1.5 right-1.5 w-7 h-7 bg-red-500 text-white rounded-full text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md hover:bg-red-600"
                    aria-label={`ลบรูปที่ ${index + 1}`}
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-400 mb-4">ไม่มีรูปภาพ</p>
          )}
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">เพิ่มรูปภาพใหม่</h3>
          <ImageUploader onFilesReady={handleFilesReady} />
        </div>

        {/* Tracking & Notes */}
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
              placeholder="รายละเอียดเพิ่มเติม..."
            />
          </div>
        </div>

        {/* Status */}
        <div className="section-card">
          <h2 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">สถานะ</h2>
          <select value={status} onChange={(e) => setStatus(e.target.value)} className="input-field">
            <option value="draft">📝 ร่าง</option>
            <option value="available">✅ พร้อมขาย</option>
            <option value="reserved">🔒 จองแล้ว</option>
            <option value="sold">🏷️ ขายแล้ว</option>
          </select>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={saving}
          className="btn-primary w-full text-base py-4 rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {saving ? progress || 'กำลังดำเนินการ...' : '✅ บันทึกการแก้ไข'}
        </button>
      </form>
    </div>
  );
}
