import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AppShell } from "@/components/app-shell";
import { DashboardProvider } from "@/components/dashboard-context";
import "./globals.css";

export const metadata: Metadata = {
  title: "لوحة تحكم إدارية — Admin Dashboard Demo",
  description:
    "مشروع تجريبي لعرض الأعمال: لوحة تحكم إدارية عربية RTL بـ Next.js وTypeScript وTailwind CSS، ببيانات تجريبية خيالية بالكامل.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body>
        <DashboardProvider>
          <AppShell>{children}</AppShell>
        </DashboardProvider>
      </body>
    </html>
  );
}
