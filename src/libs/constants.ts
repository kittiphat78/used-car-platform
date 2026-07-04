// ============================================================
// Centralized Constants — Single source of truth for dropdowns,
// form options, image categories, and condition fields
// ============================================================

// ---------- Brand Options ----------

export const BRANDS = [
  'Audi', 'BMW', 'BYD', 'Chevrolet', 'Chery', 'Daihatsu',
  'Ford', 'GWM', 'Honda', 'Hyundai', 'Isuzu', 'Jaguar',
  'Kia', 'Lamborghini', 'Land Rover', 'Lexus', 'Mazda',
  'Mercedes-Benz', 'MG', 'Mini', 'Mitsubishi', 'Neta',
  'Nissan', 'ORA', 'Peugeot', 'Porsche', 'Subaru', 'Suzuki',
  'Tesla', 'Toyota', 'Volvo',
] as const;

// ---------- Transmission ----------

export const TRANSMISSIONS = [
  { value: 'Auto', label: 'ออโต้ (Auto)' },
  { value: 'Manual', label: 'ธรรมดา (Manual)' },
  { value: 'CVT', label: 'CVT' },
  { value: 'DCT', label: 'เกียร์ DCT' },
] as const;

// ---------- Fuel Type ----------

export const FUEL_TYPES = [
  { value: 'เบนซิน', label: 'เบนซิน' },
  { value: 'ดีเซล', label: 'ดีเซล' },
  { value: 'ไฮบริด', label: 'ไฮบริด' },
  { value: 'ปลั๊กอินไฮบริด', label: 'ปลั๊กอินไฮบริด' },
  { value: 'ไฟฟ้า', label: 'ไฟฟ้า (EV)' },
  { value: 'LPG', label: 'LPG' },
  { value: 'NGV', label: 'NGV' },
] as const;

// ---------- Drive Type ----------

export const DRIVE_TYPES = [
  { value: '2WD', label: '2WD (ขับ 2 ล้อ)' },
  { value: '4WD', label: '4WD (ขับ 4 ล้อ)' },
  { value: 'AWD', label: 'AWD (ขับเคลื่อนทุกล้อ)' },
] as const;

// ---------- Body Type ----------

export const BODY_TYPES = [
  { value: 'Sedan', label: 'ซีดาน (Sedan)' },
  { value: 'Hatchback', label: 'แฮทช์แบ็ค (Hatchback)' },
  { value: 'SUV', label: 'เอสยูวี (SUV)' },
  { value: 'Crossover', label: 'ครอสโอเวอร์ (Crossover)' },
  { value: 'Pickup', label: 'กระบะ (Pickup)' },
  { value: 'MPV', label: 'เอ็มพีวี (MPV)' },
  { value: 'Van', label: 'แวน (Van)' },
  { value: 'Coupe', label: 'คูเป้ (Coupe)' },
  { value: 'Convertible', label: 'เปิดประทุน (Convertible)' },
  { value: 'Wagon', label: 'แวกอน (Wagon)' },
] as const;

// ---------- Colors ----------

export const COLORS = [
  { value: 'ขาว', label: 'ขาว', hex: '#FFFFFF' },
  { value: 'ดำ', label: 'ดำ', hex: '#1a1a1a' },
  { value: 'เทา', label: 'เทา', hex: '#808080' },
  { value: 'เงิน', label: 'เงิน', hex: '#C0C0C0' },
  { value: 'น้ำเงิน', label: 'น้ำเงิน', hex: '#2563EB' },
  { value: 'แดง', label: 'แดง', hex: '#DC2626' },
  { value: 'น้ำตาล', label: 'น้ำตาล', hex: '#92400E' },
  { value: 'เขียว', label: 'เขียว', hex: '#16A34A' },
  { value: 'ส้ม', label: 'ส้ม', hex: '#EA580C' },
  { value: 'เหลือง', label: 'เหลือง', hex: '#EAB308' },
  { value: 'ชมพู', label: 'ชมพู', hex: '#EC4899' },
  { value: 'ม่วง', label: 'ม่วง', hex: '#9333EA' },
  { value: 'ครีม', label: 'ครีม', hex: '#FFFDD0' },
  { value: 'ทอง', label: 'ทอง', hex: '#D4A84B' },
] as const;

// ---------- Vehicle Condition Fields ----------

