# دليل التثبيت والتشغيل

## الخطوات المطلوبة

### 1. تثبيت المكتبات

```bash
# تنظيف الـ cache
npm cache clean --force

# حذف node_modules و package-lock.json
rmdir /s /q node_modules
del package-lock.json

# إعادة التثبيت
npm install

# تثبيت المكتبات الإضافية
npm install class-validator class-transformer bcrypt
npm install -D @types/bcrypt
```

### 2. إعداد قاعدة البيانات

```bash
# إنشاء migration
npx prisma migrate dev --name init

# توليد Prisma Client
npx prisma generate
```

### 3. إعداد متغيرات البيئة

أنشئ ملف `.env` في المجلد الرئيسي:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/wolves_sanctuary"
PORT=3000
```

### 4. تشغيل المشروع

```bash
# Development mode
npm run start:dev

# Production mode
npm run build
npm run start:prod
```

## اختبار الـ API

استخدم Postman أو أي أداة مشابهة:

**POST** `http://localhost:3000/users/register`

```json
{
  "email": "test@example.com",
  "password": "SecurePass123!",
  "role": "RANGER"
}
```

## التحسينات المضافة

✅ Validation شامل للبيانات
✅ تشفير كلمة المرور
✅ معالجة الأخطاء بشكل احترافي
✅ Response formatting موحد
✅ Logging للعمليات
✅ Type Safety كامل
✅ Global Pipes و Filters
✅ CORS enabled
✅ رسائل خطأ بالعربية
