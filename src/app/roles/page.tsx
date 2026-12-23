import { RolesMatrix } from "@/components/roles-matrix";

export default function RolesPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold">الأدوار والصلاحيات</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          جرّب تبديل الدور من الشريط العلوي، ثم تنقّل بين الصفحات ولاحظ
          اختفاء أزرار الإجراءات غير المسموحة. بيانات تجريبية بالكامل.
        </p>
      </header>
      <RolesMatrix />
    </div>
  );
}
