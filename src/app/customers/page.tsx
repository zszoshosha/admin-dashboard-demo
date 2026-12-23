import { CustomersTable } from "@/components/customers-table";

export default function CustomersPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold">العملاء</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          بطاقات عملاء خياليين ببيانات تجريبية — البحث والتصفية والإضافة
          التجريبية تعمل محليًا فقط.
        </p>
      </header>
      <CustomersTable />
    </div>
  );
}
