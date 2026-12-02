import { useEffect } from 'react';
import { getSeoForRoute } from '../utils/seo';
import type { AppRoute } from '../utils/routing';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = content;
}

function upsertLink(rel: string, href: string, hreflang?: string) {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.head.querySelector(selector) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.rel = rel;
    if (hreflang) {
      el.hreflang = hreflang;
    }
    document.head.appendChild(el);
  }
  el.href = href;
}

interface SeoHeadSyncProps {
  route: AppRoute;
}

export function SeoHeadSync({ route }: SeoHeadSyncProps) {
  useEffect(() => {
    const seo = getSeoForRoute(route);

    document.documentElement.lang = seo.lang;
    document.documentElement.dir = seo.dir;
    document.title = seo.title;

    upsertMeta('name', 'description', seo.description);
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:title', seo.title);
    upsertMeta('property', 'og:description', seo.description);
    upsertMeta('property', 'og:url', seo.canonicalUrl);
    upsertMeta('property', 'og:locale', seo.ogLocale);
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', seo.title);
    upsertMeta('name', 'twitter:description', seo.description);

    upsertLink('canonical', seo.canonicalUrl);
    upsertLink('alternate', seo.alternates.faIr, 'fa-IR');
    upsertLink('alternate', seo.alternates.en, 'en');
    upsertLink('alternate', seo.alternates.xDefault, 'x-default');

    let ldScript = document.head.querySelector(
      'script[data-portfolio-jsonld="true"]',
    ) as HTMLScriptElement | null;
    if (!ldScript) {
      ldScript = document.createElement('script');
      ldScript.type = 'application/ld+json';
      ldScript.setAttribute('data-portfolio-jsonld', 'true');
      document.head.appendChild(ldScript);
    }
    ldScript.textContent = JSON.stringify(seo.jsonLd);
  }, [route]);

  return null;
}
