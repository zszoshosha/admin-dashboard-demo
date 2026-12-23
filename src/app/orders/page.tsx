import { OrdersTable } from "@/components/orders-table";

export default function OrdersPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold">الطلبات</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          بحث وتصفية حسب الحالة وترتيب وتصفح صفحات — كلها على بيانات تجريبية،
          وأي تعديل لا يُحفظ بعد تحديث الصفحة.
        </p>
      </header>
      <OrdersTable />
    </div>
  );
}
