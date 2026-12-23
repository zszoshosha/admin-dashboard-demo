import type { Customer, MonthPoint, Order } from "./types";

/**
 * ⚠️ بيانات تجريبية — Demo data only.
 *
 * «متجر نور» (Noor Store) is a fictional business invented for this
 * portfolio demo. Every name, order, customer and figure below is made
 * up; nothing here describes a real store or real people.
 */

export const STORE_NAME_AR = "متجر نور";
export const STORE_NAME_EN = "Noor Store (fictional)";

/** Monthly revenue / orders for the overview chart (fictional). */
export const MONTHLY_SERIES: MonthPoint[] = [
  { label: "يناير", revenue: 18400, orders: 142 },
  { label: "فبراير", revenue: 21300, orders: 168 },
  { label: "مارس", revenue: 19800, orders: 155 },
  { label: "أبريل", revenue: 25600, orders: 201 },
  { label: "مايو", revenue: 28900, orders: 224 },
  { label: "يونيو", revenue: 26400, orders: 209 },
  { label: "يوليو", revenue: 31200, orders: 246 },
  { label: "أغسطس", revenue: 34800, orders: 271 },
  { label: "سبتمبر", revenue: 32600, orders: 258 },
  { label: "أكتوبر", revenue: 38900, orders: 305 },
  { label: "نوفمبر", revenue: 44100, orders: 347 },
  { label: "ديسمبر", revenue: 41700, orders: 329 },
];

/** Orders per weekday for the bar chart (fictional). */
export const WEEKDAY_ORDERS: { label: string; orders: number }[] = [
  { label: "السبت", orders: 48 },
  { label: "الأحد", orders: 62 },
  { label: "الاثنين", orders: 57 },
  { label: "الثلاثاء", orders: 54 },
  { label: "الأربعاء", orders: 66 },
  { label: "الخميس", orders: 79 },
  { label: "الجمعة", orders: 41 },
];

export const ORDERS: Order[] = [
  { id: "ORD-1042", customerName: "سارة العتيبي", city: "الرياض", product: "حقيبة جلد طبيعي", items: 1, total: 549, status: "new", payment: "card", date: "2026-12-22" },
  { id: "ORD-1041", customerName: "محمد الشهري", city: "جدة", product: "ساعة يد كلاسيكية", items: 1, total: 899, status: "new", payment: "card", date: "2026-12-22" },
  { id: "ORD-1040", customerName: "نورة القحطاني", city: "الدمام", product: "عطر العود الملكي", items: 2, total: 638, status: "processing", payment: "transfer", date: "2026-12-21" },
  { id: "ORD-1039", customerName: "خالد المطيري", city: "الرياض", product: "حذاء رياضي", items: 1, total: 429, status: "shipped", payment: "cod", date: "2026-12-21" },
  { id: "ORD-1038", customerName: "ريم الدوسري", city: "مكة المكرمة", product: "عباية مطرزة", items: 1, total: 720, status: "processing", payment: "card", date: "2026-12-20" },
  { id: "ORD-1037", customerName: "عبدالله الحربي", city: "المدينة المنورة", product: "سماعات لاسلكية", items: 1, total: 349, status: "delivered", payment: "card", date: "2026-12-20" },
  { id: "ORD-1036", customerName: "هند الزهراني", city: "جدة", product: "طقم عناية بالبشرة", items: 3, total: 465, status: "delivered", payment: "cod", date: "2026-12-19" },
  { id: "ORD-1035", customerName: "فيصل الغامدي", city: "الخبر", product: "نظارة شمسية", items: 1, total: 515, status: "shipped", payment: "card", date: "2026-12-19" },
  { id: "ORD-1034", customerName: "لمى السبيعي", city: "الرياض", product: "حقيبة جلد طبيعي", items: 2, total: 1098, status: "delivered", payment: "transfer", date: "2026-12-18" },
  { id: "ORD-1033", customerName: "يوسف العنزي", city: "تبوك", product: "ساعة يد كلاسيكية", items: 1, total: 899, status: "cancelled", payment: "card", date: "2026-12-18" },
  { id: "ORD-1032", customerName: "دانة الشمري", city: "حائل", product: "عطر العود الملكي", items: 1, total: 319, status: "delivered", payment: "cod", date: "2026-12-17" },
  { id: "ORD-1031", customerName: "سلطان الرشيدي", city: "الرياض", product: "حذاء رياضي", items: 2, total: 858, status: "delivered", payment: "card", date: "2026-12-17" },
  { id: "ORD-1030", customerName: "جود الحازمي", city: "جدة", product: "عباية مطرزة", items: 1, total: 720, status: "shipped", payment: "card", date: "2026-12-16" },
  { id: "ORD-1029", customerName: "راكان السالم", city: "القصيم", product: "سماعات لاسلكية", items: 2, total: 698, status: "processing", payment: "transfer", date: "2026-12-16" },
  { id: "ORD-1028", customerName: "أسماء البقمي", city: "الطائف", product: "طقم عناية بالبشرة", items: 1, total: 155, status: "delivered", payment: "cod", date: "2026-12-15" },
  { id: "ORD-1027", customerName: "ماجد الحمدان", city: "الرياض", product: "نظارة شمسية", items: 1, total: 515, status: "delivered", payment: "card", date: "2026-12-15" },
  { id: "ORD-1026", customerName: "شهد العازمي", city: "الكويت", product: "حقيبة جلد طبيعي", items: 1, total: 549, status: "cancelled", payment: "card", date: "2026-12-14" },
  { id: "ORD-1025", customerName: "طارق النجار", city: "جدة", product: "عطر العود الملكي", items: 3, total: 957, status: "delivered", payment: "transfer", date: "2026-12-14" },
  { id: "ORD-1024", customerName: "منى الخطيب", city: "الدمام", product: "عباية مطرزة", items: 2, total: 1440, status: "delivered", payment: "card", date: "2026-12-13" },
  { id: "ORD-1023", customerName: "عمر فاروق", city: "الرياض", product: "حذاء رياضي", items: 1, total: 429, status: "shipped", payment: "cod", date: "2026-12-13" },
  { id: "ORD-1022", customerName: "هيا المنصور", city: "أبها", product: "طقم عناية بالبشرة", items: 2, total: 310, status: "new", payment: "card", date: "2026-12-12" },
  { id: "ORD-1021", customerName: "بدر الشريف", city: "جدة", product: "ساعة يد كلاسيكية", items: 1, total: 899, status: "delivered", payment: "card", date: "2026-12-12" },
  { id: "ORD-1020", customerName: "رنا حماد", city: "الرياض", product: "سماعات لاسلكية", items: 1, total: 349, status: "processing", payment: "cod", date: "2026-12-11" },
  { id: "ORD-1019", customerName: "زياد أبو عودة", city: "الخبر", product: "نظارة شمسية", items: 2, total: 1030, status: "delivered", payment: "transfer", date: "2026-12-11" },
  { id: "ORD-1018", customerName: "فرح السقاف", city: "مكة المكرمة", product: "حقيبة جلد طبيعي", items: 1, total: 549, status: "delivered", payment: "card", date: "2026-12-10" },
  { id: "ORD-1017", customerName: "حسن الموسى", city: "الأحساء", product: "عطر العود الملكي", items: 1, total: 319, status: "cancelled", payment: "cod", date: "2026-12-10" },
  { id: "ORD-1016", customerName: "ليان عثمان", city: "جدة", product: "عباية مطرزة", items: 1, total: 720, status: "delivered", payment: "card", date: "2026-12-09" },
  { id: "ORD-1015", customerName: "كريم ناصر", city: "الرياض", product: "حذاء رياضي", items: 3, total: 1287, status: "delivered", payment: "card", date: "2026-12-09" },
];

