import type { Metadata } from 'next';
import FinancingPageClient from './FinancingPageClient';

export const metadata: Metadata = {
  title: 'สินเชื่อรถยนต์มือสอง — Cars Center HUB | จัดไฟแนนซ์ อนุมัติง่าย ผ่อนสบาย',
  description: 'คำนวณค่างวดและขอสินเชื่อรถยนต์มือสองกับ Cars Center HUB ดอกเบี้ยพิเศษ อนุมัติไว รองรับทุกอาชีพ',
  openGraph: {
    title: 'สินเชื่อรถยนต์มือสอง — Cars Center HUB',
    description: 'จัดไฟแนนซ์รถยนต์มือสอง อนุมัติง่าย ทุกอาชีพ ดาวน์เริ่ม 0%',
    type: 'website',
  },
};

export default function FinancingPage() {
  return <FinancingPageClient />;
}
