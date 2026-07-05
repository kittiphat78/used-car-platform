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
  const [downInputType, setDownInputType] = useState<'amount' | 'percent'>('percent');
  const [principal, setPrincipal] = useState(Math.max(0, cashPrice - minDown));
  
  const [interestRate, setInterestRate] = useState(DEFAULT_INTEREST_RATE);
  const [months, setMonths] = useState(DEFAULT_LOAN_TERM);
  const [balloonPayment, setBalloonPayment] = useState(0);

  const handlePriceChange = (val: number) => {
    const newVal = Math.max(0, val);
    setLocalCashPrice(newVal);
    setPrincipal(Math.max(0, newVal - downPayment));
  };

  const handleDownChange = (val: number) => {
    const newVal = Math.max(0, val);
    let newDown = newVal;
    
    if (downInputType === 'percent') {
      newDown = Math.round((newVal / 100) * localCashPrice);
    }
    
    setDownPayment(newDown);
    setPrincipal(Math.max(0, localCashPrice - newDown));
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

  const downPercentStr = localCashPrice > 0 ? ((downPayment / localCashPrice) * 100).toFixed(1).replace(/\.0$/, '') : '0';
  const displayDownValue = downInputType === 'percent' 
    ? (localCashPrice > 0 ? Number(((downPayment / localCashPrice) * 100).toFixed(2)) : 0)
    : downPayment;

  return (
    <div id="finance-calculator">
      {/* Subtitle */}
      <p className="text-xs text-slate-400 mb-6">
        คำนวณแบบ Flat Rate (รวม VAT 7%) — ลิงก์ทุกค่าอัตโนมัติ
      </p>

      <div className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Cash Price */}
          <div>
            <label className="input-label" htmlFor="cash-price">ราคารถ</label>
            <div className="relative">
              <input
                id="cash-price"
                type="number"
                value={localCashPrice || ''}
                onChange={(e) => handlePriceChange(Number(e.target.value))}
                className="input-field pr-12"
                min={0}
                placeholder="ระบุราคารถ..."
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400">บาท</span>
            </div>
          </div>

          {/* Down Payment */}
          <div>
            <div className="flex items-center justify-between mb-1.5 gap-2">
              <label className="input-label !mb-0 truncate" htmlFor="down-payment">
                เงินดาวน์ 
                {downInputType === 'amount' && (
                   <span className="text-slate-400 font-normal ml-1">({downPercentStr}%)</span>
                )}
                {downInputType === 'percent' && (
                   <span className="text-slate-400 font-normal ml-1">({formatPrice(downPayment)})</span>
                )}
              </label>
              <div className="flex bg-slate-100 rounded-lg p-0.5 flex-shrink-0">
                <button
                  type="button"
                  onClick={() => setDownInputType('percent')}
                  className={`px-2 py-0.5 text-[10px] font-medium rounded-md transition-colors ${downInputType === 'percent' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  %
                </button>
                <button
                  type="button"
                  onClick={() => setDownInputType('amount')}
                  className={`px-2 py-0.5 text-[10px] font-medium rounded-md transition-colors ${downInputType === 'amount' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  บาท
                </button>
              </div>
            </div>
            <div className="relative">
              <input
                id="down-payment"
                type="number"
                value={displayDownValue || ''}
                onChange={(e) => handleDownChange(Number(e.target.value))}
                className="input-field pr-12"
                min={0}
                max={downInputType === 'percent' ? 100 : localCashPrice}
                placeholder={downInputType === 'percent' ? "ระบุ %..." : "ระบุเงินดาวน์..."}
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400">
                {downInputType === 'percent' ? '%' : 'บาท'}
              </span>
            </div>
          </div>

          {/* Principal */}
          <div>
            <label className="input-label" htmlFor="principal">ยอดจัดไฟแนนซ์ (เงินต้น)</label>
            <div className="relative">
              <input
                id="principal"
                type="number"
                value={principal || ''}
                onChange={(e) => handlePrincipalChange(Number(e.target.value))}
                className="input-field pr-12 font-semibold text-[#1e3a5f] bg-blue-50/40 border-blue-200 focus:border-blue-400"
                min={0}
                placeholder="ระบุยอดจัดไฟแนนซ์..."
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400">บาท</span>
            </div>
          </div>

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
              บอลลูน <span className="text-slate-400 font-normal text-[11px]">ไม่บังคับ</span>
            </label>
            <div className="relative">
              <input
                id="balloon-payment"
                type="number"
                value={balloonPayment || ''}
                onChange={(e) => setBalloonPayment(Math.max(0, Number(e.target.value)))}
                className="input-field pr-12"
                min={0}
                placeholder="0"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400">บาท</span>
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
                <div className="text-[11px] opacity-70 mt-0.5">{term.years}</div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ─── Results ─── */}
      <div className="mt-8 grid grid-cols-2 gap-3">
        {/* Primary: Monthly Installment */}
        <div className="metric-card metric-card-primary col-span-2">
          <p className="text-[11px] font-medium text-blue-300 mb-1 uppercase tracking-wide">ค่างวด/เดือน</p>
          <p className="text-3xl font-extrabold">
            {formatPrice(calculations.monthlyInstallment)}
          </p>
        </div>
        <div className="metric-card metric-card-secondary">
          <p className="text-[11px] font-medium text-slate-500 mb-1">ยอดจัดไฟแนนซ์</p>
          <p className="text-lg font-bold text-slate-700">
            {formatPrice(calculations.financeAmount)}
          </p>
        </div>
        <div className="metric-card metric-card-secondary">
          <p className="text-[11px] font-medium text-slate-500 mb-1">ดอกเบี้ยรวม</p>
          <p className="text-lg font-bold text-slate-700">
            {formatPrice(calculations.totalInterest)}
          </p>
        </div>
        <div className="metric-card metric-card-secondary col-span-2">
          <p className="text-[11px] font-medium text-slate-500 mb-1">ยอดชำระทั้งหมด</p>
          <p className="text-lg font-bold text-slate-700">
            {formatPrice(calculations.totalPayment)}
          </p>
        </div>
      </div>

      {/* Disclaimer */}
      <p className="mt-4 text-[11px] text-slate-400 text-center leading-relaxed">
        ⚠️ ผลลัพธ์เป็นการประมาณการเบื้องต้นเท่านั้น อัตราดอกเบี้ยและเงื่อนไขจริง
        อาจแตกต่างตามนโยบายของสถาบันการเงินแต่ละแห่ง
      </p>
    </div>
  );
}
