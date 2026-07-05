'use client';

import React, { useState, useMemo } from 'react';
import { LOAN_TERMS, DEFAULT_INTEREST_RATE, DEFAULT_LOAN_TERM } from '@/libs/constants';
import { formatPrice } from '@/libs/supabase';

interface CalculatorProps {
  cashPrice?: number;
  minDown?: number;
}

export default function FinanceCalculator({ cashPrice = 0, minDown = 0 }: CalculatorProps) {
  const [localCashPrice, setLocalCashPrice] = useState(cashPrice);
  const [downPayment, setDownPayment] = useState(minDown);
  const [principal, setPrincipal] = useState(Math.max(0, cashPrice - minDown));
  
  const [interestRate, setInterestRate] = useState(DEFAULT_INTEREST_RATE);
  const [months, setMonths] = useState(DEFAULT_LOAN_TERM);
  const [balloonPayment, setBalloonPayment] = useState(0);

  const handlePriceChange = (val: number) => {
    const newVal = Math.max(0, val);
    setLocalCashPrice(newVal);
    // Keep down payment the same, adjust principal
    setPrincipal(Math.max(0, newVal - downPayment));
  };

  const handleDownChange = (val: number) => {
    const newVal = Math.max(0, val);
    setDownPayment(newVal);
    setPrincipal(Math.max(0, localCashPrice - newVal));
  };

  const handlePrincipalChange = (val: number) => {
    const newVal = Math.max(0, val);
    setPrincipal(newVal);
    if (newVal > localCashPrice) {
      setLocalCashPrice(newVal);
      setDownPayment(0);
    } else {
      setDownPayment(Math.max(0, localCashPrice - newVal));
    }
  };

  const calculations = useMemo(() => {
    const activePrincipal = principal - balloonPayment;

    if (activePrincipal <= 0) {
      return { financeAmount: 0, totalInterest: 0, monthlyInstallment: 0, totalPayment: 0 };
    }

    const years = months / 12;
    const totalInterest = activePrincipal * (interestRate / 100) * years;
    const totalAmount = activePrincipal + totalInterest;

    // Flat Rate + VAT 7%
    const baseInstallment = totalAmount / months;
    const installmentWithVat = baseInstallment * 1.07;
    const monthlyInstallment = Math.round(installmentWithVat);
    const totalPayment = Math.round(installmentWithVat * months) + balloonPayment;

    return {
      financeAmount: Math.max(0, activePrincipal),
      totalInterest: Math.round(totalInterest * 1.07),
      monthlyInstallment,
      totalPayment,
    };
  }, [principal, interestRate, months, balloonPayment]);

  const downPercent = localCashPrice > 0 ? ((downPayment / localCashPrice) * 100).toFixed(0) : '0';

  return (
    <div id="finance-calculator">
      {/* Header */}
      <div className="flex items-start gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
          <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
          </svg>
        </div>
        <div className="flex-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-slate-800">
              เครื่องคำนวณค่างวดไฟแนนซ์
            </h3>
            <p className="text-sm text-slate-500">
              คำนวณแบบ Flat Rate (รวม VAT 7%) ลิงก์ทุกค่าอัตโนมัติ
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Cash Price */}
          <div>
            <label className="input-label" htmlFor="cash-price">
              ราคารถ
            </label>
            <div className="flex gap-3 items-center">
              <input
                id="cash-price"
                type="number"
                value={localCashPrice || ''}
                onChange={(e) => handlePriceChange(Number(e.target.value))}
                className="input-field flex-1 text-lg font-medium"
                min={0}
                placeholder="ระบุราคารถ..."
              />
              <span className="text-sm text-slate-400 whitespace-nowrap">บาท</span>
            </div>
          </div>

          {/* Down Payment */}
          <div>
            <label className="input-label" htmlFor="down-payment">
              เงินดาวน์
              <span className="ml-2 text-[#1e3a5f] font-bold">({downPercent}%)</span>
            </label>
            <div className="flex gap-3 items-center">
              <input
                id="down-payment"
                type="number"
                value={downPayment || ''}
                onChange={(e) => handleDownChange(Number(e.target.value))}
                className="input-field flex-1 text-lg font-medium"
                min={0}
                placeholder="ระบุเงินดาวน์..."
              />
              <span className="text-sm text-slate-400 whitespace-nowrap">บาท</span>
            </div>
          </div>
        </div>

        {/* Principal (Finance Amount) */}
        <div>
          <label className="input-label" htmlFor="principal">
            ยอดจัดไฟแนนซ์ (เงินต้น)
          </label>
          <div className="flex gap-3 items-center">
            <input
              id="principal"
              type="number"
              value={principal || ''}
              onChange={(e) => handlePrincipalChange(Number(e.target.value))}
              className="input-field flex-1 text-lg font-bold text-blue-700 bg-blue-50/50 border-blue-200"
              min={0}
              placeholder="ระบุยอดจัดไฟแนนซ์..."
            />
            <span className="text-sm text-slate-400 whitespace-nowrap">บาท</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Interest Rate */}
          <div>
            <label className="input-label" htmlFor="interest-rate">อัตราดอกเบี้ยต่อปี (%)</label>
            <input
              id="interest-rate"
              type="number"
              step="0.1"
              min="0"
              max="20"
              value={interestRate || ''}
              onChange={(e) => setInterestRate(Number(e.target.value))}
              className="input-field"
            />
          </div>

          {/* Balloon Payment */}
          <div>
            <label className="input-label" htmlFor="balloon-payment">
              บอลลูน (ค้างจ่ายงวดสุดท้าย)
              <span className="text-slate-400 font-normal ml-1">ไม่บังคับ</span>
            </label>
            <div className="flex gap-3 items-center">
              <input
                id="balloon-payment"
                type="number"
                value={balloonPayment || ''}
                onChange={(e) => setBalloonPayment(Math.max(0, Number(e.target.value)))}
                className="input-field flex-1"
                min={0}
                placeholder="0"
              />
              <span className="text-sm text-slate-400 whitespace-nowrap">บาท</span>
            </div>
          </div>
        </div>

        {/* Loan Term */}
        <div>
          <label className="input-label">จำนวนงวด</label>
          <div className="grid grid-cols-4 gap-2" role="radiogroup" aria-label="เลือกจำนวนงวด">
            {LOAN_TERMS.map((term) => (
              <button
                key={term.months}
                type="button"
                className={`term-btn ${months === term.months ? 'active' : ''}`}
                onClick={() => setMonths(term.months)}
                role="radio"
                aria-checked={months === term.months}
                aria-label={`${term.label} (${term.years})`}
              >
                <div className="font-bold text-sm">{term.months}</div>
                <div className="text-xs opacity-70 mt-0.5">{term.years}</div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="metric-card metric-card-primary col-span-2 sm:col-span-1">
          <p className="text-xs font-medium text-blue-300 mb-1">ค่างวด/เดือน</p>
          <p className="text-2xl sm:text-3xl font-extrabold">
            {formatPrice(calculations.monthlyInstallment)}
          </p>
        </div>
        <div className="metric-card metric-card-secondary">
          <p className="text-xs font-medium text-slate-500 mb-1">ยอดจัดไฟแนนซ์</p>
          <p className="text-lg sm:text-xl font-bold text-slate-700">
            {formatPrice(calculations.financeAmount)}
          </p>
        </div>
        <div className="metric-card metric-card-secondary">
          <p className="text-xs font-medium text-slate-500 mb-1">ดอกเบี้ยรวม</p>
          <p className="text-lg sm:text-xl font-bold text-slate-700">
            {formatPrice(calculations.totalInterest)}
          </p>
        </div>
        <div className="metric-card metric-card-secondary col-span-2 sm:col-span-1">
          <p className="text-xs font-medium text-slate-500 mb-1">ยอดชำระทั้งหมด</p>
          <p className="text-lg sm:text-xl font-bold text-slate-700">
            {formatPrice(calculations.totalPayment)}
          </p>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="mt-4 px-4 py-3 bg-slate-50 rounded-xl border border-slate-100">
        <p className="text-xs text-slate-400 text-center leading-relaxed">
          ⚠️ ผลลัพธ์เป็นการประมาณการเบื้องต้นเท่านั้น อัตราดอกเบี้ยและเงื่อนไขจริง
          อาจแตกต่างตามนโยบายของสถาบันการเงินแต่ละแห่ง กรุณาติดต่อเราเพื่อรับข้อเสนอที่ดีที่สุด
        </p>
      </div>
    </div>
  );
}
