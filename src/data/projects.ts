import type { ProjectItem } from '../types/portfolio';

/**
 * Centralized Portfolio Projects Registry.
 *
 * HOW TO ADD NEW PROJECTS (including candidate projects like MediPulse or SchoolMarket):
 * 1. Inspect the actual source repository, README.md, and screenshots first.
 * 2. Never invent live deployments, user metrics, or finished features.
 * 3. Add a new object to `projects` following the `ProjectItem` interface.
 * 4. If a project is unfinished, set `status: 'In Progress'`.
 * 5. For collaborative projects, set `collaborative: true` and explain Alireza's exact role.
 */
export const projects: ProjectItem[] = [
  {
    slug: 'bilingual-developer-portfolio-cv',
    title: {
      fa: 'پورتفولیو و رزومه تعاملی دوزبانه (فارسی / انگلیسی)',
      en: 'Bilingual Developer Portfolio & Interactive Printable CV',
    },
    category: 'Frontend',
    categories: ['Frontend'],
    status: 'Completed',
    yearOrTerm: {
      fa: '۱۴۰۵ · پروژه شخصی',
      en: '2026 · Personal Project',
    },
    summary: {
      fa: 'وب‌سایت شخصی و رزومه تعاملی با پشتیبانی کامل از چیدمان راست‌به‌چپ فارسی و چپ‌به‌چپ انگلیسی، سئو فنی، گالری مدارک و نسخه چاپی A4.',
      en: 'Production-focused personal portfolio and interactive CV supporting full Persian RTL and English LTR layouts, technical SEO, certificate lightbox, and A4 print stylesheets.',
    },
    problemSolved: {
      fa: 'نیاز به یک بستر معتبر، سریع و بهینه برای موتورهای جستجو جهت معرفی واقعی توانمندی‌ها، سوابق تحصیلی و ارائه رزومه استاندارد بدون ادعاهای غیرواقعی.',
      en: 'Presenting early-career skills, education, and verifiable work in a fast, SEO-structured, print-ready format across both Persian and English without inflated claims.',
    },
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'HTML5', 'CSS3', 'GitHub Actions'],
    features: {
      fa: [
        'پشتیبانی کامل از مسیرهای مجزای فارسی (/) و انگلیسی (/en/) با چیدمان صحیح RTL و LTR',
        'صفحات اختصاصی رزومه (/cv/fa/ و /cv/en/) بهینه‌شده برای چاپ A4 و خروجی PDF مرورگر',
        'ساختار متمرکز داده‌ها برای به‌روزرسانی آسان پروژه‌ها، مهارت‌ها و مدارک',
        'تگ‌های Canonical، hreflang، OpenGraph، اسکیمای Person و نقشه سایت',
      ],
      en: [
        'Dedicated Persian (/) and English (/en/) routes with native RTL and LTR typography',
        'Print-optimized A4 CV pages (/cv/fa/ and /cv/en/) ready for browser PDF export',
        'Centralized TypeScript data modules for maintainable updates',
        'Canonical URLs, hreflang alternates, OpenGraph, Person JSON-LD, and sitemap generation',
      ],
    },
    contribution: {
      fa: 'طراحی ساختار اطلاعات، پیاده‌سازی کامپوننت‌های رابط کاربری، استایل‌دهی حالت روشن/تاریک، تنظیمات سئو و استقرار ایستا.',
      en: 'Sole author responsible for information architecture, component engineering, dual-theme styling, print CSS, and static deployment workflow.',
    },
    collaborative: false,
    seoTitle: {
      fa: 'پورتفولیو و رزومه دوزبانه | پروژه علیرضا بهرامی',
      en: 'Bilingual Developer Portfolio & Printable CV | Alireza Bahrami',
    },
    seoDescription: {
      fa: 'جزئیات فنی پیاده‌سازی وب‌سایت پورتفولیو و رزومه تعاملی دوزبانه با React، TypeScript و ساختار سئو فنی.',
      en: 'Technical breakdown of Alireza Bahrami’s bilingual RTL/LTR portfolio and A4 printable CV built with React and TypeScript.',
    },
  },
  {
    slug: 'student-task-rest-api',
    title: {
      fa: 'سرویس REST API مدیریت تکالیف دانشجویی',
      en: 'Student Task Tracker REST API',
    },
    category: 'Backend',
    categories: ['Backend', 'Full-Stack', 'Database'],
    status: 'Academic Practice',
    yearOrTerm: {
      fa: 'پروژه تمرینی بک‌اند',
      en: 'Academic Practice Project',
    },
    summary: {
      fa: 'سرویس تمرینی سمت سرور با Node.js، Express.js و SQLite برای ثبت، دسته‌بندی و پیگیری تکالیف درسی در قالب API ساختاریافته.',
      en: 'Practice backend service built with Node.js, Express.js, and SQLite to organize and track academic assignments through structured REST endpoints.',
    },
    problemSolved: {
      fa: 'تمرین عملی طراحی معماری لایه‌ای در Express.js، مدیریت خطاها، اعتبارسنجی ورودی و ذخیره‌سازی پایدار در پایگاه‌داده رابطه‌ای بدون وابستگی به ابزارهای سنگین.',
      en: 'Practicing clean Express.js route separation, input validation, HTTP status semantics, and persistent SQLite CRUD operations in a focused scope.',
    },
    stack: ['Node.js', 'Express.js', 'SQLite', 'REST API', 'JavaScript'],
    features: {
      fa: [
        'پیاده‌سازی عملیات کامل CRUD برای دروس و تکالیف دانشجویی',
        'تفکیک مسیرها (Routes) از کنترلرها و لایه کوئری‌های پایگاه داده',
        'پاسخ‌دهی استاندارد JSON همراه با مدیریت خطاهای اعتبارسنجی',
      ],
      en: [
        'Complete CRUD endpoints for courses and study tasks',
        'Modular separation between Express routers and SQLite data queries',
        'Consistent JSON error responses and request payload validation',
      ],
    },
    contribution: {
      fa: 'طراحی جداول SQLite، پیاده‌سازی endpointهای Express.js و تست درخواست‌ها با ابزارهای بررسی API.',
      en: 'Designed the SQLite schema, implemented Express.js endpoints, and verified API responses locally.',
    },
    collaborative: false,
    seoTitle: {
      fa: 'سرویس REST API مدیریت تکالیف با Express.js و SQLite | علیرضا بهرامی',
      en: 'Student Task Tracker REST API (Node.js & SQLite) | Alireza Bahrami',
    },
    seoDescription: {
      fa: 'معرفی پروژه تمرینی بک‌اند با Node.js، Express.js و SQLite برای مدیریت ساختاریافته داده‌ها از طریق REST API.',
      en: 'Overview of an academic backend practice project using Node.js, Express.js, and SQLite with modular REST endpoints.',
    },
  },
  {
    slug: 'relational-library-mysql-workbook',
    title: {
      fa: 'مدل‌سازی پایگاه داده رابطه‌ای کتابخانه در MySQL',
      en: 'Relational Library Schema & SQL Query Workbook',
    },
    category: 'Database',
    categories: ['Database'],
    status: 'Academic Practice',
    yearOrTerm: {
      fa: 'تمرین درسی پایگاه داده',
      en: 'Coursework & SQL Practice',
    },
    summary: {
      fa: 'طراحی شمای نرمال‌سازی‌شده پایگاه‌داده کتابخانه و امانت کتاب در MySQL همراه با مجموعه کوئری‌های گزارشی و JOIN.',
      en: 'Normalized relational database design for a student library catalog and lending workflow in MySQL, paired with structured reporting SQL queries.',
    },
    problemSolved: {
      fa: 'جلوگیری از افزونگی داده‌ها در ثبت اطلاعات اعضا، کتاب‌ها و تاریخچه امانت از طریق کلیدهای خارجی و طراحی رابطه‌ای استاندارد.',
      en: 'Eliminating data redundancy across books, borrowers, and loan histories through normalized tables and foreign-key constraints.',
    },
    stack: ['MySQL', 'SQL', 'Relational Modeling', 'ERD'],
    features: {
      fa: [
        'طراحی جداول کتاب‌ها، دسته‌بندی‌ها، اعضا و سوابق امانت با کلید خارجی',
        'مجموعه کوئری‌های JOIN برای گزارش کتاب‌های در حال امانت و سررسیدها',
        'قیدهای یکپارچگی داده برای جلوگیری از ثبت رکوردهای ناسازگار',
      ],
      en: [
        'Normalized entities for books, categories, members, and loan transactions',
        'Multi-table JOIN queries for active loans and overdue tracking',
        'Referential integrity constraints and indexed lookup columns',
      ],
    },
    contribution: {
      fa: 'طراحی نمودار موجودیت-رابطه (ERD)، نگارش اسکریپت‌های ساخت جدول و تست کوئری‌های تحلیلی در MySQL.',
      en: 'Created the ERD model, authored DDL table scripts, and tested analytical SQL queries in MySQL.',
    },
    collaborative: false,
    seoTitle: {
      fa: 'طراحی پایگاه داده کتابخانه با MySQL | پروژه علیرضا بهرامی',
      en: 'MySQL Relational Library Schema & Queries | Alireza Bahrami',
    },
    seoDescription: {
      fa: 'تمرین طراحی پایگاه داده رابطه‌ای، نرمال‌سازی جداول و نگارش کوئری‌های JOIN در MySQL.',
      en: 'Relational database modeling, normalization, and SQL query practice using MySQL.',
    },
  },
  {
    slug: 'network-subnetting-study-workbench',
    title: {
      fa: 'دفترچه تعاملی زیرشبکه‌بندی IPv4 و مفاهیم شبکه',
      en: 'IPv4 Subnetting & Network Fundamentals Study Workbench',
    },
    category: 'Networking',
    categories: ['Networking', 'Frontend'],
    status: 'In Progress',
    yearOrTerm: {
      fa: 'در حال توسعه · هم‌راستا با مباحث Network+ و CCNA',
      en: 'In Progress · Aligned with Network+ & CCNA Study',
    },
    summary: {
      fa: 'محیط تمرینی تحت وب با React برای بررسی سریع آدرس‌های IPv4، ماسک زیرشبکه، CIDR و مرور مفاهیم کلیدی لایه‌های OSI و VLAN.',
      en: 'In-progress interactive React study companion for verifying IPv4 subnet calculations, CIDR ranges, and reviewing OSI and VLAN fundamentals.',
    },
    problemSolved: {
      fa: 'ایجاد یک ابزار سریع و بدون نیاز به سرور برای تمرین محاسبات Subnetting و مرور ساختاریافته مفاهیم شبکه‌های کامپیوتری.',
      en: 'Providing an instant client-side study reference to practice IPv4 subnet math and organize networking study notes clearly.',
    },
    stack: ['React', 'JavaScript', 'CSS3', 'IPv4', 'Subnetting', 'OSI / TCP-IP'],
    features: {
      fa: [
        'محاسبه آدرس شبکه، Broadcast و بازه میزبان‌های معتبر بر اساس پیشوند CIDR',
        'مرور تطبیقی لایه‌های مدل OSI و TCP/IP همراه با پروتکل‌های متداول',
        'پشتیبانی از حالت تمرینی برای بررسی دستی پاسخ‌ها (در حال تکمیل)',
      ],
      en: [
        'CIDR-based calculation of network ID, broadcast address, and usable host range',
        'Side-by-side OSI and TCP/IP layer reference with protocol mappings',
        'Self-check practice mode for manual subnetting drills (in progress)',
      ],
    },
    contribution: {
      fa: 'پیاده‌سازی منطق باینری محاسبه IPv4 در جاوااسکریپت و طراحی رابط کاربری آموزشی با React.',
      en: 'Implementing bitwise IPv4 subnetting logic in JavaScript and building the interactive study interface in React.',
    },
    collaborative: false,
    seoTitle: {
      fa: 'ابزار تمرین زیرشبکه‌بندی IPv4 و مبانی شبکه | علیرضا بهرامی',
      en: 'IPv4 Subnetting & Network Study Workbench | Alireza Bahrami',
    },
    seoDescription: {
      fa: 'پروژه در حال توسعه برای تمرین محاسبات IPv4، CIDR و مرور مفاهیم پایه Network+ و CCNA با React.',
      en: 'In-progress React study project for practicing IPv4 CIDR subnetting and foundational Network+ and CCNA concepts.',
    },
  },
];