export const CUSTOMERS: Customer[] = [
  { id: "CUS-201", name: "سارة العتيبي", email: "sara.demo@example.com", city: "الرياض", segment: "vip", ordersCount: 14, totalSpent: 8450, joinedAt: "2025-03-14", active: true },
  { id: "CUS-202", name: "محمد الشهري", email: "mohammed.demo@example.com", city: "جدة", segment: "regular", ordersCount: 6, totalSpent: 3120, joinedAt: "2025-06-02", active: true },
  { id: "CUS-203", name: "نورة القحطاني", email: "noura.demo@example.com", city: "الدمام", segment: "vip", ordersCount: 19, totalSpent: 11230, joinedAt: "2025-01-27", active: true },
  { id: "CUS-204", name: "خالد المطيري", email: "khaled.demo@example.com", city: "الرياض", segment: "regular", ordersCount: 4, totalSpent: 1760, joinedAt: "2025-09-18", active: true },
  { id: "CUS-205", name: "ريم الدوسري", email: "reem.demo@example.com", city: "مكة المكرمة", segment: "regular", ordersCount: 8, totalSpent: 4980, joinedAt: "2025-04-09", active: true },
  { id: "CUS-206", name: "عبدالله الحربي", email: "abdullah.demo@example.com", city: "المدينة المنورة", segment: "new", ordersCount: 1, totalSpent: 349, joinedAt: "2026-12-15", active: true },
  { id: "CUS-207", name: "هند الزهراني", email: "hind.demo@example.com", city: "جدة", segment: "regular", ordersCount: 7, totalSpent: 2645, joinedAt: "2025-07-21", active: true },
  { id: "CUS-208", name: "فيصل الغامدي", email: "faisal.demo@example.com", city: "الخبر", segment: "new", ordersCount: 2, totalSpent: 1030, joinedAt: "2026-11-30", active: true },
  { id: "CUS-209", name: "لمى السبيعي", email: "lama.demo@example.com", city: "الرياض", segment: "vip", ordersCount: 22, totalSpent: 15840, joinedAt: "2024-11-05", active: true },
  { id: "CUS-210", name: "يوسف العنزي", email: "yousef.demo@example.com", city: "تبوك", segment: "regular", ordersCount: 3, totalSpent: 1290, joinedAt: "2025-10-12", active: false },
  { id: "CUS-211", name: "دانة الشمري", email: "dana.demo@example.com", city: "حائل", segment: "new", ordersCount: 1, totalSpent: 319, joinedAt: "2026-12-08", active: true },
  { id: "CUS-212", name: "سلطان الرشيدي", email: "sultan.demo@example.com", city: "الرياض", segment: "regular", ordersCount: 9, totalSpent: 5215, joinedAt: "2025-02-16", active: true },
];

/** KPI figures derived from the demo data above (not hard-coded claims). */
export function getKpis() {
  const completed = ORDERS.filter((order) => order.status !== "cancelled");
  const revenue = completed.reduce((sum, order) => sum + order.total, 0);
  const pending = ORDERS.filter(
    (order) => order.status === "new" || order.status === "processing",
  ).length;

  return {
    revenue,
    ordersCount: ORDERS.length,
    customersCount: CUSTOMERS.length,
    pendingOrders: pending,
    averageOrderValue: completed.length ? Math.round(revenue / completed.length) : 0,
  };
}
