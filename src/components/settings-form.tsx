"use client";

import { useState } from "react";
import { STORE_NAME_AR } from "@/lib/data";
import { useDashboard } from "./dashboard-context";
import { PermissionNotice } from "./permission-notice";

/**
 * Store settings form (demo). Fields are disabled unless the current
 * role has "settings.manage". Saving only shows a confirmation message —
 * nothing leaves the browser.
 */
export function SettingsForm() {
  const { can, dark, toggleDark } = useDashboard();
  const editable = can("settings.manage");
  const [storeName, setStoreName] = useState(STORE_NAME_AR);
  const [email, setEmail] = useState("hello@noor-store.example.com");
  const [city, setCity] = useState("جدة");
  const [currency, setCurrency] = useState("SAR");
  const [notifications, setNotifications] = useState(true);
  const [saved, setSaved] = useState(false);

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!editable) return;
    setSaved(true);
  }

  const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400 dark:border-slate-700 dark:bg-slate-800 dark:disabled:bg-slate-900";

  return (
    <div className="space-y-4">
      {!editable ? <PermissionNotice actionLabel="تعديل الإعدادات" /> : null}
      {saved && editable ? (
        <p
          role="status"
          className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300"
        >
          تم «حفظ» الإعدادات تجريبيًا — لا تُرسل ولا تُخزّن في أي مكان.
        </p>
      ) : null}

      <form
        onSubmit={handleSubmit}
        className="max-w-2xl space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
      >
        <div>
          <h2 className="font-bold">بيانات المتجر (خيالية)</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Store settings — بيانات تجريبية للعرض فقط.
          </p>
        </div>

        <label className="block text-sm font-medium">
          اسم المتجر
          <input
            value={storeName}
            disabled={!editable}
            onChange={(event) => {
              setStoreName(event.target.value);
              setSaved(false);
            }}
            className={`${inputClass} mt-1.5`}
          />
        </label>

        <label className="block text-sm font-medium">
          البريد الإلكتروني
          <input
            type="email"
            value={email}
            disabled={!editable}
            onChange={(event) => {
              setEmail(event.target.value);
              setSaved(false);
            }}
            className={`${inputClass} mt-1.5`}
            dir="ltr"
          />
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm font-medium">
            المدينة
            <select
              value={city}
              disabled={!editable}
              onChange={(event) => {
                setCity(event.target.value);
                setSaved(false);
              }}
              className={`${inputClass} mt-1.5`}
            >
              {["جدة", "الرياض", "الدمام", "مكة المكرمة", "المدينة المنورة"].map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label className="block text-sm font-medium">
            العملة
            <select
              value={currency}
              disabled={!editable}
              onChange={(event) => {
                setCurrency(event.target.value);
                setSaved(false);
              }}
              className={`${inputClass} mt-1.5`}
            >
              <option value="SAR">ريال سعودي (SAR)</option>
              <option value="AED">درهم إماراتي (AED)</option>
              <option value="KWD">دينار كويتي (KWD)</option>
              <option value="USD">دولار أمريكي (USD)</option>
            </select>
          </label>
        </div>

        <div className="flex items-center justify-between gap-4 rounded-lg bg-slate-50 px-4 py-3 dark:bg-slate-800">
          <div>
            <p className="text-sm font-medium">إشعارات الطلبات الجديدة</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              تنبيه عند وصول طلب جديد (تجريبي)
            </p>
          </div>
          <button
            type="button"
            disabled={!editable}
            onClick={() => {
              setNotifications((value) => !value);
              setSaved(false);
            }}
            aria-pressed={notifications}
            aria-label="إشعارات الطلبات الجديدة"
            className={`inline-flex h-7 w-12 shrink-0 items-center rounded-full px-1 transition-colors ${
              notifications ? "bg-emerald-600" : "bg-slate-300 dark:bg-slate-700"
            } ${editable ? "cursor-pointer" : "cursor-not-allowed opacity-60"}`}
          >
            <span
              className={`h-5 w-5 rounded-full bg-white shadow transition-transform ${
                notifications ? "-translate-x-5" : "translate-x-0"
              }`}
            />
          </button>
        </div>

        <div className="flex items-center justify-between gap-4 rounded-lg bg-slate-50 px-4 py-3 dark:bg-slate-800">
          <div>
            <p className="text-sm font-medium">المظهر</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              الوضع الليلي / النهاري — متاح لكل الأدوار
            </p>
          </div>
          <button
            type="button"
            onClick={toggleDark}
            aria-pressed={dark}
            className="shrink-0 rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
          >
            {dark ? "☀️ نهاري" : "🌙 ليلي"}
          </button>
        </div>

        <button
          type="submit"
          disabled={!editable}
          className="rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          حفظ الإعدادات
        </button>
      </form>
    </div>
  );
}
