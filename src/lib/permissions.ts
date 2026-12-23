/**
 * Roles & permissions model (demo).
 *
 * The role switcher in the top bar changes the "current role" in React
 * state, and the UI hides / disables actions the role cannot perform.
 * This is a front-end demonstration only — a real app must enforce
 * permissions on the server too.
 */

export type RoleId = "admin" | "manager" | "support" | "viewer";

export type Permission =
  | "orders.manage" // edit / cancel orders
  | "orders.export" // export orders data
  | "customers.manage" // add / edit customers
  | "roles.manage" // change the permissions matrix
  | "settings.manage"; // save store settings

export interface Role {
  id: RoleId;
  nameAr: string;
  nameEn: string;
  description: string;
  permissions: Permission[];
}

export const ALL_PERMISSIONS: { id: Permission; labelAr: string; labelEn: string }[] = [
  { id: "orders.manage", labelAr: "إدارة الطلبات", labelEn: "Manage orders" },
  { id: "orders.export", labelAr: "تصدير البيانات", labelEn: "Export data" },
  { id: "customers.manage", labelAr: "إدارة العملاء", labelEn: "Manage customers" },
  { id: "roles.manage", labelAr: "إدارة الأدوار والصلاحيات", labelEn: "Manage roles" },
  { id: "settings.manage", labelAr: "تعديل الإعدادات", labelEn: "Manage settings" },
];

export const ROLES: Role[] = [
  {
    id: "admin",
    nameAr: "مدير النظام",
    nameEn: "Admin",
    description: "صلاحيات كاملة على كل أقسام لوحة التحكم.",
    permissions: [
      "orders.manage",
      "orders.export",
      "customers.manage",
      "roles.manage",
      "settings.manage",
    ],
  },
  {
    id: "manager",
    nameAr: "مدير المتجر",
    nameEn: "Store Manager",
    description: "يدير الطلبات والعملاء والإعدادات، بدون إدارة الأدوار.",
    permissions: ["orders.manage", "orders.export", "customers.manage", "settings.manage"],
  },
  {
    id: "support",
    nameAr: "دعم العملاء",
    nameEn: "Support",
    description: "يتابع الطلبات ويعدّل حالتها، بدون تصدير أو إعدادات.",
    permissions: ["orders.manage"],
  },
  {
    id: "viewer",
    nameAr: "مشاهد فقط",
    nameEn: "Viewer",
    description: "اطّلاع فقط — لا يمكنه تنفيذ أي إجراء.",
    permissions: [],
  },
];

export function getRole(id: RoleId): Role {
  return ROLES.find((role) => role.id === id) ?? ROLES[0];
}

export function roleHasPermission(roleId: RoleId, permission: Permission): boolean {
  return getRole(roleId).permissions.includes(permission);
}
