'use client';

import { useState } from 'react';
import FinanceCalculator from '@/components/FinanceCalculator';
import { CONTACT_INFO } from '@/libs/constants';

function AccordionItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="accordion-item">
      <button
        className="accordion-trigger"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span>{question}</span>
        <svg
          className={`w-4 h-4 flex-shrink-0 text-slate-400 transition-transform ${open ? 'rotate-180' : ''}`}
          fill="none" stroke="currentColor" viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && (
        <div className="accordion-content animate-fade-in">
          <p>{answer}</p>
        </div>
      )}
    </div>
  );
}

function SectionHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-6">
      <h2 className="text-lg font-bold text-slate-800">{title}</h2>
      {subtitle && <p className="text-sm text-slate-500 mt-0.5">{subtitle}</p>}
    </div>
  );
}

export default function FinancingPageClient() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      {/* Hero */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-50 text-blue-700 text-xs font-medium mb-4">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          บริการสินเชื่อรถยนต์
        </div>
        <h1 className="text-slate-800 mb-3">
          จัดไฟแนนซ์รถยนต์มือสอง
          <br className="hidden sm:block" />
          <span className="text-[#1e3a5f]">อนุมัติง่าย ผ่อนสบาย</span>
        </h1>
        <p className="text-slate-500 max-w-lg mx-auto text-base">
          เราช่วยจัดหาสินเชื่อจากสถาบันการเงินชั้นนำ อัตราดอกเบี้ยพิเศษ
          ไม่ว่าอาชีพอะไรก็มีโอกาสได้รับอนุมัติ
        </p>
      </div>

      {/* ─── Finance Calculator (Primary Action) ─── */}
      <section className="mb-12" aria-labelledby="calculator-heading">
        <SectionHeader title="คำนวณค่างวดเบื้องต้น" />
        <div className="section-card">
          <FinanceCalculator cashPrice={500000} minDown={50000} />
        </div>
      </section>

      <hr className="border-slate-100 my-12" />

      {/* ─── Eligible Occupations ─── */}
      <section className="mb-12" aria-labelledby="occupations-heading">
        <SectionHeader title="อาชีพที่สามารถขอสินเชื่อได้" />
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { icon: '🏢', label: 'พนักงานบริษัท' },
            { icon: '🏛️', label: 'ข้าราชการ' },
            { icon: '🏪', label: 'เจ้าของกิจการ' },
            { icon: '🛒', label: 'ค้าขาย / อิสระ' },
            { icon: '🚕', label: 'ขับรถสาธารณะ' },
            { icon: '👨‍⚕️', label: 'วิชาชีพ' },
            { icon: '👩‍🌾', label: 'เกษตรกร' },
            { icon: '📱', label: 'ฟรีแลนซ์' },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-2.5 px-4 py-3 rounded-xl border border-slate-100 bg-white">
              <span className="text-xl">{item.icon}</span>
              <span className="text-sm font-medium text-slate-700">{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Required Documents ─── */}
      <section className="mb-12" id="documents" aria-labelledby="documents-heading">
        <SectionHeader title="เอกสารที่ต้องเตรียม" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { title: 'บัตรประชาชน', desc: 'ตัวจริง + สำเนา ที่ยังไม่หมดอายุ', required: true },
            { title: 'ทะเบียนบ้าน', desc: 'ตัวจริง + สำเนา', required: true },
            { title: 'สลิปเงินเดือน / หนังสือรับรองรายได้', desc: 'ย้อนหลัง 3-6 เดือน', required: true },
            { title: 'Statement บัญชีธนาคาร', desc: 'ย้อนหลัง 6 เดือน', required: true },
            { title: 'ทะเบียนพาณิชย์', desc: 'สำหรับเจ้าของกิจการ', required: false },
            { title: 'ใบอนุญาตประกอบอาชีพ', desc: 'สำหรับอาชีพที่ต้องมี', required: false },
          ].map((doc) => (
            <div key={doc.title} className="flex gap-3 px-4 py-3.5 rounded-xl border border-slate-100 bg-white">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 ${doc.required ? 'bg-blue-50 text-blue-600' : 'bg-slate-50 text-slate-400'}`}>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-slate-800 text-sm flex items-center gap-1.5">
                  {doc.title}
                  {doc.required && <span className="text-[10px] px-1.5 py-0.5 rounded bg-red-50 text-red-600 font-bold">จำเป็น</span>}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">{doc.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Process ─── */}
      <section className="mb-12" id="process" aria-labelledby="process-heading">
        <SectionHeader title="ขั้นตอนการขอสินเชื่อ" />
        <div className="space-y-5">
          {[
            { step: 1, title: 'เลือกรถที่ชอบ', desc: 'เลือกรถยนต์ที่ต้องการจากรายการของเรา หรือติดต่อสอบถามรุ่นที่สนใจ', time: 'ตามสะดวก' },
            { step: 2, title: 'ยื่นเอกสาร', desc: 'เตรียมเอกสารตามรายการข้างต้นและยื่นให้ทีมงาน สามารถส่งผ่าน LINE ได้', time: '15-30 นาที' },
            { step: 3, title: 'รอการอนุมัติ', desc: 'ทีมงานจะยื่นเรื่องให้สถาบันการเงินหลายแห่งเพื่อหาเงื่อนไขที่ดีที่สุด', time: '1-3 วันทำการ' },
            { step: 4, title: 'เซ็นสัญญา & รับรถ', desc: 'เมื่ออนุมัติแล้ว นัดเซ็นสัญญาและรับรถได้เลย พร้อมตรวจสภาพร่วมกัน', time: '1-2 ชั่วโมง' },
          ].map((item) => (
            <div key={item.step} className="timeline-step">
              <div className="timeline-dot">{item.step}</div>
              <div className="flex-1 pb-2">
                <h3 className="font-semibold text-slate-800 text-sm mb-1">{item.title}</h3>
                <p className="text-sm text-slate-500 mb-2">{item.desc}</p>
                <span className="text-xs text-blue-600 font-medium bg-blue-50 px-2 py-0.5 rounded-full">
                  {item.time}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Tips ─── */}
      <section className="mb-12" aria-labelledby="tips-heading">
        <SectionHeader title="เคล็ดลับเพิ่มโอกาสอนุมัติ" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { tip: 'เตรียมเอกสารให้ครบถ้วน', desc: 'ยิ่งเอกสารครบ ยิ่งพิจารณาได้เร็ว' },
            { tip: 'มีเงินดาวน์ 10-20%', desc: 'เพิ่มโอกาสอนุมัติและลดค่างวดต่อเดือน' },
            { tip: 'ประวัติเครดิตดี', desc: 'ไม่มีประวัติค้างชำระ หรือติดเครดิตบูโร' },
            { tip: 'มีผู้ค้ำประกัน', desc: 'หากรายได้ไม่เพียงพอ สามารถเพิ่มผู้ค้ำได้' },
          ].map((item) => (
            <div key={item.tip} className="flex items-start gap-3 px-4 py-3.5 rounded-xl border border-slate-100 bg-white">
              <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                <svg className="w-3 h-3 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-slate-800 text-sm">{item.tip}</h3>
                <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section className="mb-12" id="faq" aria-labelledby="faq-heading">
        <SectionHeader title="คำถามที่พบบ่อย" />
        <div className="space-y-0">
          <AccordionItem
            question="ไม่มีสลิปเงินเดือน สามารถขอสินเชื่อได้ไหม?"
            answer="ได้ค่ะ หากเป็นอาชีพอิสระหรือค้าขาย สามารถใช้ Statement บัญชีธนาคารย้อนหลัง 6-12 เดือน แทนสลิปเงินเดือนได้ หรือสามารถใช้หลักฐานรายได้อื่นๆ เช่น ใบกำกับภาษี หรือสัญญาจ้างงาน"
          />
          <AccordionItem
            question="ดาวน์ 0% ได้จริงหรือ?"
            answer="บางรุ่นและบางเงื่อนไขสามารถจัดไฟแนนซ์ดาวน์ 0% ได้จริงค่ะ ขึ้นอยู่กับปีรถ ราคา และเครดิตของผู้ซื้อ ทีมงานจะช่วยหาเงื่อนไขที่ดีที่สุดให้"
          />
          <AccordionItem
            question="ใช้เวลาอนุมัติกี่วัน?"
            answer="โดยทั่วไปใช้เวลา 1-3 วันทำการค่ะ บางกรณีที่เอกสารครบและเครดิตดี อาจได้รับอนุมัติภายในวันเดียว"
          />
          <AccordionItem
            question="ค้างชำระหนี้อื่นอยู่ ขอสินเชื่อได้ไหม?"
            answer="ขึ้นอยู่กับประวัติเครดิตค่ะ หากมีการค้างชำระไม่มาก และมีรายได้เพียงพอ ยังมีโอกาสได้รับอนุมัติ แนะนำให้ติดต่อเราเพื่อประเมินเบื้องต้น"
          />
          <AccordionItem
            question="สามารถเลือกผ่อนกี่ปีได้?"
            answer="สามารถเลือกผ่อนได้ตั้งแต่ 48 งวด (4 ปี) ถึง 84 งวด (7 ปี) ค่ะ ยิ่งผ่อนยาว ค่างวดยิ่งน้อย แต่ดอกเบี้ยรวมจะมากขึ้น"
          />
          <AccordionItem
            question="ต้องมีคนค้ำประกันไหม?"
            answer="ไม่จำเป็นทุกกรณีค่ะ หากรายได้เพียงพอและเครดิตดี สามารถขอสินเชื่อโดยไม่มีผู้ค้ำได้ แต่หากต้องการเพิ่มโอกาสอนุมัติ สามารถเพิ่มผู้ค้ำได้"
          />
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="text-center py-10 px-6 rounded-2xl" style={{ background: 'var(--gradient-hero)' }}>
        <h2 className="text-xl sm:text-2xl font-bold text-white mb-2">
          พร้อมเริ่มต้นแล้วหรือยัง?
        </h2>
        <p className="text-blue-200/90 text-sm mb-8 max-w-md mx-auto">
          ติดต่อทีมงานเพื่อปรึกษาเรื่องสินเชื่อฟรี ไม่มีค่าใช้จ่าย
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href={`tel:${CONTACT_INFO.phone.replace(/-/g, '')}`}
            className="btn-contact btn-contact-call justify-center px-6"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            โทรปรึกษา
          </a>
          <a
            href={CONTACT_INFO.lineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-contact btn-contact-line justify-center px-6"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12.001 2C6.478 2 2 6.477 2 11.998c0 2.035.61 3.929 1.658 5.51L2 22l4.63-1.618A9.94 9.94 0 0012 22c5.523 0 10-4.477 10-10.002C22 6.477 17.523 2 12.001 2z" />
            </svg>
            แชท LINE
          </a>
        </div>
      </section>
    </div>
  );
}
