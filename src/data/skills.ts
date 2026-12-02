import type { NetworkingTopic, SkillCategory } from '../types/portfolio';

/**
 * Centralized Technical Skills & Networking Knowledge.
 *
 * IMPORTANT RULES:
 * - Never use arbitrary percentages (e.g. 90% React).
 * - Allowed levels: 'familiar' | 'learning' | 'practical' | 'demonstrated'
 * - Set `published: false` to hide any topic Alireza has not yet confirmed.
 * - Network+ and CCNA entries represent knowledge of networking concepts,
 *   NOT possession of official CompTIA Network+ or Cisco CCNA certifications.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    title: {
      fa: 'توسعه فرانت‌اند',
      en: 'Frontend Development',
    },
    subtitle: {
      fa: 'ساخت رابط‌های کاربری واکنش‌گرا، ماژولار و دسترس‌پذیر در مرورگر',
      en: 'Building responsive, modular, and accessible browser interfaces',
    },
    items: [
      {
        id: 'react',
        name: { fa: 'React', en: 'React' },
        level: 'demonstrated',
        summary: {
          fa: 'طراحی رابط‌های کاربری کامپوننت‌محور، مدیریت state و props، فیلترینگ داده‌ها و ساختاردهی صفحات تعاملی.',
          en: 'Component-driven UI development, state and props management, interactive filtering, and modular views.',
        },
        evidence: {
          fa: 'پورتفولیوی دوزبانه و ابزار تعاملی مطالعه زیرشبکه',
          en: 'Bilingual portfolio & interactive IPv4 subnet workbench',
        },
        published: true,
      },
      {
        id: 'javascript',
        name: { fa: 'JavaScript', en: 'JavaScript' },
        level: 'practical',
        summary: {
          fa: 'برنامه‌نویسی ES6+، کار با DOM، رویدادها، توابع آرایه و منطق سمت کلاینت.',
          en: 'ES6+ syntax, DOM manipulation, event handling, array transformations, and client-side logic.',
        },
        evidence: {
          fa: 'توسعه منطق تعاملی صفحات وب و پروژه‌های React',
          en: 'Client-side application logic and React projects',
        },
        published: true,
      },
      {
        id: 'html5',
        name: { fa: 'HTML5', en: 'HTML5' },
        level: 'demonstrated',
        summary: {
          fa: 'نشانه گذاری معنایی (Semantic HTML)، ساختار صحیح هدینگ‌ها، دسترس‌پذیری و اصول سئو فنی.',
          en: 'Semantic document structure, heading hierarchy, accessibility attributes, and SEO markup.',
        },
        published: true,
      },
      {
        id: 'css3',
        name: { fa: 'CSS3', en: 'CSS3' },
        level: 'practical',
        summary: {
          fa: 'چیدمان با Flexbox و CSS Grid، استایل‌دهی چاپی (Print CSS)، پشتیبانی از RTL/LTR و متغیرهای CSS.',
          en: 'Flexbox and CSS Grid layouts, print stylesheets, RTL/LTR logical styling, and CSS custom properties.',
        },
        published: true,
      },
      {
        id: 'bootstrap',
        name: { fa: 'Bootstrap', en: 'Bootstrap' },
        level: 'practical',
        summary: {
          fa: 'پیاده‌سازی سریع صفحات واکنش‌گرا با سیستم شبکه‌بندی و کامپوننت‌های Bootstrap.',
          en: 'Rapid responsive page assembly using the Bootstrap grid system and UI utilities.',
        },
        published: true,
      },
      {
        id: 'rwd',
        name: { fa: 'طراحی وب واکنش‌گرا', en: 'Responsive Web Design' },
        level: 'demonstrated',
        summary: {
          fa: 'تطبیق چیدمان برای نمایشگرهای موبایل، تبلت و دسکتاپ بدون اسکرول افقی و هم‌پوشانی.',
          en: 'Adapting layouts cleanly across mobile, tablet, and desktop breakpoints without overflow.',
        },
        published: true,
      },
      {
        id: 'component-dev',
        name: { fa: 'توسعه کامپوننت‌محور', en: 'Component-Based Development' },
        level: 'demonstrated',
        summary: {
          fa: 'تفکیک رابط کاربری به قطعات قابل استفاده مجدد و جداسازی داده‌ها از لایه نمایش.',
          en: 'Decomposing interfaces into reusable modules and separating structured data from presentation.',
        },
        published: true,
      },
      {
        id: 'ui-impl',
        name: { fa: 'پیاده‌سازی رابط کاربری (UI)', en: 'UI Implementation' },
        level: 'practical',
        summary: {
          fa: 'تبدیل ساختار و طرح رابط کاربری به کد تمیز، خوانا و سازگار با حالت روشن و تاریک.',
          en: 'Translating interface specifications into clean, readable code with light and dark theme support.',
        },
        published: true,
      },
    ],
  },
  {
    id: 'backend',
    title: {
      fa: 'توسعه بک‌اند',
      en: 'Backend Development',
    },
    subtitle: {
      fa: 'ساختاردهی منطق سمت سرور و پیاده‌سازی مسیرهای REST API',
      en: 'Structuring server-side logic and RESTful API routes',
    },
    items: [
      {
        id: 'nodejs',
        name: { fa: 'Node.js', en: 'Node.js' },
        level: 'practical',
        summary: {
          fa: 'اجرای کدهای سمت سرور با جاوااسکریپت، مدیریت پکیج‌ها و کار با ماژول‌های محیط Node.',
          en: 'Server-side JavaScript runtime fundamentals, module organization, and package workflows.',
        },
        published: true,
      },
      {
        id: 'expressjs',
        name: { fa: 'Express.js', en: 'Express.js' },
        level: 'practical',
        summary: {
          fa: 'تعریف روت‌ها، میان‌افزارها (Middleware)، اعتبارسنجی ورودی‌ها و پاسخ‌دهی JSON.',
          en: 'Route handlers, middleware composition, request validation, and JSON error/response handling.',
        },
        evidence: {
          fa: 'پروژه تمرینی REST API مدیریت وظایف دانشجویی',
          en: 'Student Task Manager REST API practice project',
        },
        published: true,
      },
      {
        id: 'rest-api',
        name: { fa: 'مبانی REST API', en: 'REST API Fundamentals' },
        level: 'practical',
        summary: {
          fa: 'طراحی endpointهای استاندارد مبتنی بر متدهای HTTP، کدهای وضعیت و قراردادهای JSON.',
          en: 'Designing standard resource endpoints, HTTP methods, status codes, and JSON payloads.',
        },
        published: true,
      },
      {
        id: 'backend-arch',
        name: { fa: 'ساختار برنامه بک‌اند', en: 'Backend Application Structure' },
        level: 'learning',
        summary: {
          fa: 'تفکیک مسیرها، کنترلرها و لایه دسترسی به داده برای نگهداری بهتر کد سمت سرور.',
          en: 'Separating routes, handlers, and data-access layers for maintainable server applications.',
        },
        published: true,
      },
    ],
  },
  {
    id: 'databases',
    title: {
      fa: 'پایگاه‌های داده',
      en: 'Databases',
    },
    subtitle: {
      fa: 'طراحی جداول رابطه‌ای، کوئری‌نویسی SQL و اتصال به برنامه وب',
      en: 'Relational table modeling, SQL queries, and application integration',
    },
    items: [
      {
        id: 'sqlite',
        name: { fa: 'SQLite', en: 'SQLite' },
        level: 'practical',
        summary: {
          fa: 'استفاده از پایگاه‌داده سبک و فایل‌محور برای پروژه‌های تمرینی و سرویس‌های Node.js.',
          en: 'File-based relational storage for academic practice projects and lightweight Node.js APIs.',
        },
        published: true,
      },
      {
        id: 'mysql',
        name: { fa: 'MySQL', en: 'MySQL' },
        level: 'practical',
        summary: {
          fa: 'ساخت جداول، تعریف کلیدهای اصلی و خارجی و نوشتن دستورات SQL در محیط MySQL.',
          en: 'Schema creation, primary/foreign key constraints, and SQL querying in MySQL.',
        },
        published: true,
      },
      {
        id: 'relational-fundamentals',
        name: { fa: 'مبانی پایگاه داده رابطه‌ای', en: 'Relational Database Fundamentals' },
        level: 'practical',
        summary: {
          fa: 'درک روابط یک‌به‌چند و چندبه‌چند، نرمال‌سازی پایه و یکپارچگی ارجاعی داده‌ها.',
          en: 'Understanding one-to-many / many-to-many relationships, basic normalization, and referential integrity.',
        },
        published: true,
      },
      {
        id: 'sql-queries',
        name: { fa: 'کوئری‌های SQL', en: 'SQL Queries' },
        level: 'practical',
        summary: {
          fa: 'کار با دستورات SELECT، JOIN، GROUP BY، INSERT، UPDATE و DELETE.',
          en: 'Authoring SELECT, JOIN, filtering, aggregation, and CRUD statements.',
        },
        published: true,
      },
      {
        id: 'db-integration',
        name: { fa: 'اتصال پایگاه داده به برنامه', en: 'Database Integration' },
        level: 'learning',
        summary: {
          fa: 'اتصال سرویس‌های Express.js به پایگاه‌داده با کوئری‌های پارامتری ایمن.',
          en: 'Connecting Express.js route handlers to relational databases using parameterized queries.',
        },
        published: true,
      },
    ],
  },
  {
    id: 'tools',
    title: {
      fa: 'ابزارهای توسعه',
      en: 'Development Tools',
    },
    subtitle: {
      fa: 'ابزارهای روزمره کدنویسی، کنترل نسخه و بررسی خطا',
      en: 'Daily workflow tools for coding, version control, and debugging',
    },
    items: [
      {
        id: 'git',
        name: { fa: 'Git', en: 'Git' },
        level: 'practical',
        summary: {
          fa: 'مدیریت تاریخچه تغییرات، شاخه‌بندی (Branching)، Merge و ثبت کامیت‌های منظم.',
          en: 'Version control, branching, committing, and managing repository history.',
        },
        published: true,
      },
      {
        id: 'github',
        name: { fa: 'GitHub', en: 'GitHub' },
        level: 'practical',
        summary: {
          fa: 'میزبانی مخازن کد، مستندسازی با README و انتشار سایت‌های ایستا با GitHub Pages و Actions.',
          en: 'Repository hosting, README documentation, and static deployment via GitHub Pages & Actions.',
        },
        published: true,
      },
      {
        id: 'vscode',
        name: { fa: 'VS Code', en: 'VS Code' },
        level: 'demonstrated',
        summary: {
          fa: 'محیط توسعه اصلی برای نوشتن کدهای فرانت‌اند و بک‌اند همراه با دیباگ و ترمینال یکپارچه.',
          en: 'Primary code editor with integrated terminal, linting extensions, and debugging workflow.',
        },
        published: true,
      },
      {
        id: 'devtools',
        name: { fa: 'Browser Developer Tools', en: 'Browser Developer Tools' },
        level: 'practical',
        summary: {
          fa: 'بررسی DOM و استایل‌ها، مانیتورینگ درخواست‌های شبکه (Network) و خطایابی کنسول.',
          en: 'DOM/CSS inspection, responsive viewport testing, Network tab analysis, and Console debugging.',
        },
        published: true,
      },
      {
        id: 'npm',
        name: { fa: 'npm', en: 'npm' },
        level: 'practical',
        summary: {
          fa: 'مدیریت وابستگی‌ها، اسکریپت‌های build و اجرای ابزارهای توسعه جاوااسکریپت.',
          en: 'Managing project dependencies, build scripts, and JavaScript tooling packages.',
        },
        published: true,
      },
    ],
  },
];

/**
 * Dedicated Networking Knowledge section based on Network+ and CCNA study material.
 * Only published topics are rendered publicly; edit `published` and `level` freely.
 */
