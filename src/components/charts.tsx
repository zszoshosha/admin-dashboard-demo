import { formatNumber, formatSAR } from "@/lib/format";
import type { MonthPoint, OrderStatus } from "@/lib/types";
import { ORDER_STATUS_LABELS } from "./status-badge";

/**
 * Charts drawn with pure SVG/CSS — no chart library.
 * Each chart also exposes its values as text (title / labels) so the
 * information is not locked inside the drawing.
 */

export function RevenueChart({ data }: { data: MonthPoint[] }) {
  const width = 720;
  const height = 260;
  const padding = { top: 16, right: 16, bottom: 32, left: 16 };
  const max = Math.max(...data.map((point) => point.revenue));
  const innerWidth = width - padding.left - padding.right;
  const innerHeight = height - padding.top - padding.bottom;

  const x = (index: number) => padding.left + (index / (data.length - 1)) * innerWidth;
  const y = (value: number) => padding.top + innerHeight - (value / max) * innerHeight;

  const linePoints = data.map((point, index) => `${x(index)},${y(point.revenue)}`).join(" ");
  const areaPoints = `${padding.left},${padding.top + innerHeight} ${linePoints} ${
    padding.left + innerWidth
  },${padding.top + innerHeight}`;

  return (
    <figure>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full"
        role="img"
        aria-label={`رسم بياني لإيرادات الأشهر، أعلاها ${formatSAR(max)}`}
        style={{ direction: "ltr" }}
      >
        {[0.25, 0.5, 0.75, 1].map((fraction) => (
          <line
            key={fraction}
            x1={padding.left}
            x2={padding.left + innerWidth}
            y1={padding.top + innerHeight * (1 - fraction)}
            y2={padding.top + innerHeight * (1 - fraction)}
            className="stroke-slate-200 dark:stroke-slate-800"
            strokeWidth="1"
          />
        ))}
        <polygon points={areaPoints} className="fill-emerald-500/15" />
        <polyline
          points={linePoints}
          fill="none"
          className="stroke-emerald-600 dark:stroke-emerald-400"
          strokeWidth="2.5"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        {data.map((point, index) => (
          <circle
            key={point.label}
            cx={x(index)}
            cy={y(point.revenue)}
            r="4"
            className="fill-white stroke-emerald-600 dark:fill-slate-900 dark:stroke-emerald-400"
            strokeWidth="2"
          >
            <title>{`${point.label}: ${formatSAR(point.revenue)}`}</title>
          </circle>
        ))}
        {data.map((point, index) => (
          <text
            key={`label-${point.label}`}
            x={x(index)}
            y={height - 8}
            textAnchor="middle"
            className="fill-slate-500 text-[11px] dark:fill-slate-400"
          >
            {point.label}
          </text>
        ))}
      </svg>
      <figcaption className="mt-1 text-xs text-slate-500 dark:text-slate-400">
        إيرادات شهرية (بيانات تجريبية) — مرّر المؤشر فوق النقاط لعرض القيمة.
      </figcaption>
    </figure>
  );
}

export function WeekdayBarChart({ data }: { data: { label: string; orders: number }[] }) {
  const max = Math.max(...data.map((item) => item.orders));
  return (
    <div>
      <div className="flex h-44 items-end gap-2 sm:gap-3" dir="rtl">
        {data.map((item) => (
          <div key={item.label} className="flex flex-1 flex-col items-center gap-2">
            <span className="text-xs font-semibold">{formatNumber(item.orders)}</span>
            <div
              className="w-full rounded-t-md bg-emerald-500/80 transition-all dark:bg-emerald-400/80"
              style={{ height: `${Math.max(8, (item.orders / max) * 120)}px` }}
              title={`${item.label}: ${formatNumber(item.orders)} طلب`}
            />
            <span className="text-[11px] text-slate-500 dark:text-slate-400">{item.label}</span>
          </div>
        ))}
      </div>
      <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
        عدد الطلبات حسب يوم الأسبوع (بيانات تجريبية).
      </p>
    </div>
  );
}

const DONUT_COLORS: Record<OrderStatus, string> = {
  new: "#0284c7",
  processing: "#d97706",
  shipped: "#7c3aed",
  delivered: "#059669",
  cancelled: "#e11d48",
};

export function StatusDonut({ counts }: { counts: Record<OrderStatus, number> }) {
  const entries = (Object.keys(counts) as OrderStatus[]).filter(
    (status) => counts[status] > 0,
  );
  const total = entries.reduce((sum, status) => sum + counts[status], 0);
  const radius = 70;
  const circumference = 2 * Math.PI * radius;

  // Build stroke-dasharray segments around one circle.
  let offset = 0;
  const segments = entries.map((status) => {
    const fraction = total ? counts[status] / total : 0;
    const segment = {
      status,
      dash: `${fraction * circumference} ${circumference}`,
      dashOffset: -offset * circumference,
    };
    offset += fraction;
    return segment;
  });

  return (
    <div className="flex flex-wrap items-center gap-6">
      <svg viewBox="0 0 180 180" className="h-40 w-40 shrink-0" role="img" aria-label="توزيع حالات الطلبات">
        <g transform="rotate(-90 90 90)">
          {segments.map((segment) => (
            <circle
              key={segment.status}
              cx="90"
              cy="90"
              r={radius}
              fill="none"
              stroke={DONUT_COLORS[segment.status]}
              strokeWidth="26"
              strokeDasharray={segment.dash}
              strokeDashoffset={segment.dashOffset}
            >
              <title>{`${ORDER_STATUS_LABELS[segment.status]}: ${counts[segment.status]}`}</title>
            </circle>
          ))}
        </g>
        <text
          x="90"
          y="86"
          textAnchor="middle"
          className="fill-slate-900 text-2xl font-bold dark:fill-slate-100"
        >
          {formatNumber(total)}
        </text>
        <text x="90" y="108" textAnchor="middle" className="fill-slate-500 text-[11px] dark:fill-slate-400">
          طلب تجريبي
        </text>
      </svg>

      <ul className="space-y-2 text-sm">
        {entries.map((status) => (
          <li key={status} className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="h-3 w-3 rounded-sm"
              style={{ backgroundColor: DONUT_COLORS[status] }}
            />
            <span className="text-slate-600 dark:text-slate-300">
              {ORDER_STATUS_LABELS[status]}
            </span>
            <span className="font-semibold">{formatNumber(counts[status])}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
