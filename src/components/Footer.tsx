import Link from 'next/link';
import { CONTACT_INFO } from '@/libs/constants';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 mt-auto" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4" aria-label="Cars Center HUB หน้าหลัก">
              <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 17h8M8 17l-2-6h12l-2 6M8 17H6a2 2 0 01-2-2V9l2-4h12l2 4v6a2 2 0 01-2 2h-2" />
                </svg>
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                Cars Center <span className="text-blue-400">HUB</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-500 max-w-xs">
              แหล่งรวมรถยนต์มือสองคุณภาพดี ราคาเป็นธรรม
              พร้อมบริการจัดไฟแนนซ์ทุกรูปแบบ
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">เมนู</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="block hover:text-white transition-colors">
                  หน้าหลัก
                </Link>
              </li>
              <li>
                <Link href="/financing" className="block hover:text-white transition-colors">
                  สินเชื่อรถยนต์
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">บริการ</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/financing#documents" className="block hover:text-white transition-colors">
                  เอกสารที่ต้องเตรียม
                </Link>
              </li>
              <li>
                <Link href="/financing#process" className="block hover:text-white transition-colors">
                  ขั้นตอนขอสินเชื่อ
                </Link>
              </li>
              <li>
                <Link href="/financing#faq" className="block hover:text-white transition-colors">
                  คำถามที่พบบ่อย
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">ติดต่อเรา</h4>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-start gap-2.5">
                <svg className="w-4 h-4 text-slate-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>{CONTACT_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <svg className="w-4 h-4 text-slate-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href={`tel:${CONTACT_INFO.phone.replace(/-/g, '')}`} className="hover:text-white transition-colors">
                  {CONTACT_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <svg className="w-4 h-4 text-green-500 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.001 2C6.478 2 2 6.477 2 11.998c0 2.035.61 3.929 1.658 5.51L2 22l4.63-1.618A9.94 9.94 0 0012 22c5.523 0 10-4.477 10-10.002C22 6.477 17.523 2 12.001 2z" />
                </svg>
                <a href={CONTACT_INFO.lineUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  LINE: {CONTACT_INFO.line}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <svg className="w-4 h-4 text-slate-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>{CONTACT_INFO.businessHours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-slate-800/60 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-600">
            © {new Date().getFullYear()} Cars Center HUB. สงวนลิขสิทธิ์ทุกประการ.
          </p>
          <div className="flex items-center gap-3">
            <a
              href={CONTACT_INFO.lineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-600 hover:text-green-400 transition-colors"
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
              className="text-slate-600 hover:text-blue-400 transition-colors"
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
