import Link from 'next/link';
import { CONTACT_INFO } from '@/libs/constants';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-slate-900 to-slate-950 text-slate-400 mt-auto" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-4 group" aria-label="AutoHub หน้าหลัก">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#1e3a5f] to-[#2c5282] flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 17h8M8 17l-2-6h12l-2 6M8 17H6a2 2 0 01-2-2V9l2-4h12l2 4v6a2 2 0 01-2 2h-2" />
                </svg>
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                Auto<span className="text-blue-400">Hub</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-500 max-w-xs">
              แหล่งรวมรถยนต์มือสองคุณภาพดี ราคาเป็นธรรม
              พร้อมบริการจัดไฟแนนซ์ทุกรูปแบบ
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">เมนู</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition-colors inline-flex items-center gap-2">
                  หน้าหลัก
                </Link>
              </li>
              <li>
                <Link href="/financing" className="hover:text-white transition-colors inline-flex items-center gap-2">
                  สินเชื่อรถยนต์
                </Link>
              </li>
            </ul>
          </div>

          {/* Financing */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">บริการ</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/financing#documents" className="hover:text-white transition-colors">
                  เอกสารที่ต้องเตรียม
                </Link>
              </li>
              <li>
                <Link href="/financing#process" className="hover:text-white transition-colors">
                  ขั้นตอนขอสินเชื่อ
                </Link>
              </li>
              <li>
                <Link href="/financing#faq" className="hover:text-white transition-colors">
                  คำถามที่พบบ่อย
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">ติดต่อเรา</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-slate-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {CONTACT_INFO.address}
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-slate-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href={`tel:${CONTACT_INFO.phone.replace(/-/g, '')}`} className="hover:text-white transition-colors">
                  {CONTACT_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-green-500 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.001 2C6.478 2 2 6.477 2 11.998c0 2.035.61 3.929 1.658 5.51L2 22l4.63-1.618A9.94 9.94 0 0012 22c5.523 0 10-4.477 10-10.002C22 6.477 17.523 2 12.001 2z" />
                </svg>
                <a href={CONTACT_INFO.lineUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  LINE: {CONTACT_INFO.line}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-slate-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {CONTACT_INFO.businessHours}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-600">
            © {new Date().getFullYear()} AutoHub. สงวนลิขสิทธิ์ทุกประการ.
          </p>
          <div className="flex items-center gap-4">
            <a
              href={CONTACT_INFO.lineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-green-400 transition-colors"
              aria-label="LINE"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.001 2C6.478 2 2 6.477 2 11.998c0 2.035.61 3.929 1.658 5.51L2 22l4.63-1.618A9.94 9.94 0 0012 22c5.523 0 10-4.477 10-10.002C22 6.477 17.523 2 12.001 2z" />
              </svg>
            </a>
            <a
              href={CONTACT_INFO.messenger}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-blue-400 transition-colors"
              aria-label="Messenger"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.477 2 2 6.145 2 11.243c0 2.908 1.438 5.503 3.686 7.198V22l3.452-1.896c.92.256 1.895.396 2.862.396 5.523 0 10-4.145 10-9.257C22 6.145 17.523 2 12 2z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
