"use client";

import { useMemo, useState } from "react";
import { CUSTOMERS } from "@/lib/data";
import { formatDate, formatNumber, formatSAR } from "@/lib/format";
import type { Customer, CustomerSegment } from "@/lib/types";
import { useDashboard } from "./dashboard-context";
import { PermissionNotice } from "./permission-notice";
import { SEGMENT_LABELS, SegmentBadge } from "./status-badge";

type SegmentFilter = CustomerSegment | "all";

/**
 * Customers list with search + segment filter.
 * Adding / toggling customers is gated by the "customers.manage"
 * permission and kept in local state only (demo).
 */
export function CustomersTable() {
  const { can } = useDashboard();
  const [customers, setCustomers] = useState<Customer[]>(CUSTOMERS);
  const [query, setQuery] = useState("");
  const [segment, setSegment] = useState<SegmentFilter>("all");
  const [showForm, setShowForm] = useState(false);
  const [newName, setNewName] = useState("");
  const [newCity, setNewCity] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const trimmed = query.trim();
    return customers.filter((customer) => {
      const matchesQuery =
        !trimmed ||
        customer.name.includes(trimmed) ||
        customer.city.includes(trimmed) ||
        customer.email.toLowerCase().includes(trimmed.toLowerCase());
      const matchesSegment = segment === "all" || customer.segment === segment;
      return matchesQuery && matchesSegment;
    });
  }, [customers, query, segment]);

  function addCustomer(event: React.FormEvent) {
    event.preventDefault();
    if (!newName.trim() || !newCity.trim()) return;
    const customer: Customer = {
      id: `CUS-${213 + customers.length}`,
      name: newName.trim(),
      email: "demo@example.com",
      city: newCity.trim(),
      segment: "new",
      ordersCount: 0,
      totalSpent: 0,
      joinedAt: new Date().toISOString().slice(0, 10),
      active: true,
    };
    setCustomers((current) => [customer, ...current]);
    setNewName("");
    setNewCity("");
    setShowForm(false);
    setMessage(`تمت إضافة «${customer.name}» تجريبيًا — لن تُحفظ بعد تحديث الصفحة.`);
  }

  function toggleActive(customer: Customer) {
    setCustomers((current) =>
      current.map((item) =>
        item.id === customer.id ? { ...item, active: !item.active } : item,
      ),
    );
    setMessage(
      customer.active
        ? `تم تعطيل حساب «${customer.name}» تجريبيًا.`
        : `تم تفعيل حساب «${customer.name}» تجريبيًا.`,
    );
  }

  const inputClass =
    "rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800";

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="ابحث بالاسم أو المدينة أو البريد…"
          aria-label="بحث في العملاء"
          className={`${inputClass} min-w-56 flex-1`}
        />
        <select
          value={segment}
          onChange={(event) => setSegment(event.target.value as SegmentFilter)}
          aria-label="تصفية حسب الشريحة"
          className={inputClass}
        >
          <option value="all">كل الشرائح</option>
          {(Object.keys(SEGMENT_LABELS) as CustomerSegment[]).map((item) => (
            <option key={item} value={item}>
              {SEGMENT_LABELS[item]}
            </option>
          ))}
        </select>
        {can("customers.manage") ? (
          <button
            type="button"
            onClick={() => setShowForm((value) => !value)}
            className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
          >
            + إضافة عميل
          </button>
        ) : null}
      </div>

      {!can("customers.manage") ? <PermissionNotice actionLabel="إدارة العملاء" /> : null}
      {message ? (
        <p
          role="status"
          className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300"
        >
          {message}
        </p>
      ) : null}

      {showForm && can("customers.manage") ? (
        <form
          onSubmit={addCustomer}
          className="flex flex-wrap items-end gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
        >
          <label className="flex flex-col gap-1 text-sm">
            اسم العميل
            <input
              required
              value={newName}
              onChange={(event) => setNewName(event.target.value)}
              className={inputClass}
              placeholder="مثال: أحمد سمير"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            المدينة
            <input
              required
              value={newCity}
              onChange={(event) => setNewCity(event.target.value)}
              className={inputClass}
              placeholder="مثال: جدة"
            />
          </label>
          <button
            type="submit"
            className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            حفظ (تجريبي)
          </button>
        </form>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((customer) => (
          <article
            key={customer.id}
            className={`rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 ${
              customer.active ? "" : "opacity-60"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-bold">{customer.name}</h2>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400" dir="ltr">
                  {customer.email}
                </p>
              </div>
              <SegmentBadge segment={customer.segment} />
            </div>
            <dl className="mt-4 grid grid-cols-3 gap-2 text-center text-sm">
              <div className="rounded-lg bg-slate-50 px-2 py-2 dark:bg-slate-800">
                <dt className="text-[11px] text-slate-500 dark:text-slate-400">المدينة</dt>
                <dd className="mt-0.5 font-semibold">{customer.city}</dd>
              </div>
              <div className="rounded-lg bg-slate-50 px-2 py-2 dark:bg-slate-800">
                <dt className="text-[11px] text-slate-500 dark:text-slate-400">الطلبات</dt>
                <dd className="mt-0.5 font-semibold">{formatNumber(customer.ordersCount)}</dd>
              </div>
              <div className="rounded-lg bg-slate-50 px-2 py-2 dark:bg-slate-800">
                <dt className="text-[11px] text-slate-500 dark:text-slate-400">إجمالي الشراء</dt>
                <dd className="mt-0.5 font-semibold">{formatSAR(customer.totalSpent)}</dd>
              </div>
            </dl>
            <div className="mt-4 flex items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
              <span>انضم {formatDate(customer.joinedAt)}</span>
              <span>{customer.active ? "حساب نشط" : "حساب معطّل"}</span>
            </div>
            {can("customers.manage") ? (
              <button
                type="button"
                onClick={() => toggleActive(customer)}
                className="mt-3 w-full rounded-lg border border-slate-300 py-2 text-sm font-medium transition-colors hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
              >
                {customer.active ? "تعطيل الحساب" : "تفعيل الحساب"}
              </button>
            ) : null}
          </article>
        ))}
        {filtered.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400">
            لا يوجد عملاء مطابقون في البيانات التجريبية.
          </p>
        ) : null}
      </div>
    </div>
  );
}
