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
          className={`w-5 h-5 flex-shrink-0 text-slate-400 transition-transform ${open ? 'rotate-180' : ''}`}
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

export default function FinancingPageClient() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      {/* Hero */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-700 text-sm font-medium mb-6">
          💰 บริการสินเชื่อรถยนต์
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-800 tracking-tight mb-4">
          จัดไฟแนนซ์รถยนต์มือสอง
          <br className="hidden sm:block" />
          <span className="text-[#1e3a5f]">อนุมัติง่าย ผ่อนสบาย</span>
        </h1>
        <p className="text-slate-500 max-w-2xl mx-auto text-lg">
          เราช่วยจัดหาสินเชื่อจากสถาบันการเงินชั้นนำ อัตราดอกเบี้ยพิเศษ
          ไม่ว่าอาชีพอะไรก็มีโอกาสได้รับอนุมัติ
        </p>
      </div>

      {/* Eligible Occupations */}
      <section className="mb-16" aria-labelledby="occupations-heading">
        <h2 id="occupations-heading" className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
          <span className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600 text-sm">👤</span>
          อาชีพที่สามารถขอสินเชื่อได้
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {[
            { icon: '🏢', label: 'พนักงานบริษัท' },
            { icon: '🏛️', label: 'ข้าราชการ / รัฐวิสาหกิจ' },
            { icon: '🏪', label: 'เจ้าของกิจการ' },
            { icon: '🛒', label: 'ค้าขาย / อาชีพอิสระ' },
            { icon: '🚕', label: 'ขับรถสาธารณะ' },
            { icon: '👨‍⚕️', label: 'แพทย์ / ทนาย / วิชาชีพ' },
            { icon: '👩‍🌾', label: 'เกษตรกร' },
            { icon: '📱', label: 'ฟรีแลนซ์ / ออนไลน์' },
          ].map((item) => (
            <div key={item.label} className="section-card flex items-center gap-3">
              <span className="text-2xl">{item.icon}</span>
              <span className="text-sm font-medium text-slate-700">{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Required Documents */}
      <section className="mb-16" id="documents" aria-labelledby="documents-heading">
        <h2 id="documents-heading" className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
          <span className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 text-sm">📋</span>
          เอกสารที่ต้องเตรียม
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { title: 'บัตรประชาชน', desc: 'ตัวจริง + สำเนา ที่ยังไม่หมดอายุ', required: true },
            { title: 'ทะเบียนบ้าน', desc: 'ตัวจริง + สำเนา', required: true },
            { title: 'สลิปเงินเดือน / หนังสือรับรองรายได้', desc: 'ย้อนหลัง 3-6 เดือน', required: true },
            { title: 'Statement บัญชีธนาคาร', desc: 'ย้อนหลัง 6 เดือน', required: true },
            { title: 'ทะเบียนพาณิชย์ / หนังสือจดทะเบียน', desc: 'สำหรับเจ้าของกิจการ', required: false },
            { title: 'ใบอนุญาตประกอบอาชีพ', desc: 'สำหรับอาชีพที่ต้องมีใบอนุญาต', required: false },
          ].map((doc) => (
            <div key={doc.title} className="section-card flex gap-4">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${doc.required ? 'bg-blue-50 text-blue-600' : 'bg-slate-50 text-slate-400'}`}>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-slate-800 text-sm flex items-center gap-2">
                  {doc.title}
                  {doc.required && <span className="text-[10px] px-1.5 py-0.5 rounded bg-red-50 text-red-600 font-bold">จำเป็น</span>}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">{doc.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Approval Process */}
      <section className="mb-16" id="process" aria-labelledby="process-heading">
        <h2 id="process-heading" className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
          <span className="w-8 h-8 rounded-lg bg-purple-50 flex items-center justify-center text-purple-600 text-sm">📐</span>
          ขั้นตอนการขอสินเชื่อ
        </h2>
        <div className="space-y-6">
          {[
            { step: 1, title: 'เลือกรถที่ชอบ', desc: 'เลือกรถยนต์ที่ต้องการจากรายการของเรา หรือติดต่อสอบถามรุ่นที่สนใจ', time: 'ใช้เวลา: ตามสะดวก' },
            { step: 2, title: 'ยื่นเอกสาร', desc: 'เตรียมเอกสารตามรายการข้างต้นและยื่นให้ทีมงานของเรา สามารถส่งผ่าน LINE ได้', time: 'ใช้เวลา: 15-30 นาที' },
            { step: 3, title: 'รอการอนุมัติ', desc: 'ทีมงานจะยื่นเรื่องให้สถาบันการเงินหลายแห่งเพื่อหาเงื่อนไขที่ดีที่สุดให้คุณ', time: 'ใช้เวลา: 1-3 วันทำการ' },
            { step: 4, title: 'เซ็นสัญญา & รับรถ', desc: 'เมื่ออนุมัติแล้ว นัดเซ็นสัญญาและรับรถได้เลย พร้อมตรวจสภาพรถร่วมกัน', time: 'ใช้เวลา: 1-2 ชั่วโมง' },
          ].map((item) => (
            <div key={item.step} className="timeline-step">
              <div className="timeline-dot">{item.step}</div>
              <div className="flex-1 pb-6">
                <h3 className="font-bold text-slate-800 mb-1">{item.title}</h3>
                <p className="text-sm text-slate-500 mb-2">{item.desc}</p>
                <span className="text-xs text-blue-600 font-medium bg-blue-50 px-2.5 py-1 rounded-full">
                  ⏱ {item.time}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Approval Tips */}
      <section className="mb-16" aria-labelledby="tips-heading">
        <h2 id="tips-heading" className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
          <span className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center text-amber-600 text-sm">💡</span>
          เคล็ดลับเพิ่มโอกาสอนุมัติ
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { tip: 'เตรียมเอกสารให้ครบถ้วน', desc: 'ยิ่งเอกสารครบ ยิ่งพิจารณาได้เร็ว' },
            { tip: 'มีเงินดาวน์ 10-20%', desc: 'เพิ่มโอกาสอนุมัติและลดค่างวดต่อเดือน' },
            { tip: 'ประวัติเครดิตดี', desc: 'ไม่มีประวัติค้างชำระ หรือติดเครดิตบูโร' },
            { tip: 'มีผู้ค้ำประกัน', desc: 'หากรายได้ไม่เพียงพอ สามารถเพิ่มผู้ค้ำได้' },
          ].map((item) => (
            <div key={item.tip} className="section-card flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                <svg className="w-3.5 h-3.5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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

      {/* FAQ */}
      <section className="mb-16" id="faq" aria-labelledby="faq-heading">
        <h2 id="faq-heading" className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
          <span className="w-8 h-8 rounded-lg bg-sky-50 flex items-center justify-center text-sky-600 text-sm">❓</span>
          คำถามที่พบบ่อย
        </h2>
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

      {/* Finance Calculator */}
      <section className="mb-16" aria-labelledby="calculator-heading">
        <h2 id="calculator-heading" className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
          <span className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 text-sm">📊</span>
          คำนวณค่างวดเบื้องต้น
        </h2>
        <div className="section-card">
          <FinanceCalculator cashPrice={500000} minDown={50000} />
        </div>
      </section>

      {/* CTA */}
      <section className="text-center py-12 px-6 rounded-3xl" style={{ background: 'var(--gradient-hero)' }}>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
          พร้อมเริ่มต้นแล้วหรือยัง?
        </h2>
        <p className="text-blue-200 mb-8 max-w-lg mx-auto">
          ติดต่อทีมงานเพื่อปรึกษาเรื่องสินเชื่อฟรี ไม่มีค่าใช้จ่าย
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href={`tel:${CONTACT_INFO.phone.replace(/-/g, '')}`}
            className="btn-contact btn-contact-call justify-center px-8"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            โทรปรึกษา
          </a>
          <a
            href={CONTACT_INFO.lineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-contact btn-contact-line justify-center px-8"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12.001 2C6.478 2 2 6.477 2 11.998c0 2.035.61 3.929 1.658 5.51L2 22l4.63-1.618A9.94 9.94 0 0012 22c5.523 0 10-4.477 10-10.002C22 6.477 17.523 2 12.001 2z" />
            </svg>
            แชท LINE
          </a>
        </div>
      </section>
    </div>
  );
}
