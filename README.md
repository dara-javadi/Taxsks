# Task Manager App

یک برنامه ساده مدیریت تسک‌ها با پشتیبانی تاریخ شمسی

## فیچرها

- ✅ افزودن تسک جدید
- ✅ تیک خوردن تسک‌ها (علامت‌گذاری به عنوان تمام شده)
- ✅ حذف تسک‌ها
- ✅ پشتیبانی تاریخ شمسی (جلالی)
- ✅ ذخیره‌سازی خودکار در localStorage
- ✅ رابط کاربری ساده و تمیز

## نصب و اجرا

### الزامات
- Node.js 14+
- npm یا yarn

### مراحل نصب

```bash
# نصب وابستگی‌ها
npm install

# اجرای سرور توسعه
npm run dev

# ساخت برای تولید
npm run build
```

## استقرار

### استقرار روی GitHub Pages

1. مخزن جدیدی در GitHub ایجاد کنید
2. کد را push کنید:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```

3. در تنظیمات مخزن، برای GitHub Pages از شاخه `main` و پوشه `dist` استفاده کنید

4. بعد از `npm run build`، پوشه `dist` را push کنید

## ساختار پروژه

```
task-manager/
├── src/
│   ├── App.jsx          # کامپوننت اصلی
│   ├── App.css          # استایل‌ها
│   └── main.jsx         # نقطه ورود
├── index.html           # HTML اصلی
├── package.json         # وابستگی‌ها
├── vite.config.js       # تنظیمات Vite
└── .gitignore
```

## تکنولوژی‌های استفاده شده

- React 18
- Vite
- jalaali-js (برای تاریخ شمسی)

## لایسنس

MIT
