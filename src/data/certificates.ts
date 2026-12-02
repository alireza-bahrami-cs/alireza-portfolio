import type { CertificateItem } from '../types/portfolio';

/**
 * Centralized Certificate & Document Gallery metadata.
 *
 * HOW TO UPDATE CERTIFICATES:
 * 1. Redact sensitive info (National ID, home address, private QR codes) BEFORE exporting.
 * 2. Place image files inside `public/images/certificates/`.
 * 3. Update `imageUrl`, `downloadUrl` (optional), and set `verificationState: 'verified'`.
 *
 * Note: GitHub Pages is static hosting; browser file previews are temporary only.
 */
export const certificates: CertificateItem[] = [
  {
    id: 'cert-entrance-exam-1405',
    title: {
      fa: 'کارنامه و رتبه کنکور کاردانی کامپیوتر (رتبه ۱۰۱۶)',
      en: 'Associate Degree Computer Entrance Exam Rank (1,016)',
    },
    category: 'entrance-exam',
    issuer: {
      fa: 'سازمان سنجش آموزش کشور (نتیجه گزارش‌شده)',
      en: 'National Organization for Educational Assessment (Reported Result)',
    },
    issueInfo: {
      fa: 'سال ۱۴۰۵ · در انتظار بارگذاری تصویر اسکن‌شده پس از پوشاندن اطلاعات محرمانه',
      en: '2026 (1405 SH) · Awaiting redacted official score sheet scan',
    },
    verificationState: 'reported-pending',
    imageUrl: '/images/certificates/entrance-exam-1405-placeholder.svg',
    alt: {
      fa: 'نمای جایگزین سند رتبه ۱۰۱۶ کنکور کاردانی کامپیوتر سال ۱۴۰۵ تا زمان بارگذاری تصویر رسمی',
      en: 'Placeholder frame for the 2026 Associate Degree Computer Entrance Examination rank 1,016 document',
    },
    description: {
      fa: 'کسب رتبه گزارش‌شده ۱۰۱۶ در کنکور کاردانی کامپیوتر سال ۱۴۰۵. تصویر رسمی کارنامه پس از حذف کد ملی و اطلاعات شخصی در این بخش جایگزین خواهد شد.',
      en: 'Reported rank of 1,016 in the 2026 Associate Degree Computer Entrance Examination. This entry is explicitly labeled as a reported result until the redacted official document is added to the repository.',
    },
    redactionNote: {
      fa: 'پیش از انتشار تصویر واقعی، کد ملی، آدرس و بارکدهای شخصی باید پوشانده شوند.',
      en: 'National ID numbers, personal addresses, and private QR codes must be redacted prior to publishing.',
    },
  },
  {
    id: 'cert-vocational-diploma',
    title: {
      fa: 'مدرک دیپلم شبکه و نرم‌افزار رایانه',
      en: 'Vocational Diploma — Computer Networks & Software',
    },
    category: 'academic',
    issuer: {
      fa: 'هنرستان پویندگان کسب‌وکار',
      en: 'Pouyandegan Business Vocational High School',
    },
    issueInfo: {
      fa: 'سند تحصیلی · آماده افزودن تصویر اسکن‌شده',
      en: 'Academic Record · Ready for verified scan upload',
    },
    verificationState: 'reported-pending',
    imageUrl: '/images/certificates/vocational-diploma-placeholder.svg',
    alt: {
      fa: 'نمای جایگزین مدرک تحصیلی هنرستان پویندگان کسب‌وکار در رشته شبکه و نرم‌افزار رایانه',
      en: 'Placeholder frame for Vocational Diploma from Pouyandegan Business Vocational High School',
    },
    description: {
      fa: 'گواهی پایان دوره متوسطه دوم در رشته شبکه و نرم‌افزار رایانه از هنرستان پویندگان کسب‌وکار (ehonarestan.ir).',
      en: 'Secondary vocational qualification in Computer Networks and Software from Pouyandegan Business Vocational High School.',
    },
    redactionNote: {
      fa: 'تاریخ دقیق صدور و تصویر بدون اطلاعات هویتی حساس پس از تایید اضافه می‌شود.',
      en: 'Exact issue metadata and redacted scan can be added by updating src/data/certificates.ts.',
    },
  },
  {
    id: 'cert-associate-enrollment',
    title: {
      fa: 'گواهی اشتغال به تحصیل کاردانی نرم‌افزار',
      en: 'Associate Degree Enrollment Verification — Software Development',
    },
    category: 'academic',
    issuer: {
      fa: 'دانشگاه ملی مهارت — آموزشکده شهید بهشتی کرج',
      en: 'National University of Skills — Shahid Beheshti College of Karaj',
    },
    issueInfo: {
      fa: 'دانشجوی فعلی · سند آموزشی',
      en: 'Current Student · Academic Document',
    },
    verificationState: 'reported-pending',
    imageUrl: '/images/certificates/associate-enrollment-placeholder.svg',
    alt: {
      fa: 'نمای جایگزین گواهی اشتغال به تحصیل در رشته کاردانی نرم‌افزار آموزشکده شهید بهشتی کرج',
      en: 'Placeholder frame for Associate Degree enrollment record at Shahid Beheshti College of Karaj',
    },
    description: {
      fa: 'سند وضعیت تحصیلی فعلی در مقطع کاردانی رشته نرم‌افزار در آموزشکده فنی و حرفه‌ای شهید بهشتی کرج.',
      en: 'Current enrollment record for the Associate Degree in Software Development at Shahid Beheshti Technical & Vocational College of Karaj.',
    },
    redactionNote: {
      fa: 'شماره دانشجویی و کد ملی پیش از افزودن تصویر باید سانسور شوند.',
      en: 'Student ID and national identification fields must be redacted before committing the image.',
    },
  },
  {
    id: 'cert-training-template',
    title: {
      fa: 'قالب گواهینامه‌های دوره‌های فنی و کارگاه‌ها',
      en: 'Technical Course & Workshop Certificate Slot',
    },
    category: 'training',
    issuer: {
      fa: 'قابل تنظیم برای دوره‌های وب و شبکه',
      en: 'Configurable for Web & Networking Courses',
    },
    issueInfo: {
      fa: 'نمونه ساختار گالری · بدون ادعای مدرک بین‌المللی صادرنشده',
      en: 'Gallery template · Does not claim unissued vendor certifications',
    },
    verificationState: 'reported-pending',
    imageUrl: '/images/certificates/training-slot-placeholder.svg',
    alt: {
      fa: 'نمای جایگزین برای افزودن گواهینامه‌های دوره‌های آموزشی معتبر در آینده',
      en: 'Placeholder template for future verified technical training certificates',
    },
    description: {
      fa: 'جایگاه اختصاصی برای انتشار گواهینامه‌های معتبر دوره‌های برنامه‌نویسی وب یا شبکه پس از دریافت و بررسی.',
      en: 'Dedicated gallery slot for verified technical course completion certificates once issued and added to public/images/certificates/.',
    },
    redactionNote: {
      fa: 'برای فعال‌سازی فایل واقعی، فایل تصویر را در مسیر public/images/certificates/ قرار دهید.',
      en: 'Place real certificate images in public/images/certificates/ and update src/data/certificates.ts.',
    },
  },
];
