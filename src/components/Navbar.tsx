'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith('/admin');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenuOpen]);

  const navLinks = [
    { href: '/', label: 'หน้าหลัก', icon: '🏠' },
    { href: '/financing', label: 'สินเชื่อรถยนต์', icon: '💰' },
  ];

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <>
      <a href="#main-content" className="skip-to-content">
        ข้ามไปยังเนื้อหาหลัก
      </a>
      <header className="sticky top-0 z-50 glass border-b border-white/20" role="banner">
        <nav
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between"
          aria-label="เมนูหลัก"
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group" aria-label="AutoHub หน้าหลัก">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#0f1b2d] to-[#2c5282] flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 17h8M8 17l-2-6h12l-2 6M8 17H6a2 2 0 01-2-2V9l2-4h12l2 4v6a2 2 0 01-2 2h-2" />
              </svg>
            </div>
            <span className="text-xl font-bold text-slate-800 tracking-tight">
              Auto<span className="text-[#1e3a5f]">Hub</span>
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden sm:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  isActive(link.href)
                    ? 'bg-[#0f1b2d] text-white shadow-md'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-800'
                }`}
              >
                <span className="mr-1.5">{link.icon}</span>
                {link.label}
              </Link>
            ))}
            <Link
              href="/admin"
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                isAdmin
                  ? 'bg-[#0f1b2d] text-white shadow-md'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-800'
              }`}
            >
              <span className="mr-1.5">⚙️</span>
              จัดการระบบ
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="sm:hidden btn-icon"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="เปิดเมนู"
            aria-expanded={mobileMenuOpen}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <>
          <div
            className="mobile-menu-overlay"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div className="mobile-menu-panel" role="dialog" aria-label="เมนูนำทาง">
            {/* Close Button */}
            <div className="flex justify-between items-center mb-8">
              <span className="text-lg font-bold text-slate-800">เมนู</span>
              <button
                className="btn-icon"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="ปิดเมนู"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Mobile Nav Links */}
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center gap-3 px-4 py-3.5 rounded-xl text-base font-medium transition-all ${
                    isActive(link.href)
                      ? 'bg-[#0f1b2d] text-white shadow-md'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span className="text-lg">{link.icon}</span>
                  {link.label}
                </Link>
              ))}

              <div className="border-t border-slate-100 my-3" />

              <Link
                href="/admin"
                className={`flex items-center gap-3 px-4 py-3.5 rounded-xl text-base font-medium transition-all ${
                  isAdmin
                    ? 'bg-[#0f1b2d] text-white shadow-md'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="text-lg">⚙️</span>
                จัดการระบบ
              </Link>
            </div>
          </div>
        </>
      )}
    </>
  );
}
