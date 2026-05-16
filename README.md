# سیستم مدیریت مدرسه (School Management System)

یک سیستم جامع و مدرن برای مدیریت مدارس، دارای پنل‌های اختصاصی برای مدیران، معلمان و دانش‌آموزان.

## تکنولوژی‌های استفاده شده

- **Frontend:** Next.js 14+ (App Router)
- **Styling:** Tailwind CSS + Lucide Icons
- **Backend:** Next.js API Routes & Server Actions
- **Database:** SQLite (طراحی شده با Prisma ORM با قابلیت ارتقاء آسان به PostgreSQL)
- **Authentication:** Custom JWT (jose) + Next.js Edge Middleware
- **Localization:** تقویم جلالی، زبان فارسی (RTL)، فونت وزیرمتن

## پیش‌نیازها

- Node.js نسخه ۱۸ یا بالاتر
- npm یا yarn

## راهنمای نصب و راه‌اندازی

۱. **نصب وابستگی‌ها**
```bash
npm install
```

۲. **راه‌اندازی دیتابیس**
فایل `.env` را در صورت عدم وجود ایجاد کرده و متغیرهای زیر را تنظیم کنید:
```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="your-super-secret-key-change-in-production"
```
سپس دستور زیر را برای ایجاد جداول دیتابیس اجرا کنید:
```bash
npx prisma db push
```

۳. **وارد کردن داده‌های اولیه (Seed)**
برای ایجاد کاربران پیش‌فرض (مدیر، معلم، دانش‌آموز) دستور زیر را اجرا کنید:
```bash
npx tsx prisma/seed.ts
```

۴. **اجرای برنامه**
```bash
npm run dev
```
برنامه روی `http://localhost:3000` اجرا خواهد شد.

## حساب‌های کاربری پیش‌فرض

- **مدیر:** نام کاربری `admin` / رمز عبور `password123`
- **معلم:** نام کاربری `teacher1` / رمز عبور `password123`
- **دانش‌آموز:** نام کاربری `student1` / رمز عبور `password123`

## معماری و طراحی

این برنامه با استفاده از معماری لایه‌ای Next.js App Router ساخته شده است و از قابلیت Server Actions برای عملیات CRUD (ایجاد، خواندن، بروزرسانی و حذف) با امنیت بالا استفاده می‌کند. استایل‌های استفاده شده کاملاً Responsive و مطابق با رابط کاربری مدرن هستند.
