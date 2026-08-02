## 🛍️ SouqiExpress - سوقي إكسبريس

<p align="center">
  <strong>منصة التجارة الإلكترونية المتكاملة في الجزائر</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-black" alt="Next.js" />
  <img src="https://img.shields.io/badge/TypeScript-5.9-blue" alt="TypeScript" />
  <img src="https://img.shields.io/badge/PostgreSQL-16-336791" alt="PostgreSQL" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-38bdf8" alt="Tailwind" />
  <img src="https://img.shields.io/badge/Drizzle_ORM-latest-green" alt="Drizzle" />
  <img src="https://img.shields.io/badge/RTL-Arabic-0284c7" alt="RTL" />
</p>

## 📖 نبذة عن المشروع

**SouqiExpress** هو موقع تسوق إلكتروني جزائري متكامل، تم تحويله من HTML/Firebase إلى تطبيق Next.js حديث مع قاعدة بيانات PostgreSQL حقيقية. يدعم المنصة ثلاثة أنواع من المستخدمين: **العملاء**، **التجار**، و**المديرين**، مع واجهة مستخدم عربية (RTL) بالكامل.

---

##  التقنيات المستخدمة

### Frontend
- **Next.js 16** مع App Router و Server Components
- **TypeScript 5.9** للكتابة الآمنة
- **Tailwind CSS 4** للتصميم العصري
- **Cairo Font** للخطوط العربية
- **FontAwesome** للأيقونات

### Backend & Database
- **PostgreSQL** قاعدة بيانات علائقية
- **Drizzle ORM** للتعامل مع قاعدة البيانات
- **JWT (jose)** لإدارة الجلسات
- **bcryptjs** لتشفير كلمات المرور

---

##  المميزات

### 👤 للعملاء
- ✅ تسجيل حساب جديد (عميل/تاجر)
- ✅ تصفح المنتجات حسب التصنيفات
- ✅ البحث والفلترة والترتيب
- ✅ سلة تسوق ديناميكية
- ✅ إتمام الطلب مع عدة خيارات
- ✅ الدفع عند الاستلام (COD)
- ✅ تتبع الطلبات
- ✅ الشحن إلى 58 ولاية

### 🏪 للتجار
- ✅ لوحة تحكم خاصة
- ✅ إضافة وإدارة المنتجات
- ✅ متابعة المبيعات والإيرادات
- ✅ تنبيهات المخزون المنخفض

### 🔒 للمديرين
- ✅ إحصائيات شاملة
- ✅ إدارة المستخدمين
- ✅ إدارة الطلبات
- ✅ الموافقة على الموردين
- ✅ إعدادات الموقع

### 🌐 عام
- ✅ تصميم RTL عربي بالكامل
- ✅ متجاوب على جميع الأجهزة
- ✅ SEO محسّن
- ✅ أداء عالي (Server Components)
- ✅ أمان عالي (JWT HttpOnly Cookies)

---

## 🔑 حسابات تجريبية

| الدور | البريد الإلكتروني | كلمة المرور |
|-------|-------------------|------------|
| 👨💼 **مدير** | `admin@souqiexpress.com` | `admin123` |
| 🏪 **تاجر** | `merchant@souqiexpress.com` | `merchant123` |
| 🛒 **عميل** | `customer@souqiexpress.com` | `customer123` |

---

## 📱 الصفحات

### الصفحات العامة
| المسار | الوصف |
|--------|------|
| `/` | الصفحة الرئيسية مع Hero Slider والمنتجات المميزة |
| `/products` | قائمة المنتجات مع الفلاتر |
| `/product/[id]` | تفاصيل المنتج |
| `/cart` | سلة التسوق |
| `/checkout` | إتمام الطلب |
| `/orders` | طلبات العميل |
| `/store` | المتجر الرسمي |
| `/about` | من نحن |
| `/shipping` | معلومات الشحن والتوصيل |
| `/resellers` | شبكة الموزعين |
| `/login` | تسجيل الدخول/التسجيل |

