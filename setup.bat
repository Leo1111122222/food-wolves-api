@echo off
echo ========================================
echo تثبيت مشروع Wolves Sanctuary API
echo ========================================
echo.

echo [1/5] تنظيف npm cache...
call npm cache clean --force

echo.
echo [2/5] تثبيت المكتبات الأساسية...
call npm install

echo.
echo [3/5] تثبيت مكتبات Validation و Security...
call npm install class-validator class-transformer bcrypt
call npm install -D @types/bcrypt

echo.
echo [4/5] توليد Prisma Client...
call npx prisma generate

echo.
echo [5/5] إنشاء قاعدة البيانات...
call npx prisma migrate dev --name init

echo.
echo ========================================
echo تم التثبيت بنجاح!
echo ========================================
echo.
echo لتشغيل المشروع:
echo npm run start:dev
echo.
pause
