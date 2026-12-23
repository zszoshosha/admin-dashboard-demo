# لوحة تحكم إدارية — Admin Dashboard Demo

> ⚠️ **بيانات تجريبية بالكامل / Demo data only**
> «متجر نور» متجر خيالي اختُرع لهذا المشروع، وكل الأسماء والطلبات والعملاء
> والأرقام بيانات تجريبية للعرض فقط، ولا تصف أي نشاط تجاري أو أشخاص حقيقيين.
> "Noor Store" is a fictional business invented for this demo. Every name,
> order, customer and figure is made up for demonstration purposes only.

مشروع مستقل لعرض الأعمال (Portfolio Demo) من تطوير
**عبد العزيز مجدي (Abd Elaziz Magdy)** — مطوّر واجهات أمامية (Frontend Developer)
من جدة، السعودية. الهدف منه إظهار مهارات بناء واجهات لوحات التحكم بالعربية
(RTL) باستخدام Next.js وTypeScript وTailwind CSS، بدون أي ادعاءات عن عملاء أو
مشاريع تجارية حقيقية.

An independent portfolio demo by **Abd Elaziz Magdy**, a frontend developer
based in Jeddah, Saudi Arabia. It showcases building an Arabic RTL admin
dashboard with Next.js, TypeScript and Tailwind CSS — with no claims about
real clients or commercial work.

## المميزات / Features

- **نظرة عامة (Overview):** بطاقات مؤشرات KPI محسوبة من البيانات التجريبية،
  ورسوم بيانية مرسومة بـ SVG/CSS خالص بدون أي مكتبة رسوم (إيرادات شهرية،
  طلبات حسب يوم الأسبوع، توزيع حالات الطلبات).
- **الطلبات (Orders):** جدول بيانات مع بحث، وتصفية حسب الحالة، وترتيب
  (التاريخ / الإجمالي / العميل)، وتصفح صفحات (Pagination)، وتصدير CSV فعلي
  للنتائج المصفاة، وتقديم حالة الطلب خطوة بخطوة (محليًا فقط).
- **العملاء (Customers):** بطاقات عملاء مع بحث وتصفية حسب الشريحة
  (VIP / منتظم / جديد)، وإضافة عميل تجريبي، وتفعيل/تعطيل الحساب.
- **الأدوار والصلاحيات (Roles & Permissions):** مبدّل أدوار في الشريط العلوي
  (مدير النظام / مدير المتجر / دعم العملاء / مشاهد فقط) يغيّر فعليًا الأزرار
  والإجراءات الظاهرة في كل الصفحات، إضافة إلى مصفوفة صلاحيات تفاعلية.
  ملحوظة: هذه حماية على مستوى الواجهة للعرض فقط؛ التطبيق الحقيقي يفرض
  الصلاحيات على الخادم أيضًا.
- **الإعدادات (Settings):** نموذج إعدادات متجر، معطّل بالكامل للأدوار بدون
  صلاحية.
- **الوضع الليلي (Dark mode):** زر تبديل يحفظ الاختيار في `localStorage`.
- **عربي RTL بالكامل** مع مصطلحات إنجليزية حيثما هو طبيعي، وتنسيق أرقام
  وعملات وتواريخ بالعربية (ر.س).

## التقنيات / Tech Stack

- [Next.js](https://nextjs.org) (App Router) + React
- TypeScript (وضع `strict`)
- Tailwind CSS v4
- رسوم بيانية SVG/CSS مكتوبة يدويًا — بدون مكتبات رسوم
- بيانات تجريبية مكتوبة بأنواع TypeScript في `src/lib/data.ts`
- ESLint (إعدادات Next.js)

## التشغيل محليًا / Getting Started

المتطلبات: Node.js 18.18 أو أحدث.

```bash
npm install
npm run dev
```

ثم افتح <http://localhost:3000>.

أوامر مفيدة:

```bash
npm run build      # بناء نسخة الإنتاج
npm run start      # تشغيل نسخة الإنتاج بعد البناء
npm run lint       # فحص ESLint
npm run typecheck  # فحص TypeScript
```

لا يحتاج المشروع أي متغيرات بيئة أو مفاتيح API أو قاعدة بيانات؛ كل البيانات
تجريبية ومضمّنة في الكود، وأي تعديل داخل الواجهة لا يُحفظ بعد تحديث الصفحة.

No environment variables, API keys or database are required. All data is
fictional and bundled in the code; any change made in the UI is local-only
and resets on refresh.

## هيكل المشروع / Project Structure

```text
src/
  app/                 # الصفحات (App Router)
    page.tsx           # نظرة عامة
    orders/            # الطلبات
    customers/         # العملاء
    roles/             # الأدوار والصلاحيات
    settings/          # الإعدادات
    layout.tsx         # التخطيط العام (RTL)
    globals.css        # Tailwind + الوضع الليلي
  components/
    app-shell.tsx          # الشريط الجانبي + العلوي + مبدّل الأدوار
    dashboard-context.tsx  # حالة الدور والمظهر
    charts.tsx             # رسوم SVG/CSS
    orders-table.tsx       # جدول الطلبات
    customers-table.tsx    # بطاقات العملاء
    roles-matrix.tsx       # مصفوفة الصلاحيات
    settings-form.tsx      # نموذج الإعدادات
    kpi-card.tsx           # بطاقات المؤشرات والأقسام
    status-badge.tsx       # شارات الحالة والشريحة
    permission-notice.tsx  # تنبيه غياب الصلاحية
  lib/
    data.ts          # البيانات التجريبية (خيالية)
    permissions.ts   # نموذج الأدوار والصلاحيات
    types.ts         # الأنواع المشتركة
    format.ts        # تنسيق الأرقام والعملة والتواريخ
```

## ملحوظات صريحة / Honest Notes

- هذا مشروع تجريبي مستقل لعرض الأعمال، وليس منتجًا تجاريًا ولا عملًا لعميل.
- لا توجد مصادقة حقيقية ولا خادم ولا قاعدة بيانات؛ تبديل الأدوار محاكاة
  لواجهة الصلاحيات فقط.
- النشر (Deployment) خطوة منفصلة يقوم بها صاحب المشروع عند رغبته.

This is an independent portfolio demo, not a commercial product or client
work. There is no real authentication, server or database; the role switcher
only simulates permission-aware UI. Deployment is a separate step for the
project owner.
