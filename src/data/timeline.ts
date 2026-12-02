import type { TimelineEntry } from '../types/portfolio';

/**
 * Education and technical progression timeline.
 * Do not invent graduation dates, GPA, or unverified employment history.
 */
export const timelineEntries: TimelineEntry[] = [
  {
    id: 'high-school',
    order: '01',
    kind: 'education',
    title: {
      fa: 'هنرستان فنی و حرفه‌ای — شبکه و نرم‌افزار رایانه',
      en: 'Computer Vocational High School — Networks & Software',
    },
    institution: {
      fa: 'هنرستان پویندگان کسب‌وکار',
      en: 'Pouyandegan Business Vocational High School',
    },
    unitOrField: {
      fa: 'رشته شبکه و نرم‌افزار رایانه',
      en: 'Computer Networks and Software',
    },
    statusLabel: {
      fa: 'فارغ‌التحصیل',
      en: 'Graduated',
    },
    description: {
      fa: 'شروع آموزش تخصصی در زمینه مبانی برنامه‌نویسی، طراحی صفحات وب، پایگاه داده و اصول زیرساخت و شبکه کامپیوتری در محیط کارگاهی و پروژه‌محور.',
      en: 'Completed foundational vocational training in programming logic, web UI design, relational databases, and computer networking fundamentals.',
    },
    highlights: {
      fa: [
        'آشنایی عملی با HTML5، CSS3 و مبانی جاوااسکریپت',
        'یادگیری مفاهیم پایه شبکه، آدرس‌دهی IP و تجهیزات',
        'آماده‌سازی فنی برای ورود به مقطع کاردانی کامپیوتر',
      ],
      en: [
        'Hands-on foundation in HTML5, CSS3, and introductory programming',
        'Core computer networking and IP addressing concepts',
        'Technical preparation for the Associate Degree entrance examination',
      ],
    },
    externalUrl: 'https://www.ehonarestan.ir/',
    externalUrlLabel: {
      fa: 'وب‌سایت رسمی هنرستان پویندگان',
      en: 'Official School Website (ehonarestan.ir)',
    },
  },
  {
    id: 'associate-degree',
    order: '02',
    kind: 'education',
    title: {
      fa: 'مقطع کاردانی — رشته نرم‌افزار',
      en: 'Associate Degree — Software Development',
    },
    institution: {
      fa: 'دانشگاه ملی مهارت',
      en: 'National University of Skills',
    },
    unitOrField: {
      fa: 'آموزشکده فنی و حرفه‌ای شهید بهشتی کرج · کاردانی نرم‌افزار',
      en: 'Shahid Beheshti Technical & Vocational College of Karaj · Software Development',
    },
    statusLabel: {
      fa: 'دانشجوی فعلی',
      en: 'Current Student',
    },
    description: {
      fa: 'ادامه تحصیل تخصصی در رشته کاردانی نرم‌افزار پس از کسب رتبه گزارش‌شده ۱۰۱۶ در کنکور کاردانی کامپیوتر سال ۱۴۰۵ و تمرکز بر مهندسی وب و پایگاه‌های داده.',
      en: 'Pursuing an Associate Degree in Software Development following a reported rank of 1,016 in the 2026 Computer Entrance Exam, focusing on modern web engineering and databases.',
    },
    highlights: {
      fa: [
        'تمرکز تخصصی بر برنامه‌نویسی وب، ساختار داده و پایگاه داده',
        'تعمیق دانش مهندسی فرانت‌اند با React و TypeScript',
        'مطالعه مستمر مفاهیم Network+ و CCNA در کنار دروس دانشگاهی',
      ],
      en: [
        'Focused coursework in software development and database systems',
        'Building practical frontend interfaces with React and TypeScript',
        'Ongoing study of Network+ and CCNA networking concepts alongside degree studies',
      ],
    },
  },
  {
    id: 'practical-projects',
    order: '03',
    kind: 'practice',
    title: {
      fa: 'یادگیری فنی و پروژه‌های عملی توسعه وب',
      en: 'Technical Learning & Practical Development Projects',
    },
    institution: {
      fa: 'مسیر خودآموزی و کارگاه‌های عملی',
      en: 'Self-Directed Practice & Technical Builds',
    },
    unitOrField: {
      fa: 'React · Node.js · Express.js · SQLite & MySQL · مفاهیم شبکه',
      en: 'React · Node.js · Express.js · SQLite & MySQL · Networking',
    },
    statusLabel: {
      fa: 'در حال اجرا',
      en: 'Ongoing',
    },
    description: {
      fa: 'تبدیل دانش نظری به خروجی‌های واقعی شامل طراحی پورتفولیوی دوزبانه قابل چاپ، پیاده‌سازی تمرین‌های REST API با Express.js و طراحی مدل‌های رابطه‌ای SQL.',
      en: 'Applying academic theory to concrete technical builds, including this bilingual static portfolio & printable CV, Express.js REST API practice, and SQL relational schemas.',
    },
    highlights: {
      fa: [
        'توسعه وب‌سایت‌های ریسپانسیو با پشتیبانی کامل از RTL فارسی و LTR انگلیسی',
        'تمرین ساخت سرویس‌های بک‌اند Node.js / Express.js و اتصال به SQLite',
        'مستندسازی شفاف سطح مهارت‌ها و تفکیک دانش نظری از تجربه عملی',
      ],
      en: [
        'Responsive bilingual RTL/LTR web development with clean accessibility',
        'Backend REST API structure practice using Node.js, Express.js, and SQLite',
        'Disciplined Git workflows and honest technical documentation',
      ],
    },
  },
  {
    id: 'future-path',
    order: '04',
    kind: 'future',
    title: {
      fa: 'فرصت‌های آتی حرفه‌ای و همکاری تیمی',
      en: 'Future Professional Experience & Team Collaboration',
    },
    institution: {
      fa: 'کارآموزی، موقعیت Junior Developer و پروژه‌های فریلنس',
      en: 'Internships, Junior Developer Roles & Freelance Projects',
    },
    unitOrField: {
      fa: 'آماده همکاری و یادگیری در محیط واقعی محصول',
      en: 'Ready to contribute in production engineering teams',
    },
    statusLabel: {
      fa: 'مرحله بعدی مسیر',
      en: 'Next Milestone',
    },
    description: {
      fa: 'هدف‌گذاری برای ورود به تیم‌های توسعه نرم‌افزار به عنوان کارآموز یا توسعه‌دهنده جونیور وب، و اجرای پروژه‌های استاندارد طراحی سایت برای کارفرمایان.',
      en: 'Actively preparing to join a software team as an intern or junior web developer while taking on scoped responsive website builds for clients.',
    },
    highlights: {
      fa: [
        'آمادگی برای همکاری حضوری در کرج/تهران یا به‌صورت دورکاری',
        'اشتیاق بالا برای یادگیری کدنویسی تیمی، Code Review و استانداردهای تولید',
      ],
      en: [
        'Available for remote collaboration or on-site roles in Karaj / Tehran',
        'Committed to clean code reviews, testing, and team-oriented engineering growth',
      ],
    },
  },
];
