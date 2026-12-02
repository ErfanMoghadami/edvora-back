/**
 * تعریف سوال‌های نظرسنجی (تنها منبع حقیقت؛ فرانت از طریق GET /survey می‌خواند).
 * برای تغییر سوال‌ها فقط همین فایل را ویرایش کن و SURVEY_VERSION را بالا ببر.
 * مقدار `value` در دیتابیس ذخیره می‌شود، پس بعد از انتشار تغییرش نده.
 */
export const SURVEY_VERSION = 1;

export interface SurveyOption {
  value: string;
  label: string;
}

export interface SurveyQuestion {
  id: string;
  text: string;
  options: SurveyOption[];
}

export const SURVEY_QUESTIONS: SurveyQuestion[] = [
  {
    id: "satisfaction",
    text: "در کل، چقدر از Edvora راضی هستید؟",
    options: [
      { value: "very_satisfied", label: "خیلی راضی‌ام" },
      { value: "satisfied", label: "راضی‌ام" },
      { value: "somewhat_unsatisfied", label: "نسبتاً ناراضی‌ام" },
      { value: "unsatisfied", label: "ناراضی‌ام" },
    ],
  },
  {
    id: "most_valuable",
    text: "کدام بخش بیشترین کمک را به کار شما می‌کند؟",
    options: [
      { value: "students_classes", label: "شاگردها و کلاس‌ها" },
      { value: "sessions", label: "جلسات و برنامه‌ریزی" },
      { value: "payments", label: "پرداخت‌ها و حساب‌وکتاب" },
      { value: "grades_share", label: "نمرات و لینک اشتراک‌گذاری" },
    ],
  },
  {
    id: "main_problem",
    text: "بزرگ‌ترین مشکل شما در استفاده از Edvora چیست؟",
    options: [
      { value: "hard_to_find", label: "پیدا کردن امکانات سخت است" },
      { value: "slow_unstable", label: "کند است یا خطا می‌دهد" },
      { value: "missing_features", label: "امکانات مورد نیازم را ندارد" },
      { value: "no_problem", label: "مشکل خاصی ندارم" },
    ],
  },
  {
    id: "wanted_feature",
    text: "کدام امکان جدید برای شما بیشتر ارزش دارد؟",
    options: [
      { value: "reminders", label: "یادآوری خودکار جلسه و پرداخت (پیامک)" },
      { value: "reports", label: "گزارش و نمودار پیشرفت شاگردها" },
      { value: "export", label: "خروجی Excel / PDF" },
      { value: "online_payment", label: "دریافت آنلاین شهریه" },
    ],
  },
  {
    id: "recommend",
    text: "چقدر احتمال دارد Edvora را به همکارتان معرفی کنید؟",
    options: [
      { value: "definitely", label: "قطعاً" },
      { value: "probably", label: "احتمالاً" },
      { value: "maybe", label: "شاید" },
      { value: "no", label: "خیر" },
    ],
  },
];