### لوحات التحكم
| المسار | الوصف |
|--------|------|
| `/admin` | لوحة تحكم المدير |
| `/admin/vendors` | إدارة الموردين |
| `/merchant` | لوحة تحكم التاجر |
| `/settings` | إعدادات الموقع |

---

## 🔌 API Endpoints

### المصادقة
- `POST /api/auth/login` - تسجيل الدخول
- `POST /api/auth/register` - إنشاء حساب جديد
- `GET /api/auth/logout` - تسجيل الخروج

### المنتجات
- `GET /api/products` - قائمة المنتجات (مع فلاتر)
- `POST /api/products` - إضافة منتج

### السلة
- `GET /api/cart` - عرض السلة
- `POST /api/cart` - إضافة منتج للسلة
- `DELETE /api/cart` - حذف من السلة

### الطلبات
- `GET /api/orders` - قائمة الطلبات
- `POST /api/orders` - إنشاء طلب جديد
- `PATCH /api/orders` - تحديث حالة الطلب (admin)

---

## ️ قاعدة البيانات

### الجداول
- `users` - المستخدمين (عملاء، تجار، مديرين)
- `categories` - التصنيفات
- `products` - المنتجات
- `carts` - سلال التسوق
- `cart_items` - عناصر السلة
- `orders` - الطلبات
- `order_items` - عناصر الطلب
- `resellers` - الموزعين
- `vendors` - طلبات الموردين
- `site_settings` - إعدادات الموقع

---

## 🛠️ التشغيل المحلي

### 1. تثبيت المتطلبات
```bash
npm install
```

### 2. إعداد قاعدة البيانات
تأكد من وجود PostgreSQL محلياً ثم عدّل `.env`:
```env
DATABASE_URL=postgresql://postgres:postgres@127.0.0.1:5432/app_db
JWT_SECRET=your-secret-key-here
```

### 3. تطبيق الـ Schema
```bash
npx drizzle-kit push
```

### 4. تعبئة البيانات التجريبية
```bash
npx tsx src/db/seed.ts
```

### 5. تشغيل التطبيق
```bash
npm run dev       # وضع التطوير
npm run build     # بناء الإنتاج
npm start         # تشغيل الإنتاج
```

---

##  بنية المشروع

```
SouqiExpress/
├── src/
│   ├── app/              # Next.js App Router
│   │   ├── api/          # API Routes
│   │   │   └── auth/     # المصادقة
│   │   ├── admin/        # لوحة المدير
│   │   ├── merchant/     # لوحة التاجر
│   │   └── (pages)/      # الصفحات العامة
│   ├── components/       # المكونات المشتركة
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── ProductCard.tsx
│   │   └── CategoryCard.tsx
│   ├── db/               # قاعدة البيانات
│   │   ├── index.ts      # اتصال Drizzle
│   │   ├── schema.ts     # تعريف الجداول
│   │   ── seed.ts       # البيانات التجريبية
│   └── lib/
│       ── auth.ts       # utilities المصادقة
── public/               # الملفات الثابتة
├── .env                  # المتغيرات البيئية
└── drizzle.config.json   # إعدادات Drizzle
```

---

## 🎨 الألوان والتصميم

- **اللون الأساسي:** `#0284c7` (أزرق سماوي)
- **اللون الثانوي:** `#1e3a8a` (أزرق داكن)
- **الخط:** Cairo (Google Fonts)
- **الاتجاه:** RTL (من اليمين لليسار)

---

## 📝 الترخيص

جميع الحقوق محفوظة © 2026 SouqiExpress

---

## 👨‍💻 المطور

تم التطوير بواسطة **ibn92000-byte**
المستودع الأصلي: [github.com/ibn92000-byte/-SouqiExpress](https://github.com/ibn92000-byte/-SouqiExpress)
