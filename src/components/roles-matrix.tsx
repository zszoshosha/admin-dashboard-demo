"use client";

import { useState } from "react";
import {
  ALL_PERMISSIONS,
  ROLES,
  type Permission,
  type RoleId,
} from "@/lib/permissions";
import { useDashboard } from "./dashboard-context";
import { PermissionNotice } from "./permission-notice";

type Matrix = Record<RoleId, Permission[]>;

const initialMatrix: Matrix = Object.fromEntries(
  ROLES.map((role) => [role.id, [...role.permissions]]),
) as Matrix;

/**
 * Permissions matrix. Only a role with "roles.manage" (Admin in the demo)
 * can toggle cells; everyone else sees a read-only matrix.
 * Note: toggles here are visual demo state — the role switcher gating in
 * the rest of the UI reads the static model in lib/permissions.ts.
 */
export function RolesMatrix() {
  const { role, can } = useDashboard();
  const [matrix, setMatrix] = useState<Matrix>(initialMatrix);
  const editable = can("roles.manage");

  function toggle(roleId: RoleId, permission: Permission) {
    if (!editable) return;
    setMatrix((current) => {
      const permissions = current[roleId];
      const next = permissions.includes(permission)
        ? permissions.filter((item) => item !== permission)
        : [...permissions, permission];
      return { ...current, [roleId]: next };
    });
  }

  return (
    <div className="space-y-4">
      {!editable ? <PermissionNotice actionLabel="تعديل مصفوفة الصلاحيات" /> : null}

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <table className="w-full min-w-[640px] text-sm">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-800">
              <th scope="col" className="px-4 py-3 text-start font-semibold">
                الصلاحية
              </th>
              {ROLES.map((item) => (
                <th key={item.id} scope="col" className="px-4 py-3 text-center font-semibold">
                  {item.nameAr}
                  <span className="block text-[11px] font-normal text-slate-400">
                    {item.nameEn}
                  </span>
                  {item.id === role.id ? (
                    <span className="mt-1 inline-block rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                      دورك الحالي
                    </span>
                  ) : null}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {ALL_PERMISSIONS.map((permission) => (
              <tr key={permission.id}>
                <th scope="row" className="px-4 py-3 text-start font-medium">
                  {permission.labelAr}
                  <span className="block text-[11px] font-normal text-slate-400" dir="ltr">
                    {permission.id}
                  </span>
                </th>
                {ROLES.map((item) => {
                  const granted = matrix[item.id].includes(permission.id);
                  return (
                    <td key={item.id} className="px-4 py-3 text-center">
                      <button
                        type="button"
                        disabled={!editable}
                        onClick={() => toggle(item.id, permission.id)}
                        aria-pressed={granted}
                        aria-label={`${permission.labelAr} — ${item.nameAr}: ${
                          granted ? "ممنوحة" : "غير ممنوحة"
                        }`}
                        className={`inline-flex h-7 w-12 items-center rounded-full px-1 transition-colors ${
                          granted ? "bg-emerald-600" : "bg-slate-300 dark:bg-slate-700"
                        } ${editable ? "cursor-pointer" : "cursor-not-allowed opacity-70"}`}
                      >
                        <span
                          className={`h-5 w-5 rounded-full bg-white shadow transition-transform ${
                            granted ? "-translate-x-5" : "translate-x-0"
                          }`}
                        />
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {ROLES.map((item) => (
          <article
            key={item.id}
            className={`rounded-2xl border bg-white p-5 shadow-sm dark:bg-slate-900 ${
              item.id === role.id
                ? "border-emerald-500"
                : "border-slate-200 dark:border-slate-800"
            }`}
          >
            <h2 className="font-bold">
              {item.nameAr}{" "}
              <span className="text-xs font-normal text-slate-400">({item.nameEn})</span>
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
              {item.description}
            </p>
          </article>
        ))}
      </div>

      <p className="text-xs leading-5 text-slate-500 dark:text-slate-400">
        ملحوظة: تبديل الدور من الشريط العلوي يغيّر فعليًا الأزرار الظاهرة في صفحات
        الطلبات والعملاء والإعدادات. مفاتيح المصفوفة هنا حالة بصرية تجريبية فقط،
        وفي تطبيق حقيقي يجب فرض الصلاحيات على الخادم أيضًا وليس في الواجهة فقط.
      </p>
    </div>
  );
}
