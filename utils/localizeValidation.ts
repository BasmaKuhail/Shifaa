import type { TFunction } from "i18next";

// Existing validators return Arabic messages; map them at the display boundary.
const validationKeys: Record<string, string> = {
  "يرجى ملأ جميع الحقول الفارغة": "required",
  "الاسم لا يجب أن يحتوي على أرقام": "name",
  "يرجى إدخال نص لا يحتوي على رقم": "text",
  "يرجى إدخال بريد إلكتروني صحيح": "email",
  "يرجى إدخال بريد إلكتروني باللغة الإنجليزية فقط": "englishEmail",
  "ادخل كلمة مرور تطابق الشروط": "password",
  "كلمة المرور يجب أن تكون 8 أحرف انجليزية أو أكثر وتحتوي على مزيج من الأحرف والأرقام والرموز": "passwordRequirements",
  "كلمتا المرور غير متطابقتين": "passwordMismatch",
  "يرجى اختيار ملف": "fileRequired",
  "نوع الملف غير مدعوم": "fileType",
  "حجم الملف يجب أن يكون أقل من 2MB": "fileSize",
  "يرجى إدخال رقم هاتف يبدأ ب05": "mobile",
  "حدث خطأ غير متوقع": "unexpected",
};

export function localizeValidation(message: string, t: TFunction): string {
  const key = validationKeys[message];
  return key ? t(`auth.errors.${key}`) : message;
}
