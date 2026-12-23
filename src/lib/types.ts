/**
 * Shared types for the dashboard demo.
 * All data in this project is fictional demo data (بيانات تجريبية).
 */

export type OrderStatus =
  | "new" // جديد
  | "processing" // قيد التجهيز
  | "shipped" // تم الشحن
  | "delivered" // تم التوصيل
  | "cancelled"; // ملغي

export type PaymentMethod = "card" | "cod" | "transfer";

export interface Order {
  id: string;
  customerName: string;
  city: string;
  product: string;
  items: number;
  total: number; // in SAR (ر.س)
  status: OrderStatus;
  payment: PaymentMethod;
  date: string; // ISO date, e.g. "2026-12-20"
}

export type CustomerSegment = "vip" | "regular" | "new";

export interface Customer {
  id: string;
  name: string;
  email: string;
  city: string;
  segment: CustomerSegment;
  ordersCount: number;
  totalSpent: number; // in SAR (ر.س)
  joinedAt: string; // ISO date
  active: boolean;
}

export interface MonthPoint {
  label: string; // Arabic month label
  revenue: number; // in SAR (ر.س)
  orders: number;
}
