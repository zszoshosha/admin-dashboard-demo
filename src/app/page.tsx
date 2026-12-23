import Link from "next/link";
import { RevenueChart, StatusDonut, WeekdayBarChart } from "@/components/charts";
import { KpiCard, SectionCard } from "@/components/kpi-card";
import { OrderStatusBadge } from "@/components/status-badge";
import { MONTHLY_SERIES, ORDERS, WEEKDAY_ORDERS, getKpis } from "@/lib/data";
import { formatDate, formatNumber, formatSAR } from "@/lib/format";
import type { OrderStatus } from "@/lib/types";

export default function OverviewPage() {
  const kpis = getKpis();
  const recentOrders = ORDERS.slice(0, 5);

  const statusCounts = ORDERS.reduce<Record<OrderStatus, number>>(
    (counts, order) => ({ ...counts, [order.status]: counts[order.status] + 1 }),
    { new: 0, processing: 0, shipped: 0, delivered: 0, cancelled: 0 },
  );

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold">نظرة عامة</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          ملخص أداء «متجر نور» الخيالي — كل الأرقام بيانات تجريبية للعرض فقط.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          label="إجمالي الإيرادات (تجريبي)"
          value={formatSAR(kpis.revenue)}
          hint="من الطلبات غير الملغية في البيانات التجريبية"
          icon="💰"
        />
        <KpiCard
          label="عدد الطلبات"
          value={formatNumber(kpis.ordersCount)}
          hint={`${formatNumber(kpis.pendingOrders)} طلب بانتظار التجهيز أو الشحن`}
          icon="🛒"
        />
        <KpiCard
          label="عدد العملاء"
          value={formatNumber(kpis.customersCount)}
          hint="عملاء مسجلون في البيانات التجريبية"
          icon="👥"
        />
        <KpiCard
          label="متوسط قيمة الطلب"
          value={formatSAR(kpis.averageOrderValue)}
          hint="Average order value — بيانات تجريبية"
          icon="🧾"
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <SectionCard title="الإيرادات الشهرية" description="Revenue trend — رسم SVG بدون مكتبات">
            <RevenueChart data={MONTHLY_SERIES} />
          </SectionCard>
        </div>
        <SectionCard title="حالات الطلبات" description="توزيع الطلبات التجريبية حسب الحالة">
          <StatusDonut counts={statusCounts} />
        </SectionCard>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <SectionCard title="الطلبات حسب يوم الأسبوع" description="Orders by weekday">
          <WeekdayBarChart data={WEEKDAY_ORDERS} />
        </SectionCard>

        <SectionCard title="أحدث الطلبات" description="آخر 5 طلبات في البيانات التجريبية">
          <ul className="divide-y divide-slate-100 dark:divide-slate-800">
            {recentOrders.map((order) => (
              <li key={order.id} className="flex items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">
                    {order.customerName}
                    <span className="ms-2 text-xs font-normal text-slate-400" dir="ltr">
                      {order.id}
                    </span>
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {order.product} · {formatDate(order.date)}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <span className="text-sm font-bold">{formatSAR(order.total)}</span>
                  <OrderStatusBadge status={order.status} />
                </div>
              </li>
            ))}
          </ul>
          <Link
            href="/orders"
            className="mt-3 inline-block text-sm font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
          >
            عرض كل الطلبات ←
          </Link>
        </SectionCard>
      </div>
    </div>
  );
}
