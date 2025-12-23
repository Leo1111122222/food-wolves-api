# 🚀 دليل البدء السريع

## الخطوة 1️⃣: تثبيت المكتبات

افتح Terminal واكتب:

```bash
setup.bat
```

أو يدوياً:

```bash
npm install
npm install class-validator class-transformer bcrypt @types/bcrypt
```

## الخطوة 2️⃣: إعداد قاعدة البيانات

انسخ ملف `.env.example` إلى `.env` وعدّل البيانات:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/wolves_sanctuary"
PORT=3000
```

ثم:

```bash
npx prisma generate
npx prisma migrate dev --name init
```

## الخطوة 3️⃣: تشغيل المشروع

```bash
npm run start:dev
```

## الخطوة 4️⃣: اختبار API

استخدم Postman أو أي أداة:

**POST** `http://localhost:3000/users/register`

```json
{
  "email": "test@example.com",
  "password": "SecurePass123!",
  "role": "RANGER"
}
```

## ✅ النتيجة المتوقعة

```json
{
  "success": true,
  "message": "تم إنشاء الحساب بنجاح",
  "data": {
    "id": "uuid",
    "email": "test@example.com",
    "role": "RANGER",
    "createdAt": "2025-12-23T12:00:00.000Z",
    "updatedAt": "2025-12-23T12:00:00.000Z"
  }
}
```

## 🎉 تم!

المشروع الآن جاهز للعمل بشكل احترافي!
