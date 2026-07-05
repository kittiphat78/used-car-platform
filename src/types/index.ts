// ============================================================
// Centralized TypeScript Types for the Used Car Platform
// Single source of truth — replaces duplicated Car interfaces
// ============================================================

// ---------- Vehicle Condition ----------

export type ComponentCondition = 'good' | 'fair' | 'poor';

export interface CarCondition {
  one_owner?: boolean;
  full_service_history?: boolean;
  service_center?: boolean;
  no_flood?: boolean;
  no_major_accident?: boolean;
  original_paint?: boolean;
  engine_condition?: ComponentCondition;
  transmission_condition?: ComponentCondition;
  tire_condition?: ComponentCondition;
  battery_condition?: ComponentCondition;
}

// ---------- Categorized Images ----------

export interface ExteriorImages {
  front?: string;
  rear?: string;
  left?: string;
  right?: string;
  front_angle?: string;
  rear_angle?: string;
}

export interface InteriorImages {
  dashboard?: string;
  steering_wheel?: string;
  odometer?: string;
  front_seats?: string;
  rear_seats?: string;
}

export interface EngineImages {
  engine_bay?: string;
  vin_plate?: string;
  trunk?: string;
  spare_tire?: string;
}

export interface AdditionalImages {
  accessories?: string[];
  documents?: string[];
  other?: string[];
}

export interface CategorizedImages {
  exterior?: ExteriorImages;
  interior?: InteriorImages;
  engine?: EngineImages;
  additional?: AdditionalImages;
}

// ---------- Car Status ----------

export type CarStatus = 'draft' | 'available' | 'reserved' | 'sold';

// ---------- Main Car Interface ----------

export interface Car {
  id: number;
  created_at: string;
  updated_at?: string;

  // Basic Information
  brand: string;
  model: string;
  sub_model?: string;
  year: number;
  color: string;

  // Specifications
  mileage: number;
  engine_size?: string;
  transmission: string;
  fuel_type?: string;
  drive_type?: string;
  body_type?: string;

  // Registration & Ownership
  license_plate?: string;
  vin?: string;
  previous_owners?: number;

  // Pricing
  cash_price: number;
  finance_price?: number;
  promotion_price?: number;
  discount?: number;
  monthly_installment?: number;

  // Condition
  condition?: CarCondition;

  // Images
  images: string[];
  categorized_images?: CategorizedImages;

  // Status & URL
  status: CarStatus;
  slug: string;

  // Notes & Tracking
  note?: string;
  tent?: string;
}

// ---------- Helper Types ----------

/** Subset of Car used in card listings */
export type CarCardData = Pick<
  Car,
  | 'id'
  | 'brand'
  | 'model'
  | 'sub_model'
  | 'year'
  | 'mileage'
  | 'transmission'
  | 'fuel_type'
  | 'body_type'
  | 'cash_price'
  | 'finance_price'
  | 'promotion_price'
  | 'monthly_installment'
  | 'slug'
  | 'images'
  | 'status'
  | 'condition'
>;

/** Form data for creating/editing a car */
export interface CarFormData {
  brand: string;
  model: string;
  sub_model: string;
  year: number;
  color: string;
  mileage: number;
  engine_size: string;
  transmission: string;
  fuel_type: string;
  drive_type: string;
  body_type: string;
  license_plate: string;
  vin: string;
  previous_owners: number;
  cash_price: number;
  finance_price: number;
  promotion_price: number;
  discount: number;
  condition: CarCondition;
  note: string;
}

/** Price display data */
export interface PricingInfo {
  cash_price: number;
  finance_price?: number;
  promotion_price?: number;
  discount?: number;
  monthly_installment?: number;
}
