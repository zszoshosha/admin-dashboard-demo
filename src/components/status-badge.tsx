import type { CustomerSegment, OrderStatus, PaymentMethod } from "@/lib/types";

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  new: "جديد",
  processing: "قيد التجهيز",
  shipped: "تم الشحن",
  delivered: "تم التوصيل",
  cancelled: "ملغي",
};

const STATUS_STYLES: Record<OrderStatus, string> = {
  new: "bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300",
  processing: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300",
  shipped: "bg-violet-100 text-violet-800 dark:bg-violet-950 dark:text-violet-300",
  delivered: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300",
  cancelled: "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300",
};

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${STATUS_STYLES[status]}`}
    >
      {ORDER_STATUS_LABELS[status]}
    </span>
  );
}

export const PAYMENT_LABELS: Record<PaymentMethod, string> = {
  card: "بطاقة",
  cod: "عند الاستلام",
  transfer: "تحويل بنكي",
};

export const SEGMENT_LABELS: Record<CustomerSegment, string> = {
  vip: "VIP",
  regular: "منتظم",
  new: "جديد",
};

const SEGMENT_STYLES: Record<CustomerSegment, string> = {
  vip: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300",
  regular: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
  new: "bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300",
};

export function SegmentBadge({ segment }: { segment: CustomerSegment }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${SEGMENT_STYLES[segment]}`}
    >
      {SEGMENT_LABELS[segment]}
    </span>
  );
}
