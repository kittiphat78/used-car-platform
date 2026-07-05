'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith('/admin');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenuOpen]);

  const navLinks = [
    { href: '/', label: 'หน้าหลัก' },
    { href: '/financing', label: 'สินเชื่อรถยนต์' },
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
      <header
        className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80"
        role="banner"
      >
        <nav
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between"
          aria-label="เมนูหลัก"
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group" aria-label="Cars Center HUB หน้าหลัก">
            <div className="w-8 h-8 rounded-lg bg-[#0f1b2d] flex items-center justify-center">
              <svg className="w-4.5 h-4.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 17h8M8 17l-2-6h12l-2 6M8 17H6a2 2 0 01-2-2V9l2-4h12l2 4v6a2 2 0 01-2 2h-2" />
              </svg>
            </div>
            <span className="text-lg font-bold text-slate-900 tracking-tight">
              Cars Center <span className="text-[#1e3a5f]">HUB</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden sm:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive(link.href)
                    ? 'bg-slate-100 text-slate-900'
                    : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="w-px h-5 bg-slate-200 mx-1.5" />
            <Link
              href="/admin"
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                isAdmin
                  ? 'bg-slate-100 text-slate-900'
                  : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
              }`}
            >
              จัดการระบบ
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="sm:!hidden btn-icon"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="เปิดเมนู"
            aria-expanded={mobileMenuOpen}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </nav>
      </header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <>
          <div
            className="mobile-menu-overlay"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div className="mobile-menu-panel" role="dialog" aria-label="เมนูนำทาง">
            <div className="flex justify-between items-center mb-8">
              <span className="text-base font-bold text-slate-900">เมนู</span>
              <button
                className="btn-icon"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="ปิดเมนู"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    isActive(link.href)
                      ? 'bg-slate-100 text-slate-900'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}

              <div className="border-t border-slate-100 my-2" />

              <Link
                href="/admin"
                className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  isAdmin
                    ? 'bg-slate-100 text-slate-900'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                จัดการระบบ
              </Link>
            </div>
          </div>
        </>
      )}
    </>
  );
}
