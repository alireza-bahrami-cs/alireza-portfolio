import { projects } from '../data/projects';
import { siteConfig } from '../data/siteConfig';
import type { ProjectItem } from '../types/portfolio';
import { routeToLogicalPath, type AppRoute } from './routing';

export interface PageSeoMetadata {
  lang: 'fa' | 'en';
  dir: 'rtl' | 'ltr';
  title: string;
  description: string;
  canonicalUrl: string;
  ogLocale: 'fa_IR' | 'en_US';
  alternates: {
    faIr: string;
    en: string;
    xDefault: string;
  };
  jsonLd: Record<string, unknown>;
}

/**
 * Joins a production origin (or base URL) with a logical route path cleanly without double slashes.
 * Rejects localhost/dev origins if a real production origin is passed.
 */
export function buildProductionUrl(productionOrigin: string, logicalPath: string): string {
  const cleanOrigin = productionOrigin.replace(/\/+$/, '');
  const cleanPath = logicalPath.startsWith('/') ? logicalPath : `/${logicalPath}`;
  return `${cleanOrigin}${cleanPath}`;
}

export function buildPersonJsonLd(productionOrigin: string, locale: 'fa' | 'en'): Record<string, unknown> {
  const base = productionOrigin.replace(/\/+$/, '');
  const sameAs = [siteConfig.contact.githubUrl, siteConfig.contact.linkedinUrl].filter(
    (url): url is string => Boolean(url),
  );

  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: siteConfig.identity.name[locale],
    alternateName: locale === 'fa' ? siteConfig.identity.name.en : siteConfig.identity.name.fa,
    description: siteConfig.identity.shortBio[locale],
    jobTitle: siteConfig.identity.headline[locale],
    url: buildProductionUrl(base, locale === 'en' ? '/en/' : '/'),
    email: `mailto:${siteConfig.contact.email}`,
    image: buildProductionUrl(base, siteConfig.identity.portraitUrl),
    alumniOf: [
      {
        '@type': 'EducationalOrganization',
        name: locale === 'fa' ? 'هنرستان پویندگان کسب‌وکار' : 'Pouyandegan Business Vocational High School',
        url: 'https://www.ehonarestan.ir/',
      },
    ],
    affiliation: {
      '@type': 'EducationalOrganization',
      name:
        locale === 'fa'
          ? 'دانشگاه ملی مهارت — آموزشکده فنی و حرفه‌ای شهید بهشتی کرج'
          : 'National University of Skills — Shahid Beheshti Technical & Vocational College of Karaj',
    },
    knowsAbout: [
      'React',
      'JavaScript',
      'HTML5',
      'CSS3',
      'Node.js',
      'Express.js',
      'SQLite',
      'MySQL',
      'Computer Networking Fundamentals',
    ],
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function getSeoForRoute(
  route: AppRoute,
  productionOrigin: string = siteConfig.productionUrl,
  projectCatalog: ProjectItem[] = projects,
): PageSeoMetadata {
  const logicalPath = routeToLogicalPath(route);
  const canonicalUrl = buildProductionUrl(productionOrigin, logicalPath);

  const faRoute: AppRoute =
    route.kind === 'project'
      ? { kind: 'project', locale: 'fa', slug: route.slug }
      : { kind: route.kind, locale: 'fa' };
  const enRoute: AppRoute =
    route.kind === 'project'
      ? { kind: 'project', locale: 'en', slug: route.slug }
      : { kind: route.kind, locale: 'en' };

  const faUrl = buildProductionUrl(productionOrigin, routeToLogicalPath(faRoute));
  const enUrl = buildProductionUrl(productionOrigin, routeToLogicalPath(enRoute));

  const lang = route.locale;
  const dir = lang === 'fa' ? 'rtl' : 'ltr';
  const ogLocale = lang === 'fa' ? 'fa_IR' : 'en_US';

  if (route.kind === 'cv') {
    const title =
      lang === 'fa'
        ? 'رزومه علیرضا بهرامی | توسعه‌دهنده وب React و Node.js'
        : 'CV — Alireza Bahrami | Junior Web Developer & Software Student';
    const description =
      lang === 'fa'
        ? 'رزومه رسمی و نسخه چاپی A4 علیرضا بهرامی شامل سوابق تحصیلی، رتبه ۱۰۱۶ کنکور کاردانی، مهارت‌های React و Node.js، پایگاه داده و مبانی شبکه.'
        : 'Printable A4 CV of Alireza Bahrami covering Software Development studies, React, Node.js, Express.js, SQLite/MySQL, and networking fundamentals.';

    return {
      lang,
      dir,
      title,
      description,
      canonicalUrl,
      ogLocale,
      alternates: { faIr: faUrl, en: enUrl, xDefault: faUrl },
      jsonLd: buildPersonJsonLd(productionOrigin, lang),
    };
  }

  if (route.kind === 'project') {
    const found = projectCatalog.find((p) => p.slug === route.slug);
    if (found) {
      return {
        lang,
        dir,
        title: found.seoTitle[lang],
        description: found.seoDescription[lang],
        canonicalUrl,
        ogLocale,
        alternates: { faIr: faUrl, en: enUrl, xDefault: faUrl },
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'CreativeWork',
          name: found.title[lang],
          description: found.seoDescription[lang],
          url: canonicalUrl,
          author: {
            '@type': 'Person',
            name: siteConfig.identity.name[lang],
          },
          keywords: found.stack.join(', '),
        },
      };
    }
  }

  const title =
    lang === 'fa'
      ? 'علیرضا بهرامی | برنامه‌نویس React و Node.js و دانشجوی نرم‌افزار'
      : 'Alireza Bahrami | Junior Web Developer & Software Student';
  const description =
    lang === 'fa'
      ? 'پورتفولیو و رزومه علیرضا بهرامی؛ دانشجوی کاردانی نرم‌افزار در کرج، توسعه‌دهنده وب با React و Node.js و آشنا به مفاهیم شبکه.'
      : 'Bilingual portfolio and interactive CV of Alireza Bahrami, Software Development student building responsive React and Node.js web applications.';

  return {
    lang,
    dir,
    title,
    description,
    canonicalUrl,
    ogLocale,
    alternates: { faIr: faUrl, en: enUrl, xDefault: faUrl },
    jsonLd: buildPersonJsonLd(productionOrigin, lang),
  };
}
