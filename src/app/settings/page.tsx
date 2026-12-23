import { SettingsForm } from "@/components/settings-form";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold">الإعدادات</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          إعدادات متجر خيالي — التعديل والحفظ متاحان فقط للأدوار صاحبة
          الصلاحية، ولا يُخزّن أي شيء فعليًا.
        </p>
      </header>
      <SettingsForm />
    </div>
  );
}