export const CONDITION_BOOLEAN_FIELDS = [
  { key: 'one_owner', label: 'เจ้าของเดียว', icon: '👤' },
  { key: 'full_service_history', label: 'ประวัติเซอร์วิสครบ', icon: '📋' },
  { key: 'service_center', label: 'เข้าศูนย์บริการตลอด', icon: '🏢' },
  { key: 'no_flood', label: 'ไม่เคยจมน้ำ', icon: '🌊' },
  { key: 'no_major_accident', label: 'ไม่เคยชนหนัก', icon: '🛡️' },
  { key: 'original_paint', label: 'สีเดิมโรงงาน', icon: '🎨' },
] as const;

export const CONDITION_RATING_FIELDS = [
  { key: 'engine_condition', label: 'สภาพเครื่องยนต์', icon: '⚙️' },
  { key: 'transmission_condition', label: 'สภาพเกียร์', icon: '🔧' },
  { key: 'tire_condition', label: 'สภาพยาง', icon: '🛞' },
  { key: 'battery_condition', label: 'สภาพแบตเตอรี่', icon: '🔋' },
] as const;

export const CONDITION_RATINGS = [
  { value: 'good', label: 'ดี', color: 'green' },
  { value: 'fair', label: 'พอใช้', color: 'amber' },
  { value: 'poor', label: 'ต้องซ่อม', color: 'red' },
] as const;

// ---------- Image Categories ----------

export const IMAGE_CATEGORIES = {
  exterior: {
    label: 'ภายนอก',
    icon: '🚗',
    slots: [
      { key: 'front', label: 'ด้านหน้า' },
      { key: 'rear', label: 'ด้านหลัง' },
      { key: 'left', label: 'ด้านซ้าย' },
      { key: 'right', label: 'ด้านขวา' },
      { key: 'front_angle', label: 'มุมหน้า' },
      { key: 'rear_angle', label: 'มุมหลัง' },
    ],
  },
  interior: {
    label: 'ภายใน',
    icon: '💺',
    slots: [
      { key: 'dashboard', label: 'แผงหน้าปัด' },
      { key: 'steering_wheel', label: 'พวงมาลัย' },
      { key: 'odometer', label: 'เลขไมล์' },
      { key: 'front_seats', label: 'เบาะหน้า' },
      { key: 'rear_seats', label: 'เบาะหลัง' },
    ],
  },
  engine: {
    label: 'เครื่องยนต์',
    icon: '🔧',
    slots: [
      { key: 'engine_bay', label: 'ห้องเครื่อง' },
      { key: 'vin_plate', label: 'แผ่น VIN' },
      { key: 'trunk', label: 'ท้ายรถ / กระโปรง' },
      { key: 'spare_tire', label: 'ยางอะไหล่' },
    ],
  },
  additional: {
    label: 'เพิ่มเติม',
    icon: '📎',
    slots: [
      { key: 'accessories', label: 'อุปกรณ์เสริม', multiple: true },
      { key: 'documents', label: 'เอกสาร', multiple: true },
      { key: 'other', label: 'อื่นๆ', multiple: true },
    ],
  },
} as const;

// ---------- Car Status ----------

export const CAR_STATUSES = [
  { value: 'draft', label: 'ร่าง', color: 'slate', icon: '📝' },
  { value: 'available', label: 'พร้อมขาย', color: 'green', icon: '✅' },
  { value: 'reserved', label: 'จอง', color: 'amber', icon: '🔒' },
  { value: 'sold', label: 'ขายแล้ว', color: 'red', icon: '🏷️' },
] as const;

// ---------- Finance Calculator Defaults ----------

export const LOAN_TERMS = [
  { months: 48, label: '48 งวด', years: '4 ปี' },
  { months: 60, label: '60 งวด', years: '5 ปี' },
  { months: 72, label: '72 งวด', years: '6 ปี' },
  { months: 84, label: '84 งวด', years: '7 ปี' },
] as const;

export const DEFAULT_INTEREST_RATE = 4.5;
export const DEFAULT_LOAN_TERM = 60;

// ---------- Contact Info ----------

export const CONTACT_INFO = {
  phone: '0XX-XXX-XXXX',
  line: '@autohub',
  lineUrl: 'https://line.me/ti/p/@autohub',
  messenger: 'https://m.me/autohub',
  whatsapp: 'https://wa.me/66XXXXXXXXX',
  address: 'กรุงเทพมหานคร, ประเทศไทย',
  businessHours: 'จันทร์ - เสาร์ 09:00 - 18:00',
} as const;
