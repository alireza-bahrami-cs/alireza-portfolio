import { Suspense, lazy, useCallback, useEffect, useMemo, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CertificatesSection } from './components/CertificatesSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { NetworkingSection } from './components/NetworkingSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SeoHeadSync } from './components/SeoHeadSync';
import { SkillsSection } from './components/SkillsSection';
import { TimelineSection } from './components/TimelineSection';

const CVPage = lazy(() =>
  import('./components/CVPage').then((mod) => ({ default: mod.CVPage })),
);
const ProjectDetailView = lazy(() =>
  import('./components/ProjectDetailView').then((mod) => ({
    default: mod.ProjectDetailView,
  })),
);
import { projects } from './data/projects';
import { useScrollProgressAndSection } from './hooks/useScrollExperience';
import { parseRoute, withBasePath, type AppRoute } from './utils/routing';

function getInitialTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') {
    return 'light';
  }
  const stored = window.localStorage.getItem('portfolio-theme');
  if (stored === 'dark' || stored === 'light') {
    return stored;
  }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export default function App() {
  const base = import.meta.env.BASE_URL || '/';
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/',
  );
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);
  const [highlightedCertificateId, setHighlightedCertificateId] = useState<string | null>(null);

  const route: AppRoute = useMemo(() => parseRoute(pathname, base), [pathname, base]);
  const locale = route.locale;
  const { progress, activeSection } = useScrollProgressAndSection(route.kind === 'home');

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [theme]);

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((targetHref: string) => {
    const [rawPath, hashPart] = targetHref.split('#');
    const nextPath = rawPath || window.location.pathname;
    const nextUrl = hashPart ? `${nextPath}#${hashPart}` : nextPath;

    window.history.pushState({}, '', nextUrl);
    setPathname(nextPath);

    if (hashPart) {
      requestAnimationFrame(() => {
        const target = document.getElementById(hashPart);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const handleInspectCertificate = useCallback(
    (certificateId: string) => {
      const certsTarget = withBasePath(
        locale === 'en' ? '/en/#certificates' : '/#certificates',
        base,
      );
      navigate(certsTarget);
      setHighlightedCertificateId(certificateId);
    },
    [base, locale, navigate],
  );

  const clearHighlight = useCallback(() => {
    setHighlightedCertificateId(null);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const activeProject = useMemo(() => {
    if (route.kind !== 'project') {
      return null;
    }
    return projects.find((item) => item.slug === route.slug) ?? null;
  }, [route]);

  return (
    <div dir={locale === 'fa' ? 'rtl' : 'ltr'} className="min-h-screen flex flex-col">
      <SeoHeadSync route={route} />

      <Header
        locale={locale}
        route={route}
        theme={theme}
        scrollProgress={progress}
        activeSection={activeSection}
        onToggleTheme={toggleTheme}
        onNavigate={navigate}
      />

      <main id="main-content" className="flex-1">
        {route.kind === 'cv' ? (
          <Suspense
            fallback={
              <div className="mx-auto max-w-4xl px-4 py-16 text-sm text-zinc-500">
                {locale === 'fa' ? 'در حال بارگذاری رزومه...' : 'Loading CV...'}
              </div>
            }
          >
            <CVPage locale={locale} onNavigate={navigate} />
          </Suspense>
        ) : route.kind === 'project' && activeProject ? (
          <Suspense
            fallback={
              <div className="mx-auto max-w-4xl px-4 py-16 text-sm text-zinc-500">
                {locale === 'fa' ? 'در حال بارگذاری جزئیات پروژه...' : 'Loading project details...'}
              </div>
            }
          >
            <ProjectDetailView
              locale={locale}
              project={activeProject}
              onNavigate={navigate}
            />
          </Suspense>
        ) : (
          <>
            <HeroSection locale={locale} onNavigate={navigate} />
            <AboutSection
              locale={locale}
              onInspectCertificate={handleInspectCertificate}
            />
            <TimelineSection locale={locale} />
            <SkillsSection locale={locale} />
            <NetworkingSection locale={locale} />
            <ProjectsSection locale={locale} onNavigate={navigate} />
            <CertificatesSection
              locale={locale}
              highlightedId={highlightedCertificateId}
              onClearHighlight={clearHighlight}
            />
            <ContactSection locale={locale} onNavigate={navigate} />
          </>
        )}
      </main>

      <Footer locale={locale} onNavigate={navigate} />
    </div>
  );
}
