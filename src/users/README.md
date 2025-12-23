# Users Module - دليل الاستخدام

## المكتبات المطلوبة

قبل تشغيل المشروع، يجب تثبيت المكتبات التالية:

```bash
npm install class-validator class-transformer bcrypt
npm install -D @types/bcrypt
```

## الميزات المضافة

### 1. DTO احترافي مع Validation
- التحقق من صحة البريد الإلكتروني
- التحقق من قوة كلمة المرور (8 أحرف، حرف كبير وصغير، رقم، رمز خاص)
- رسائل خطأ بالعربية

### 2. Service محسّن
- تشفير كلمة المرور باستخدام bcrypt
- التحقق من عدم تكرار البريد الإلكتروني
- معالجة الأخطاء بشكل احترافي
- Logging للعمليات المهمة
- عدم إرجاع كلمة المرور في الـ Response

### 3. Controller محسّن
- استخدام HTTP Status Codes الصحيحة
- Type Safety مع TypeScript
- Global Validation Pipe

### 4. Module محسّن
- استيراد PrismaModule بدلاً من PrismaService مباشرة
- Export للـ Service لاستخدامه في modules أخرى

## مثال على الاستخدام

### Register User

**Endpoint:** `POST /users/register`

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "SecurePass123!",
  "role": "RANGER"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "تم إنشاء الحساب بنجاح",
  "data": {
    "id": "uuid",
    "email": "user@example.com",
    "role": "RANGER",
    "createdAt": "2025-12-23T12:00:00.000Z",
    "updatedAt": "2025-12-23T12:00:00.000Z"
  }
}
```

**Error Response (409):**
```json
{
  "success": false,
  "statusCode": 409,
  "timestamp": "2025-12-23T12:00:00.000Z",
  "message": "البريد الإلكتروني مستخدم بالفعل"
}
```

**Validation Error (400):**
```json
{
  "success": false,
  "statusCode": 400,
  "timestamp": "2025-12-23T12:00:00.000Z",
  "message": [
    "البريد الإلكتروني غير صالح",
    "كلمة المرور يجب أن تكون 8 أحرف على الأقل"
  ]
}
```

## الأدوار المتاحة

- `SUPER_ADMIN`: المدير العام
- `RANGER`: حارس
- `VET`: طبيب بيطري

الدور الافتراضي: `RANGER`
