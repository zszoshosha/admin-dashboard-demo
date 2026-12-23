"use client";

import { useMemo, useState } from "react";
import { ORDERS } from "@/lib/data";
import { formatDate, formatNumber, formatSAR } from "@/lib/format";
import type { Order, OrderStatus } from "@/lib/types";
import { useDashboard } from "./dashboard-context";
import { PermissionNotice } from "./permission-notice";
import { ORDER_STATUS_LABELS, OrderStatusBadge, PAYMENT_LABELS } from "./status-badge";

type SortKey = "date" | "total" | "customerName";
type StatusFilter = OrderStatus | "all";

const PAGE_SIZE = 8;
const STATUS_OPTIONS: StatusFilter[] = [
  "all",
  "new",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
];

/**
 * Orders table with search, status filter, sorting and pagination.
 * Row actions and the export button are gated by the current demo role.
 * Status changes are kept in local state only (nothing is persisted).
 */
export function OrdersTable() {
  const { can } = useDashboard();
  const [orders, setOrders] = useState<Order[]>(ORDERS);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [sortKey, setSortKey] = useState<SortKey>("date");
  const [sortAsc, setSortAsc] = useState(false);
  const [page, setPage] = useState(1);
  const [message, setMessage] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const rows = orders.filter((order) => {
      const matchesQuery =
        !normalized ||
        order.id.toLowerCase().includes(normalized) ||
        order.customerName.includes(query.trim()) ||
        order.product.includes(query.trim()) ||
        order.city.includes(query.trim());
      const matchesStatus = statusFilter === "all" || order.status === statusFilter;
      return matchesQuery && matchesStatus;
    });

    return [...rows].sort((a, b) => {
      const direction = sortAsc ? 1 : -1;
      if (sortKey === "total") return (a.total - b.total) * direction;
      if (sortKey === "customerName")
        return a.customerName.localeCompare(b.customerName, "ar") * direction;
      return a.date.localeCompare(b.date) * direction;
    });
  }, [orders, query, statusFilter, sortKey, sortAsc]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, pageCount);
  const pageRows = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  function toggleSort(key: SortKey) {
    if (key === sortKey) {
      setSortAsc((value) => !value);
    } else {
      setSortKey(key);
      setSortAsc(key === "customerName");
    }
    setPage(1);
  }

  function advanceStatus(order: Order) {
    const next: Partial<Record<OrderStatus, OrderStatus>> = {
      new: "processing",
      processing: "shipped",
      shipped: "delivered",
    };
    const nextStatus = next[order.status];
    if (!nextStatus) return;
    setOrders((current) =>
      current.map((item) => (item.id === order.id ? { ...item, status: nextStatus } : item)),
    );
    setMessage(
      `تم تحديث الطلب ${order.id} إلى «${ORDER_STATUS_LABELS[nextStatus]}» (تجريبي — لا يُحفظ).`,
    );
  }

  function exportCsv() {
    // Real client-side CSV export of the currently filtered demo rows.
    const header = "id,customer,city,product,items,total_sar,status,date";
    const lines = filtered.map((order) =>
      [
        order.id,
        order.customerName,
        order.city,
        order.product,
        order.items,
        order.total,
        order.status,
        order.date,
      ].join(","),
    );
    const blob = new Blob(["\uFEFF" + [header, ...lines].join("\n")], {
      type: "text/csv;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "demo-orders.csv";
    link.click();
    URL.revokeObjectURL(url);
    setMessage(`تم تصدير ${formatNumber(filtered.length)} طلب تجريبي إلى ملف CSV.`);
  }

  const sortIndicator = (key: SortKey) =>
    sortKey === key ? (sortAsc ? " ▲" : " ▼") : "";

  const inputClass =
    "rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800";

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <input
          type="search"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setPage(1);
          }}
          placeholder="ابحث برقم الطلب أو العميل أو المنتج أو المدينة…"
          aria-label="بحث في الطلبات"
          className={`${inputClass} min-w-56 flex-1`}
        />
        <select
          value={statusFilter}
          onChange={(event) => {
            setStatusFilter(event.target.value as StatusFilter);
            setPage(1);
          }}
          aria-label="تصفية حسب الحالة"
          className={inputClass}
        >
          {STATUS_OPTIONS.map((status) => (
            <option key={status} value={status}>
              {status === "all" ? "كل الحالات" : ORDER_STATUS_LABELS[status]}
            </option>
          ))}
        </select>
        {can("orders.export") ? (
          <button
            type="button"
            onClick={exportCsv}
            className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
          >
            تصدير CSV
          </button>
        ) : null}
      </div>

      {!can("orders.manage") ? <PermissionNotice actionLabel="إدارة الطلبات" /> : null}
      {message ? (
        <p
          role="status"
          className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300"
        >
          {message}
        </p>
      ) : null}

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <table className="w-full min-w-[820px] text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-start text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
              <th scope="col" className="px-4 py-3 text-start font-semibold">رقم الطلب</th>
              <th scope="col" className="px-4 py-3 text-start font-semibold">
                <button type="button" onClick={() => toggleSort("customerName")} className="hover:text-slate-900 dark:hover:text-white">
                  العميل{sortIndicator("customerName")}
                </button>
              </th>
              <th scope="col" className="px-4 py-3 text-start font-semibold">المنتج</th>
              <th scope="col" className="px-4 py-3 text-start font-semibold">الدفع</th>
              <th scope="col" className="px-4 py-3 text-start font-semibold">
                <button type="button" onClick={() => toggleSort("total")} className="hover:text-slate-900 dark:hover:text-white">
                  الإجمالي{sortIndicator("total")}
                </button>
              </th>
              <th scope="col" className="px-4 py-3 text-start font-semibold">الحالة</th>
              <th scope="col" className="px-4 py-3 text-start font-semibold">
                <button type="button" onClick={() => toggleSort("date")} className="hover:text-slate-900 dark:hover:text-white">
                  التاريخ{sortIndicator("date")}
                </button>
              </th>
              <th scope="col" className="px-4 py-3 text-start font-semibold">إجراء</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {pageRows.map((order) => (
              <tr key={order.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                <td className="px-4 py-3 font-medium" dir="ltr">
                  {order.id}
                </td>
                <td className="px-4 py-3">
                  <span className="font-medium">{order.customerName}</span>
                  <span className="block text-xs text-slate-500 dark:text-slate-400">
                    {order.city}
                  </span>
                </td>
                <td className="px-4 py-3">
                  {order.product}
                  <span className="block text-xs text-slate-500 dark:text-slate-400">
                    {formatNumber(order.items)} قطعة
                  </span>
                </td>
                <td className="px-4 py-3">{PAYMENT_LABELS[order.payment]}</td>
                <td className="px-4 py-3 font-semibold">{formatSAR(order.total)}</td>
                <td className="px-4 py-3">
                  <OrderStatusBadge status={order.status} />
                </td>
                <td className="px-4 py-3 whitespace-nowrap">{formatDate(order.date)}</td>
                <td className="px-4 py-3">
                  {can("orders.manage") &&
                  ["new", "processing", "shipped"].includes(order.status) ? (
                    <button
                      type="button"
                      onClick={() => advanceStatus(order)}
                      className="rounded-lg border border-emerald-600 px-3 py-1.5 text-xs font-semibold text-emerald-700 transition-colors hover:bg-emerald-600 hover:text-white dark:border-emerald-500 dark:text-emerald-400 dark:hover:bg-emerald-500 dark:hover:text-white"
                    >
                      الخطوة التالية
                    </button>
                  ) : (
                    <span className="text-xs text-slate-400">—</span>
                  )}
                </td>
              </tr>
            ))}
            {pageRows.length === 0 ? (
              <tr>
                <td colSpan={8} className="px-4 py-10 text-center text-slate-500 dark:text-slate-400">
                  لا توجد طلبات مطابقة لبحثك في البيانات التجريبية.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
        <p className="text-slate-500 dark:text-slate-400">
          عرض {formatNumber(pageRows.length)} من {formatNumber(filtered.length)} طلب تجريبي —
          صفحة {formatNumber(safePage)} من {formatNumber(pageCount)}
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => setPage((value) => Math.max(1, value - 1))}
            className="rounded-lg border border-slate-300 px-3 py-1.5 font-medium disabled:opacity-40 dark:border-slate-700"
          >
            السابق
          </button>
          <button
            type="button"
            disabled={safePage >= pageCount}
            onClick={() => setPage((value) => Math.min(pageCount, value + 1))}
            className="rounded-lg border border-slate-300 px-3 py-1.5 font-medium disabled:opacity-40 dark:border-slate-700"
          >
            التالي
          </button>
        </div>
      </div>
    </div>
  );
}
