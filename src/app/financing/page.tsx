import type { Metadata } from 'next';
import FinancingPageClient from './FinancingPageClient';

export const metadata: Metadata = {
  title: 'สินเชื่อรถยนต์มือสอง — AutoHub | จัดไฟแนนซ์ อนุมัติง่าย ผ่อนสบาย',
  description:
    'บริการจัดไฟแนนซ์รถยนต์มือสอง อนุมัติง่าย ทุกอาชีพ ดาวน์เริ่ม 0% พร้อมเครื่องคำนวณค่างวดออนไลน์ เอกสารที่ต้องเตรียม และคำถามที่พบบ่อย',
  openGraph: {
    title: 'สินเชื่อรถยนต์มือสอง — AutoHub',
    description: 'จัดไฟแนนซ์รถยนต์มือสอง อนุมัติง่าย ทุกอาชีพ ดาวน์เริ่ม 0%',
    type: 'website',
  },
};

export default function FinancingPage() {
  return <FinancingPageClient />;
}
