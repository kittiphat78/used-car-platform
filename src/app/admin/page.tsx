'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { supabase, formatPrice } from '@/libs/supabase';
import { CAR_STATUSES } from '@/libs/constants';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import type { Car, CarStatus } from '@/types';

export default function AdminDashboardPage() {
  const router = useRouter();
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<CarStatus | 'all'>('all');
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());

  const fetchCars = async () => {
    setLoading(true);
    const { data } = await supabase
      .from('cars')
      .select('*')
      .order('created_at', { ascending: false });
    setCars((data as Car[]) || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchCars();
  }, []);

  // Stats
  const stats = useMemo(() => {
    const available = cars.filter((c) => c.status === 'available').length;
    const reserved = cars.filter((c) => c.status === 'reserved').length;
    const sold = cars.filter((c) => c.status === 'sold').length;
    const draft = cars.filter((c) => c.status === 'draft').length;
    const missingImages = cars.filter((c) => !c.images || c.images.length === 0).length;
    const incomplete = cars.filter((c) => !c.color || !c.mileage || c.cash_price <= 0).length;
    return { available, reserved, sold, draft, total: cars.length, missingImages, incomplete };
  }, [cars]);

  // Filtered cars
  const filteredCars = useMemo(() => {
    let result = cars;
    if (statusFilter !== 'all') {
      result = result.filter((c) => c.status === statusFilter);
    }
    if (search.trim()) {
      const s = search.toLowerCase();
      result = result.filter(
        (c) =>
          c.brand.toLowerCase().includes(s) ||
          c.model.toLowerCase().includes(s) ||
          (c.sub_model && c.sub_model.toLowerCase().includes(s))
      );
    }
    return result;
  }, [cars, statusFilter, search]);

  const handleToggleStatus = async (car: Car, newStatus: CarStatus) => {
    const { error } = await supabase
      .from('cars')
      .update({ status: newStatus })
      .eq('id', car.id);

    if (!error) {
      setCars((prev) =>
        prev.map((c) => (c.id === car.id ? { ...c, status: newStatus } : c))
      );
    } else {
      alert(`เกิดข้อผิดพลาด: ${error.message}`);
    }
  };

  const handleDelete = async (car: Car) => {
    if (!confirm(`คุณต้องการลบ "${car.brand} ${car.model}" ออกจากระบบใช่หรือไม่?`)) {
      return;
    }

    try {
      if (car.images && car.images.length > 0) {
        const filePaths = car.images
          .map((url) => {
            const parts = url.split('/car-images/');
            return parts[1] || '';
          })
          .filter(Boolean);

        if (filePaths.length > 0) {
          await supabase.storage.from('car-images').remove(filePaths);
        }
      }

      const { error } = await supabase.from('cars').delete().eq('id', car.id);
      if (error) throw error;

      setCars((prev) => prev.filter((c) => c.id !== car.id));
      setSelectedIds((prev) => {
        const next = new Set(prev);
        next.delete(car.id);
        return next;
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unknown error';
      alert(`เกิดข้อผิดพลาด: ${message}`);
    }
  };

  const handleBulkDelete = async () => {
    if (selectedIds.size === 0) return;
    if (!confirm(`คุณต้องการลบรถยนต์ ${selectedIds.size} คัน ออกจากระบบใช่หรือไม่?`)) return;

    for (const id of selectedIds) {
      const car = cars.find((c) => c.id === id);
      if (car) {
        try {
          if (car.images && car.images.length > 0) {
            const filePaths = car.images.map((url) => url.split('/car-images/')[1] || '').filter(Boolean);
            if (filePaths.length > 0) await supabase.storage.from('car-images').remove(filePaths);
          }
          await supabase.from('cars').delete().eq('id', car.id);
        } catch {
          // continue
        }
      }
    }
    setSelectedIds(new Set());
    fetchCars();
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    document.cookie = 'autohub-token=; path=/; max-age=0';
    router.push('/login');
  };

  const toggleSelect = (id: number) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleSelectAll = () => {
    if (selectedIds.size === filteredCars.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(filteredCars.map((c) => c.id)));
    }
  };

  const getStatusBadge = (status: string) => {
    const config = CAR_STATUSES.find((s) => s.value === status);
    return config || { value: status, label: status, color: 'slate', icon: '' };
  };

  const getNextStatus = (current: CarStatus): CarStatus => {
    const flow: Record<CarStatus, CarStatus> = {
      draft: 'available',
      available: 'reserved',
      reserved: 'sold',
      sold: 'available',
    };
    return flow[current] || 'available';
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight">
            Admin Dashboard
          </h1>
          <p className="text-slate-500 mt-1 text-sm">
            จัดการรถยนต์ทั้งหมด {stats.total} คัน
          </p>
        </div>
        <div className="flex gap-3">
          <Link href="/admin/add" className="btn-primary">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            เพิ่มรถใหม่
          </Link>
          <button onClick={handleLogout} className="btn-ghost text-slate-500">
            ออกจากระบบ
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3 mb-8">
        {[
          { label: 'พร้อมขาย', value: stats.available, color: 'text-emerald-600', bg: 'bg-emerald-50', icon: '✅' },
          { label: 'จองแล้ว', value: stats.reserved, color: 'text-amber-600', bg: 'bg-amber-50', icon: '🔒' },
          { label: 'ขายแล้ว', value: stats.sold, color: 'text-red-600', bg: 'bg-red-50', icon: '🏷️' },
          { label: 'ร่าง', value: stats.draft, color: 'text-slate-500', bg: 'bg-slate-50', icon: '📝' },
          { label: 'ไม่มีรูป', value: stats.missingImages, color: 'text-orange-600', bg: 'bg-orange-50', icon: '🖼️' },
          { label: 'ข้อมูลไม่ครบ', value: stats.incomplete, color: 'text-purple-600', bg: 'bg-purple-50', icon: '⚠️' },
        ].map((stat) => (
          <div key={stat.label} className="stat-card">
            <div className="flex items-center gap-2 mb-2">
              <span className={`w-8 h-8 rounded-lg ${stat.bg} flex items-center justify-center text-sm`}>
                {stat.icon}
              </span>
            </div>
            <p className={`text-2xl font-extrabold ${stat.color}`}>{stat.value}</p>
            <p className="text-xs text-slate-500 mt-0.5">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="flex-1 relative">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field pl-10"
            placeholder="ค้นหายี่ห้อ, รุ่น..."
          />
        </div>
        <div className="tab-bar flex-shrink-0">
          <button
            className={`tab-item ${statusFilter === 'all' ? 'active' : ''}`}
            onClick={() => setStatusFilter('all')}
          >
            ทั้งหมด ({stats.total})
          </button>
          {CAR_STATUSES.map((s) => (
            <button
              key={s.value}
              className={`tab-item ${statusFilter === s.value ? 'active' : ''}`}
              onClick={() => setStatusFilter(s.value as CarStatus)}
            >
              {s.icon} {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Bulk Actions */}
      {selectedIds.size > 0 && (
        <div className="flex items-center gap-3 px-4 py-3 bg-blue-50 border border-blue-100 rounded-xl mb-4 animate-fade-in">
          <span className="text-sm font-medium text-blue-700">
            เลือก {selectedIds.size} รายการ
          </span>
          <button onClick={handleBulkDelete} className="btn-danger text-xs py-1.5 px-3">
            ลบที่เลือก
          </button>
          <button onClick={() => setSelectedIds(new Set())} className="btn-ghost text-xs py-1.5 px-3">
            ยกเลิก
          </button>
        </div>
      )}

      {/* Table */}
      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="skeleton h-16 w-full" />
          ))}
        </div>
      ) : filteredCars.length === 0 ? (
        <div className="text-center py-20 section-card">
          <div className="text-5xl mb-4">🚗</div>
          <h3 className="text-lg font-bold text-slate-700 mb-2">
            {search || statusFilter !== 'all' ? 'ไม่พบรถยนต์ตามเงื่อนไข' : 'ยังไม่มีรถยนต์ในระบบ'}
          </h3>
          <p className="text-slate-500 mb-6 text-sm">
            {search || statusFilter !== 'all'
              ? 'ลองเปลี่ยนคำค้นหาหรือตัวกรอง'
              : 'กดปุ่ม "เพิ่มรถใหม่" เพื่อเริ่มต้น'}
          </p>
          {!search && statusFilter === 'all' && (
            <Link href="/admin/add" className="btn-primary">
              เพิ่มรถคันแรก
            </Link>
          )}
        </div>
      ) : (
        <div className="section-card overflow-hidden p-0">
          <div className="overflow-x-auto">
            <table className="admin-table">
              <thead>
                <tr>
                  <th className="w-10">
                    <input
                      type="checkbox"
                      checked={selectedIds.size === filteredCars.length && filteredCars.length > 0}
                      onChange={toggleSelectAll}
                      className="w-4 h-4 rounded"
                      aria-label="เลือกทั้งหมด"
                    />
                  </th>
                  <th>รูปภาพ</th>
                  <th>ชื่อรถ</th>
                  <th>ปี</th>
                  <th>ราคา</th>
                  <th>สถานะ</th>
                  <th>เต็นท์รถ</th>
                  <th>จัดการ</th>
                </tr>
              </thead>
              <tbody>
                {filteredCars.map((car) => {
                  const stConfig = getStatusBadge(car.status);
                  return (
                    <tr key={car.id}>
                      <td>
                        <input
                          type="checkbox"
                          checked={selectedIds.has(car.id)}
                          onChange={() => toggleSelect(car.id)}
                          className="w-4 h-4 rounded"
                          aria-label={`เลือก ${car.brand} ${car.model}`}
                        />
                      </td>
                      <td>
                        <div className="relative w-16 h-12 rounded-lg overflow-hidden bg-slate-100 flex-shrink-0">
                          {car.images && car.images.length > 0 ? (
                            <Image
                              src={car.images[0]}
                              alt={`${car.brand} ${car.model}`}
                              fill
                              className="object-cover"
                              sizes="64px"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-slate-300 text-xs">
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                              </svg>
                            </div>
                          )}
                        </div>
                      </td>
                      <td>
                        <Link href={`/cars/${car.slug}`} className="font-semibold text-slate-800 hover:text-[#1e3a5f] transition-colors">
                          {car.brand} {car.model}
                          {car.sub_model && <span className="text-slate-400 font-normal ml-1">{car.sub_model}</span>}
                        </Link>
                      </td>
                      <td className="text-slate-600">{car.year}</td>
                      <td>
                        <span className="font-bold text-[#0f1b2d]">{formatPrice(car.cash_price)}</span>
                        {car.promotion_price && car.promotion_price > 0 && (
                          <span className="block text-xs text-emerald-600 font-medium">
                            โปร: {formatPrice(car.promotion_price)}
                          </span>
                        )}
                      </td>
                      <td>
                        <button
                          onClick={() => handleToggleStatus(car, getNextStatus(car.status))}
                          className={`badge badge-${stConfig.value} cursor-pointer hover:opacity-80 transition-opacity`}
                          title={`คลิกเปลี่ยนเป็น "${CAR_STATUSES.find(s => s.value === getNextStatus(car.status))?.label}"`}
                        >
                          {stConfig.icon} {stConfig.label}
                        </button>
                      </td>
                      <td>
                        {car.tent ? (
                          <span className="inline-flex items-center px-2 py-1 rounded-md bg-slate-100 text-slate-600 text-xs font-medium border border-slate-200 shadow-sm">
                            🎪 {car.tent}
                          </span>
                        ) : (
                          <span className="text-slate-400 text-xs">-</span>
                        )}
                      </td>
                      <td>
                        <div className="flex items-center gap-2">
                          <Link
                            href={`/admin/edit/${car.id}`}
                            className="btn-ghost text-xs py-1.5 px-3"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                            แก้ไข
                          </Link>
                          <button
                            onClick={() => handleDelete(car)}
                            className="btn-ghost text-xs py-1.5 px-3 text-red-500 hover:text-red-700 hover:bg-red-50"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                            ลบ
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
