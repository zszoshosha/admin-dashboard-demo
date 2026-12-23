"use client";

import { useDashboard } from "./dashboard-context";

/**
 * Small lock notice shown when the current demo role cannot perform an
 * action. Switch the role from the top bar to see actions appear/disappear.
 */
export function PermissionNotice({ actionLabel }: { actionLabel: string }) {
  const { role } = useDashboard();
  return (
    <p className="flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-800 dark:border-amber-900 dark:bg-amber-950/60 dark:text-amber-300">
      <span aria-hidden="true">🔒</span>
      <span>
        دور «{role.nameAr}» لا يملك صلاحية {actionLabel}. جرّب تغيير الدور من الشريط العلوي.
      </span>
    </p>
  );
}
