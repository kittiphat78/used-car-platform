import type { CarCondition, ComponentCondition } from '@/types';
import { CONDITION_BOOLEAN_FIELDS, CONDITION_RATING_FIELDS } from '@/libs/constants';

interface ConditionBadgesProps {
  condition: CarCondition;
  compact?: boolean;
}

function getRatingClass(rating: ComponentCondition): string {
  switch (rating) {
    case 'good': return 'condition-badge-verified';
    case 'fair': return 'condition-badge-warning';
    case 'poor': return 'condition-badge-danger';
    default: return 'condition-badge-neutral';
  }
}

function getRatingLabel(rating: ComponentCondition): string {
  switch (rating) {
    case 'good': return 'ดี';
    case 'fair': return 'พอใช้';
    case 'poor': return 'ต้องซ่อม';
    default: return '-';
  }
}

function getRatingIcon(rating: ComponentCondition): string {
  switch (rating) {
    case 'good': return '✓';
    case 'fair': return '⚠';
    case 'poor': return '✗';
    default: return '–';
  }
}

export default function ConditionBadges({ condition, compact = false }: ConditionBadgesProps) {
  if (!condition || Object.keys(condition).length === 0) {
    return (
      <p className="text-sm text-slate-400 italic">ยังไม่มีข้อมูลสภาพรถ</p>
    );
  }

  const booleanItems = CONDITION_BOOLEAN_FIELDS.filter(
    (field) => condition[field.key as keyof CarCondition] !== undefined
  );

  const ratingItems = CONDITION_RATING_FIELDS.filter(
    (field) => condition[field.key as keyof CarCondition] !== undefined
  );

  if (compact) {
    // Compact mode: show only verified boolean badges in a single row
    const verifiedItems = booleanItems.filter(
      (field) => condition[field.key as keyof CarCondition] === true
    );
    if (verifiedItems.length === 0) return null;

    return (
      <div className="flex flex-wrap gap-2" role="list" aria-label="จุดเด่นสภาพรถ">
        {verifiedItems.map((field) => (
          <span
            key={field.key}
            className="condition-badge condition-badge-verified"
            role="listitem"
          >
            <span aria-hidden="true">{field.icon}</span>
            {field.label}
          </span>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Boolean Condition Indicators */}
      {booleanItems.length > 0 && (
        <div>
          <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
            การรับรองสภาพ
          </h4>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2" role="list" aria-label="การรับรองสภาพรถ">
            {booleanItems.map((field) => {
              const value = condition[field.key as keyof CarCondition] as boolean;
              return (
                <div
                  key={field.key}
                  className={`condition-badge ${value ? 'condition-badge-verified' : 'condition-badge-neutral'}`}
                  role="listitem"
                >
                  <span aria-hidden="true">{field.icon}</span>
                  <span className="flex-1 text-left">{field.label}</span>
                  <span aria-hidden="true" className="font-bold">
                    {value ? '✓' : '–'}
                  </span>
                  <span className="sr-only">{value ? 'ยืนยันแล้ว' : 'ไม่ระบุ'}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Component Condition Ratings */}
      {ratingItems.length > 0 && (
        <div>
          <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
            สภาพชิ้นส่วน
          </h4>
          <div className="grid grid-cols-2 sm:grid-cols-2 gap-2" role="list" aria-label="สภาพชิ้นส่วนรถ">
            {ratingItems.map((field) => {
              const rating = condition[field.key as keyof CarCondition] as ComponentCondition;
              return (
                <div
                  key={field.key}
                  className={`condition-badge ${getRatingClass(rating)}`}
                  role="listitem"
                >
                  <span aria-hidden="true">{field.icon}</span>
                  <span className="flex-1 text-left">{field.label}</span>
                  <span className="font-bold text-xs">
                    <span aria-hidden="true">{getRatingIcon(rating)} </span>
                    {getRatingLabel(rating)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
