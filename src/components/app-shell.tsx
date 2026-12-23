"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { ROLES, type RoleId } from "@/lib/permissions";
import { STORE_NAME_AR } from "@/lib/data";
import { useDashboard } from "./dashboard-context";

const NAV_ITEMS = [
  { href: "/", label: "نظرة عامة", icon: "▦" },
  { href: "/orders", label: "الطلبات", icon: "🛒" },
  { href: "/customers", label: "العملاء", icon: "👥" },
  { href: "/roles", label: "الأدوار والصلاحيات", icon: "🛡️" },
  { href: "/settings", label: "الإعدادات", icon: "⚙️" },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { role, setRoleId, dark, toggleDark } = useDashboard();

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto flex max-w-[1440px]">
        {/* Sidebar — sits on the right in RTL */}
        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-e border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 md:flex">
          <div className="mb-8">
            <p className="text-xl font-bold">{STORE_NAME_AR}</p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              لوحة تحكم إدارية — Admin Dashboard
            </p>
            <span className="mt-3 inline-flex rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800 dark:bg-amber-950 dark:text-amber-300">
              بيانات تجريبية · Demo data
            </span>
          </div>

          <nav aria-label="التنقل الرئيسي" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? "bg-emerald-600 text-white"
                      : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                  }`}
                >
                  <span aria-hidden="true">{item.icon}</span>
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <p className="mt-auto pt-6 text-xs leading-5 text-slate-400 dark:text-slate-500">
            مشروع تجريبي لعرض الأعمال (Portfolio Demo). المتجر وكل الأرقام والأسماء
            خيالية بالكامل.
          </p>
        </aside>

        <div className="min-w-0 flex-1">
          {/* Top bar: role switcher + dark mode toggle */}
          <header className="sticky top-0 z-10 flex flex-wrap items-center gap-3 border-b border-slate-200 bg-white/90 px-4 py-3 backdrop-blur dark:border-slate-800 dark:bg-slate-900/90 sm:px-6">
            <div className="md:hidden">
              <p className="font-bold">{STORE_NAME_AR}</p>
              <p className="text-[11px] text-amber-600 dark:text-amber-400">
                بيانات تجريبية · Demo
              </p>
            </div>

            <div className="ms-auto flex flex-wrap items-center gap-3">
              <label className="flex items-center gap-2 text-sm">
                <span className="text-slate-500 dark:text-slate-400">الدور الحالي:</span>
                <select
                  value={role.id}
                  onChange={(event) => setRoleId(event.target.value as RoleId)}
                  className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm font-medium dark:border-slate-700 dark:bg-slate-800"
                  aria-label="تبديل الدور التجريبي"
                >
                  {ROLES.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.nameAr} ({item.nameEn})
                    </option>
                  ))}
                </select>
              </label>

              <button
                type="button"
                onClick={toggleDark}
                aria-pressed={dark}
                className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium transition-colors hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
              >
                {dark ? "☀️ وضع نهاري" : "🌙 وضع ليلي"}
              </button>
            </div>

            {/* Mobile navigation */}
            <nav
              aria-label="التنقل الرئيسي"
              className="flex w-full gap-1 overflow-x-auto pb-1 md:hidden"
            >
              {NAV_ITEMS.map((item) => {
                const active =
                  item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-medium ${
                      active
                        ? "bg-emerald-600 text-white"
                        : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </header>

          <main className="px-4 py-6 sm:px-6">{children}</main>
        </div>
      </div>
    </div>
  );
}