export const networkingTopics: NetworkingTopic[] = [
  {
    id: 'osi-model',
    name: { fa: 'مدل مرجع OSI', en: 'OSI Model' },
    track: 'Network+ & CCNA',
    level: 'practical',
    summary: {
      fa: 'درک ساختار ۷ لایه مدل OSI، وظایف هر لایه، کپسوله‌سازی (Encapsulation) و عیب‌یابی لایه‌به‌لایه.',
      en: 'Understanding the 7-layer OSI architecture, protocol data units, encapsulation, and layered troubleshooting.',
    },
    concepts: {
      fa: ['لایه فیزیکی تا کاربرد', 'کپسوله‌سازی داده (PDU)', 'ارتباط بین لایه‌ها'],
      en: ['Layers 1–7 responsibilities', 'Data encapsulation (Frame / Packet / Segment)', 'Layer-by-layer isolation'],
    },
    published: true,
  },
  {
    id: 'tcp-ip-model',
    name: { fa: 'مدل TCP/IP و پروتکل‌ها', en: 'TCP/IP Model' },
    track: 'Network+ & CCNA',
    level: 'practical',
    summary: {
      fa: 'مقایسه مدل TCP/IP با OSI، تفاوت ارتباطات TCP و UDP و نقش پروتکل‌های کلیدی مانند ARP، DNS و DHCP.',
      en: 'Mapping TCP/IP layers to OSI, TCP vs. UDP transport behavior, and core protocols like ARP, DNS, and DHCP.',
    },
    concepts: {
      fa: ['Three-Way Handshake در TCP', 'پورت‌های متداول شبکه', 'DNS، DHCP و ARP'],
      en: ['TCP 3-way handshake', 'Common service ports', 'ARP, DNS & DHCP basics'],
    },
    published: true,
  },
  {
    id: 'ipv4-addressing',
    name: { fa: 'آدرس‌دهی IPv4', en: 'IPv4 Addressing' },
    track: 'Network+ & CCNA',
    level: 'practical',
    summary: {
      fa: 'ساختار باینری و دسیمال IPv4، آدرس‌های خصوصی و عمومی، Subnet Mask و آدرس‌های شبکه و Broadcast.',
      en: 'Binary and dotted-decimal IPv4 structure, public vs. private RFC 1918 ranges, network & broadcast IDs.',
    },
    concepts: {
      fa: ['تبدیل باینری و دسیمال', 'رنج‌های Private و Loopback', 'Default Gateway'],
      en: ['Binary-to-decimal conversion', 'Private vs. public IPv4 ranges', 'Default Gateway role'],
    },
    published: true,
  },
  {
    id: 'subnetting',
    name: { fa: 'زیرشبکه‌بندی (Subnetting)', en: 'Subnetting' },
    track: 'CCNA',
    level: 'practical',
    summary: {
      fa: 'محاسبه CIDR، تقسیم‌بندی شبکه‌ها متناسب با تعداد میزبان و تعیین رنج IP معتبر در هر زیرشبکه.',
      en: 'CIDR notation calculations, determining usable host ranges, subnet masks, and VLSM fundamentals.',
    },
    concepts: {
      fa: ['نمادگذاری CIDR (/24 تا /30)', 'تعداد میزبان‌های قابل استفاده', 'تقسیم شبکه با VLSM پایه'],
      en: ['CIDR prefix calculations', 'Usable host range calculation', 'Introductory VLSM planning'],
    },
    published: true,
  },
  {
    id: 'ethernet',
    name: { fa: 'اترنت و لایه پیوند داده', en: 'Ethernet' },
    track: 'Network+ & CCNA',
    level: 'familiar',
    summary: {
      fa: 'ساختار فریم اترنت، آدرس‌دهی MAC، استانداردهای کابل‌کشی و عملکرد سوئیچ در لایه ۲.',
      en: 'Ethernet frame structure, MAC addressing, twisted-pair/fiber standards, and Layer 2 switching behavior.',
    },
    concepts: {
      fa: ['آدرس MAC و OUI', 'فریم اترنت', 'Full-Duplex و CSMA/CD'],
      en: ['MAC address format', 'Ethernet frame fields', 'Half vs. Full-Duplex operation'],
    },
    published: true,
  },
  {
    id: 'switching-fundamentals',
    name: { fa: 'مبانی سوئیچینگ', en: 'Switching Fundamentals' },
    track: 'CCNA',
    level: 'learning',
    summary: {
      fa: 'نحوه یادگیری آدرس‌های MAC در جدول CAM، ارسال فریم و تفکیک دامنه‌های برخورد و Broadcast.',
      en: 'How Layer 2 switches learn MAC addresses, build MAC tables, forward frames, and segment collision domains.',
    },
    concepts: {
      fa: ['جدول MAC Address', 'Collision Domain در برابر Broadcast Domain', 'ارسال Unicast و Flooding'],
      en: ['MAC table learning & aging', 'Collision vs. broadcast domains', 'Forwarding vs. flooding'],
    },
    published: true,
  },
  {
    id: 'vlan-fundamentals',
    name: { fa: 'مبانی VLAN', en: 'VLAN Fundamentals' },
    track: 'CCNA',
    level: 'learning',
    summary: {
      fa: 'جداسازی منطقی شبکه‌های محلی با VLAN، مفهوم پورت‌های Access و Trunk و تگ‌گذاری 802.1Q.',
      en: 'Logical segmentation with VLANs, Access vs. Trunk ports, and IEEE 802.1Q frame tagging concepts.',
    },
    concepts: {
      fa: ['جداسازی Broadcast Domain', 'پورت Access و Trunk', 'استاندارد 802.1Q'],
      en: ['Broadcast segmentation', 'Access vs. Trunk links', '802.1Q tagging'],
    },
    published: true,
  },
  {
    id: 'routing-fundamentals',
    name: { fa: 'مبانی مسیریابی (Routing)', en: 'Routing Fundamentals' },
    track: 'CCNA',
    level: 'learning',
    summary: {
      fa: 'عملکرد جدول مسیریابی روتر، مسیرهای مستقیم و استاتیک و نحوه هدایت بسته‌ها بین شبکه‌های مختلف.',
      en: 'How routers read routing tables, evaluate longest prefix match, and forward packets across subnets.',
    },
    concepts: {
      fa: ['Routing Table و Longest Prefix Match', 'Static Routing پایه', 'مسیریابی بین VLANها (مفهومی)'],
      en: ['Routing table lookup', 'Connected & static routes', 'Inter-network packet forwarding'],
    },
    published: true,
  },
  {
    id: 'network-devices',
    name: { fa: 'تجهیزات شبکه', en: 'Network Devices' },
    track: 'Network+',
    level: 'familiar',
    summary: {
      fa: 'شناخت نقش روتر، سوئیچ لایه ۲ و ۳، اکسس پوینت، فایروال و تجهیزات زیرساختی شبکه.',
      en: 'Understanding the operational roles of routers, Layer 2/3 switches, access points, modems, and firewalls.',
    },
    concepts: {
      fa: ['روتر و سوئیچ', 'اکسس پوینت بی‌سیم', 'فایروال و گیت‌وی'],
      en: ['Switches & routers', 'Wireless access points', 'Firewalls & gateways'],
    },
    published: true,
  },
  {
    id: 'network-troubleshooting',
    name: { fa: 'عیب‌یابی پایه شبکه', en: 'Network Troubleshooting' },
    track: 'Network+ & CCNA',
    level: 'practical',
    summary: {
      fa: 'استفاده از ابزارهای خط فرمان مانند ping، tracert/traceroute، ipconfig/ip و nslookup برای بررسی اتصال.',
      en: 'Using command-line diagnostic tools such as ping, traceroute, ipconfig/ifconfig, and nslookup to isolate connectivity issues.',
    },
    concepts: {
      fa: ['بررسی اتصال با ping و traceroute', 'تست DNS با nslookup', 'عیب‌یابی گام‌به‌گام پایین به بالا'],
      en: ['ping & traceroute diagnostics', 'nslookup DNS checks', 'Bottom-up troubleshooting workflow'],
    },
    published: true,
  },
  {
    id: 'network-security-fundamentals',
    name: { fa: 'مبانی امنیت شبکه', en: 'Network Security Fundamentals' },
    track: 'Network+',
    level: 'familiar',
    summary: {
      fa: 'آشنایی با مفاهیم پایه فایروال، لیست‌های کنترل دسترسی (ACL)، رمزنگاری ترافیک و تهدیدات رایج شبکه.',
      en: 'Introductory awareness of firewalls, Access Control Lists (ACLs), encrypted transport (HTTPS/SSH), and common network threats.',
    },
    concepts: {
      fa: ['مفهوم ACL و فیلترینگ پورت', 'تفاوت HTTP و HTTPS / Telnet و SSH', 'مبانی کنترل دسترسی'],
      en: ['Firewall & ACL concepts', 'Encrypted vs. plaintext protocols', 'Least-privilege basics'],
    },
    published: true,
  },
];
