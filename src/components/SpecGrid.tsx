import type { Car } from '@/types';
import { formatMileage } from '@/libs/supabase';

interface SpecGridProps {
  car: Car;
}

interface SpecItem {
  label: string;
  value: string | number | undefined;
  icon: React.ReactNode;
  bgColor: string;
}

function SpecIcon({ d, className }: { d: string; className: string }) {
  return (
    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${className}`}>
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d={d} />
      </svg>
    </div>
  );
}

export default function SpecGrid({ car }: SpecGridProps) {
  const basicSpecs: SpecItem[] = [
    {
      label: 'ปีรถ',
      value: car.year,
      icon: <SpecIcon d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" className="bg-blue-50 text-blue-600" />,
      bgColor: 'bg-blue-50',
    },
    {
      label: 'สี',
      value: car.color || 'ไม่ระบุ',
      icon: <SpecIcon d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" className="bg-emerald-50 text-emerald-600" />,
      bgColor: 'bg-emerald-50',
    },
    {
      label: 'เลขไมล์',
      value: car.mileage ? formatMileage(car.mileage) : 'ไม่ระบุ',
      icon: <SpecIcon d="M13 10V3L4 14h7v7l9-11h-7z" className="bg-orange-50 text-orange-600" />,
      bgColor: 'bg-orange-50',
    },
    {
      label: 'เกียร์',
      value: car.transmission,
      icon: <SpecIcon d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z" className="bg-purple-50 text-purple-600" />,
      bgColor: 'bg-purple-50',
    },
  ];

  const detailSpecs: SpecItem[] = [
    ...(car.engine_size ? [{
      label: 'ขนาดเครื่องยนต์',
      value: car.engine_size,
      icon: <SpecIcon d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" className="bg-red-50 text-red-600" />,
      bgColor: 'bg-red-50',
    }] : []),
    ...(car.fuel_type ? [{
      label: 'เชื้อเพลิง',
      value: car.fuel_type,
      icon: <SpecIcon d="M13 10V3L4 14h7v7l9-11h-7z" className="bg-amber-50 text-amber-600" />,
      bgColor: 'bg-amber-50',
    }] : []),
    ...(car.drive_type ? [{
      label: 'ระบบขับเคลื่อน',
      value: car.drive_type,
      icon: <SpecIcon d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" className="bg-teal-50 text-teal-600" />,
      bgColor: 'bg-teal-50',
    }] : []),
    ...(car.body_type ? [{
      label: 'ประเภทตัวถัง',
      value: car.body_type,
      icon: <SpecIcon d="M8 17h8M8 17l-2-6h12l-2 6M8 17H6a2 2 0 01-2-2V9l2-4h12l2 4v6a2 2 0 01-2 2h-2" className="bg-indigo-50 text-indigo-600" />,
      bgColor: 'bg-indigo-50',
    }] : []),
    ...(car.previous_owners ? [{
      label: 'จำนวนเจ้าของ',
      value: `${car.previous_owners} คน`,
      icon: <SpecIcon d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" className="bg-sky-50 text-sky-600" />,
      bgColor: 'bg-sky-50',
    }] : []),
  ];

  const renderSpec = (spec: SpecItem) => (
    <div key={spec.label} className="flex items-start gap-3">
      {spec.icon}
      <div>
        <p className="text-xs text-slate-500">{spec.label}</p>
        <p className="font-semibold text-slate-800 text-sm">{spec.value}</p>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Basic Specs */}
      <div>
        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">
          ข้อมูลพื้นฐาน
        </h3>
        <div className="grid grid-cols-2 gap-4">
          {basicSpecs.map(renderSpec)}
        </div>
      </div>

      {/* Detailed Specs */}
      {detailSpecs.length > 0 && (
        <div>
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">
            เครื่องยนต์ & สมรรถนะ
          </h3>
          <div className="grid grid-cols-2 gap-4">
            {detailSpecs.map(renderSpec)}
          </div>
        </div>
      )}

      {/* Sub-model & VIN */}
      {(car.sub_model || car.vin) && (
        <div>
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">
            ข้อมูลเพิ่มเติม
          </h3>
          <div className="grid grid-cols-2 gap-4">
            {car.sub_model && renderSpec({
              label: 'รุ่นย่อย',
              value: car.sub_model,
              icon: <SpecIcon d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" className="bg-pink-50 text-pink-600" />,
              bgColor: 'bg-pink-50',
            })}
            {car.vin && renderSpec({
              label: 'VIN / เลขตัวถัง',
              value: car.vin,
              icon: <SpecIcon d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" className="bg-gray-50 text-gray-600" />,
              bgColor: 'bg-gray-50',
            })}
          </div>
        </div>
      )}
    </div>
  );
}
