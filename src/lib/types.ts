// Domain types mirroring the Supabase schema (supabase/migrations).

export type VehicleTier = "sedan" | "mid_suv" | "large_suv" | "xl";
export type ServiceCategory = "exterior" | "interior" | "full";
export type BookingStatus =
  | "requested"
  | "confirmed"
  | "in_progress"
  | "completed"
  | "cancelled"
  | "no_show";
export type BookingSource = "web" | "instagram" | "phone" | "manual" | "referral";

export interface ServicePricing {
  tier: VehicleTier;
  price: number;
  duration_min: number;
}

export interface Service {
  id: string;
  name: string;
  description: string | null;
  category: ServiceCategory;
  base_duration_min: number;
  sort_order: number;
  pricing: ServicePricing[];
}

export interface Addon {
  id: string;
  name: string;
  description: string | null;
  price: number;
  duration_min: number;
  sort_order: number;
}

export interface BusinessSettings {
  /** [open, close, latestStart?] — slots must end by close; latestStart caps the last start time. */
  working_hours: Record<string, [string, string, string?][]>;
  daily_job_cap: number;
  job_buffer_min: number;
  service_radius_mi: number;
  travel_fee_rules: { up_to_mi: number; fee: number }[];
  booking_lead_time_hr: number;
  booking_horizon_days: number;
  reschedule_cutoff_hr: number;
  timezone: string;
}

/** Vehicle sizes as the operators see them (customer wording is in booking-translations). */
export const VEHICLE_TIERS: { id: VehicleTier; label: string }[] = [
  { id: "sedan", label: "Coupe / Sedan / 2-door truck" },
  { id: "mid_suv", label: "Mid-size SUV / 4-door truck" },
  { id: "large_suv", label: "Full-size SUV" },
  { id: "xl", label: "XL / Lifted" },
];

export const TIER_LABEL = Object.fromEntries(
  VEHICLE_TIERS.map((t) => [t.id, t.label]),
) as Record<VehicleTier, string>;
