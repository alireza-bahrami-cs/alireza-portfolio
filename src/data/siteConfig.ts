import type { SiteConfig } from '../types/portfolio';

/**
 * Centralized editable portfolio configuration.
 * Update contact details, social links, production URL, and biography here.
 *
 * IMPORTANT:
 * - Never invent social profiles, usernames, or phone numbers.
 * - Replace `null` contact fields once verified profiles are ready.
 * - Update `productionUrl` to your real GitHub Pages URL (e.g. "https://<username>.github.io"
 *   or "https://<username>.github.io/<repo>") so canonical, hreflang, and sitemap.xml
 *   always output accurate production URLs.
 */
export const siteConfig: SiteConfig = {
  productionUrl: 'https://alireza-bahrami.github.io',
  identity: {
    name: {
      fa: 'علیرضا بهرامی',
      en: 'Alireza Bahrami',
    },
    headline: {
      fa: 'دانشجوی کاردانی نرم‌افزار | توسعه‌دهنده وب با React و Node.js',
      en: 'Software Development Student | React & Node.js Developer | Networking Fundamentals',
    },
    shortBio: {
      fa: 'دانشجوی کاردانی نرم‌افزار در دانشگاه ملی مهارت (آموزشکده فنی و حرفه‌ای شهید بهشتی کرج) با تمرکز عملی بر توسعه رابط‌های وب واکنش‌گرا با React، پیاده‌سازی بک‌اند با Node.js و Express.js و یادگیری اصول شبکه‌های کامپیوتری.',
      en: 'Associate Degree Software Development student at National University of Skills (Shahid Beheshti Technical & Vocational College of Karaj), focused on building responsive React interfaces, Node.js/Express.js backends, and studying computer networking fundamentals.',
    },
    detailedBio: {
      fa: [
        'مسیر یادگیری من از هنرستان پویندگان کسب‌وکار در رشته شبکه و نرم‌افزار رایانه آغاز شد؛ جایی که با مبانی برنامه‌نویسی، طراحی وب و ساختار شبکه‌های کامپیوتری آشنا شدم.',
        'در حال حاضر به عنوان دانشجوی کاردانی نرم‌افزار، تمرکز خود را بر ساخت پروژه‌های واقعی وب با React و JavaScript، طراحی APIهای ساختاریافته با Express.js و کار با پایگاه‌داده‌های رابطه‌ای SQLite و MySQL قرار داده‌ام.',
        'هدف من پیوستن به تیم‌های مهندسی نرم‌افزار در قالب کارآموزی یا توسعه‌دهنده جونیور و همچنین همکاری در پروژه‌های طراحی و توسعه وب‌سایت با کدنویسی تمیز و مستند است.',
      ],
      en: [
        'My technical foundation began at Pouyandegan Business Vocational High School in Computer Networks and Software, where I learned core programming, web design, and networking principles.',
        'Currently pursuing an Associate Degree in Software Development at Shahid Beheshti Technical & Vocational College of Karaj (National University of Skills), I focus on practical web development with React, JavaScript, Node.js, Express.js, and relational databases (SQLite and MySQL).',
        'I am seeking internship opportunities, Junior Web Developer roles, and freelance responsive website projects where clean structure, honest engineering, and continuous learning matter.',
      ],
    },
    location: {
      fa: 'کرج / تهران، ایران',
      en: 'Karaj / Tehran, Iran',
    },
    availability: {
      fa: 'آماده همکاری در پروژه‌های وب، کارآموزی و موقعیت‌های Junior Developer',
      en: 'Open to Internships, Junior Developer Roles & Freelance Web Projects',
    },
    portraitUrl: '/assets/aistudio/Screenshot_2025-11-24_212647_66b649bf.jpg',
    portraitAlt: {
      fa: 'تصویر پرتره رسمی علیرضا بهرامی، دانشجوی کاردانی نرم‌افزار و توسعه‌دهنده وب',
      en: 'Formal portrait of Alireza Bahrami, Software Development student and web developer',
    },
    workspacePhotoUrl: '/assets/aistudio/Screenshot_2025-11-25_1212954_fd5125ca.jpg',
    workspacePhotoAlt: {
      fa: 'علیرضا بهرامی در حال کدنویسی و کار با لپ‌تاپ در محیط فنی',
      en: 'Alireza Bahrami coding on a laptop during a technical session',
    },
  },
  academicAchievement: {
    examName: {
      fa: 'کنکور کاردانی کامپیوتر',
      en: 'Associate Degree Computer Entrance Examination',
    },
    yearLabel: {
      fa: 'سال ۱۴۰۵',
      en: '2026 (1405 SH)',
    },
    rankDisplay: {
      fa: '۱۰۱۶',
      en: '1,016',
    },
    statement: {
      fa: 'رتبه ۱۰۱۶ کنکور کاردانی کامپیوتر سال ۱۴۰۵',
      en: 'Ranked 1,016 in the 2026 Associate Degree Computer Entrance Examination.',
    },
    statusNote: {
      fa: 'نتیجه گزارش‌شده (تا زمان بارگذاری تصویر کارنامه رسمی در گالری مدارک)',
      en: 'Reported result (pending upload of the official supporting score sheet in the document gallery)',
    },
    certificateId: 'cert-entrance-exam-1405',
  },
  contact: {
    email: 'alireza.bahrami.cs@gmail.com',
    githubUrl: null,
    githubHandlePlaceholder: {
      fa: 'لینک GitHub (قابل تنظیم در src/data/siteConfig.ts)',
      en: 'GitHub profile URL (configurable in src/data/siteConfig.ts)',
    },
    linkedinUrl: null,
    linkedinPlaceholder: {
      fa: 'پروفایل LinkedIn (قابل تنظیم در src/data/siteConfig.ts)',
      en: 'LinkedIn profile URL (configurable in src/data/siteConfig.ts)',
    },
    phoneOrMessaging: null,
    phonePlaceholder: {
      fa: 'شماره تماس یا پیام‌رسان در صورت تایید اضافه می‌شود',
      en: 'Telephone or messaging handle can be added upon supply',
    },
  },
  services: [
    {
      id: 'responsive-web',
      title: {
        fa: 'طراحی و توسعه وب‌سایت ریسپانسیو',
        en: 'Responsive Website Development',
      },
      description: {
        fa: 'پیاده‌سازی صفحات وب استاندارد، سریع و سازگار با موبایل، تبلت و دسکتاپ با HTML5، CSS3 و Bootstrap یا ابزارهای مدرن.',
        en: 'Standard, accessible websites built to work cleanly across mobile, tablet, and desktop screens with semantic HTML5 and CSS3.',
      },
      supportedBy: {
        fa: 'مبتنی بر پورتفولیوی دوزبانه و نمونه رابط‌های ریسپانسیو',
        en: 'Supported by this bilingual portfolio & responsive UI builds',
      },
    },
    {
      id: 'react-frontend',
      title: {
        fa: 'توسعه فرانت‌اند با React',
        en: 'React Frontend Development',
      },
      description: {
        fa: 'ساخت رابط‌های کاربری ماژولار و کامپوننت‌محور با React و JavaScript، مدیریت وضعیت تمیز و تجربه کاربری روان.',
        en: 'Component-based user interfaces in React and JavaScript with clean state management and responsive interactive controls.',
      },
      supportedBy: {
        fa: 'مبتنی بر پروژه‌های رابط کاربری و ابزارهای تعاملی وب',
        en: 'Supported by interactive React & TypeScript web applications',
      },
    },
    {
      id: 'express-backend',
      title: {
        fa: 'توسعه بک‌اند با Node.js و Express.js',
        en: 'Backend Development with Express.js',
      },
      description: {
        fa: 'طراحی و پیاده‌سازی سرویس‌های REST API پایه، مسیریابی ساختاریافته و منطق سمت سرور با Node.js و Express.js.',
        en: 'Structured server-side application routing and REST API endpoints built with Node.js and Express.js.',
      },
      supportedBy: {
        fa: 'مبتنی بر پروژه تمرینی API مدیریت وظایف دانشجویی',
        en: 'Supported by Student Task REST API practice project',
      },
    },
    {
      id: 'database-integration',
      title: {
        fa: 'اتصال و طراحی پایگاه داده رابطه‌ای',
        en: 'Database Integration (SQLite & MySQL)',
      },
      description: {
        fa: 'مدل‌سازی جداول رابطه‌ای، نوشتن کوئری‌های SQL و اتصال برنامه‌های وب به SQLite و MySQL.',
        en: 'Relational schema modeling, SQL query authoring, and integrating web backends with SQLite and MySQL.',
      },
      supportedBy: {
        fa: 'مبتنی بر تمرین‌های طراحی پایگاه داده کتابخانه و API متصل به SQLite',
        en: 'Supported by MySQL relational workbook & SQLite API integration',
      },
    },
    {
      id: 'maintenance',
      title: {
        fa: 'نگهداری، بهینه‌سازی و رفع خطای وب‌سایت',
        en: 'Website Maintenance & Improvements',
      },
      description: {
        fa: 'بهبود ظاهر ریسپانسیو، اصلاح باگ‌های فرانت‌اند، بهبود ساختار سئو فنی و به‌روزرسانی صفحات موجود.',
        en: 'Refining responsive layouts, resolving frontend defects, improving technical SEO structure, and updating static pages.',
      },
      supportedBy: {
        fa: 'مبتنی بر تسلط عملی بر ابزارهای دیباگ مرورگر و Git',
        en: 'Supported by Browser DevTools inspection and Git workflow',
      },
    },
  ],
};
