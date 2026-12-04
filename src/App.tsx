import React, { useEffect, useRef, useState } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import { AuthProvider } from './context/AuthContext';
import { HeritageDataProvider, useHeritageData } from './context/HeritageDataContext';
import { GENERATED_ASSETS } from './data/ogumeData';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { DocumentariesPage } from './pages/DocumentariesPage';
import { EditorialPage } from './pages/EditorialPages';
import { HomePage } from './pages/HomePage';
import { MemoryProjectPage } from './pages/MemoryProjectPage';
import { MuseumArchivesPage } from './pages/MuseumArchivesPage';
import { VillagesPage } from './pages/VillagesPage';

const ROUTE_SEO: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Ogume — The Living Heritage of a People | Delta State, Nigeria',
    description:
      'Explore the history, seven villages, Nduku and Ikenge festivals, Ukele music, digital museum, and living cultural archive of Ogume, Ndokwa West, Delta State.',
  },
  '/history': {
    title: 'History of Ogume | Ogume Digital Heritage',
    description:
      'Documented regional history, oral traditions, and chronological timeline of Ogume in Ndokwa West LGA, Delta State.',
  },
  '/origins': {
    title: 'Origins & Ancestral Heritage | Ogume Digital Heritage',
    description:
      'Ancestral settlement scholarship, Ukwuani linguistic affinities, and oral history ethics of Ogume.',
  },
  '/villages': {
    title: 'The Seven Villages of Ogume | Ogume Digital Heritage',
    description:
      'Interactive map and dossiers for Ogbe-Ogume, Ogbagu, Ogbe-Ole, Utue, Igbe, Obodo-Ugwa, and Umuchime.',
  },
  '/culture': {
    title: 'Culture and Traditions | Ogume Digital Heritage',
    description:
      'Explore kola nut hospitality, age-grade solidarity, civic customs, and seasonal calendars of Ogume.',
  },
  '/nduku-festival': {
    title: 'Nduku Festival | Ogume Digital Heritage',
    description:
      'Annual new yam and harvest thanksgiving celebration across the seven villages of Ogume.',
  },
  '/ikenge-festival': {
    title: 'Ikenge Festival | Ogume Digital Heritage',
    description:
      'Civic renewal, traditional pageantry, and cultural heritage of the Ikenge festival in Ogume.',
  },
  '/ukele-music': {
    title: 'Ukele Music & Egu Ukele | Ogume Digital Heritage',
    description:
      'Traditional slit-gong percussion, oral poetry, and Egu Ukele musical heritage of Ogume.',
  },
  '/dance-masquerades': {
    title: 'Traditional Dance & Masquerades | Ogume Digital Heritage',
    description:
      'Choreography, cultural dance traditions, and respectful stewardship of masquerade heritage in Ogume.',
  },
  '/leadership': {
    title: 'Traditional Institutions & Leadership | Ogume Digital Heritage',
    description:
      'Okpala-Uku governance, council of elders, women’s assemblies, and community leadership structures.',
  },
  '/people': {
    title: 'Ogume People & Personalities | Ogume Digital Heritage',
    description:
      'Directory of custodians, educators, cultural leaders, and community pioneers of Ogume.',
  },
  '/cuisine': {
    title: 'Traditional Food & Cuisine | Ogume Digital Heritage',
    description:
      'Directory of Ukwuani dishes including Ofe Akwu (Banga), pounded yam, Ofe Nsalla, and kola nut rituals.',
  },
  '/language': {
    title: 'Ukwuani Language & Expressions | Ogume Digital Heritage',
    description:
      'Interactive Ukwuani greetings, proverbs, phonetic transcriptions, and spoken pronunciation guide.',
  },
  '/gallery': {
    title: 'Historical Gallery | Ogume Digital Heritage Museum',
    description:
      'Visual plates, archival comparisons, and photographic exhibits dedicated to Ogume.',
  },
  '/documentaries': {
    title: 'Video Documentaries | Ogume Documentary Cinema',
    description:
      'Full-screen screenings of elder testimonies, festival films, and Ukele cultural performances.',
  },
  '/archives': {
    title: 'Heritage & Digital Archives | Ogume Digital Heritage Museum',
    description:
      'Searchable digital museum catalog and International Media & Rights Inventory for Ogume.',
  },
  '/memory-project': {
    title: 'The Ogume Digital Memory Project | Contribute Family Archives',
    description:
      'Submit verified family photographs, elder interviews, traditional songs, and village histories to preserve Ogume’s story.',
  },
  '/visit': {
    title: 'Visit Ogume | Ndokwa West, Delta State',
    description:
      'Travel orientation, festival calendar, and visitor etiquette for Ogume, Delta State, Nigeria.',
  },
  '/diaspora': {
    title: 'Ogume Diaspora | Global Community Network',
    description:
      'Connecting Ogume indigenes around the world to cultural preservation and community development.',
  },
  '/news': {
    title: 'Community News & Events | Ogume Digital Heritage',
    description:
      'Official cultural notices, festival updates, and archival milestones from Ogume.',
  },
  '/contact': {
    title: 'Contact & Contribute | Ogume Digital Heritage',
    description:
      'Reach the curatorial desk, submit elder corrections, or collaborate on Ogume heritage preservation.',
  },
  '/admin': {
    title: 'Administrator & Curatorial CMS | Ogume Digital Heritage',
    description: 'Role-based content management and archival verification workspace.',
  },
};

function normalizeRoute(pathname: string): string {
  const clean = pathname.replace(/\/+$/, '') || '/';
  return clean;
}

const AppShell: React.FC = () => {
  const { siteConfig } = useHeritageData();
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizeRoute(window.location.pathname),
  );
  const bgVideoRef = useRef<HTMLVideoElement | null>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!mq) return;
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const el = bgVideoRef.current;
    if (!el || prefersReducedMotion || videoFailed) return;
    el.muted = true;
    const playPromise = el.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        setVideoReady(false);
      });
    }
  }, [prefersReducedMotion, videoFailed]);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizeRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const seo =
      ROUTE_SEO[currentPath] ||
      (currentPath.startsWith('/villages/')
        ? {
            title: `${currentPath.replace('/villages/', '').toUpperCase()} Profile | Ogume Seven Villages`,
            description:
              'Verified quarter history, traditional institutions, landmarks, and community memories from Ogume, Delta State.',
          }
        : {
            title: siteConfig.seoTitle,
            description: siteConfig.seoDescription,
          });

    document.title = currentPath === '/' ? siteConfig.seoTitle : seo.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute(
        'content',
        currentPath === '/' ? siteConfig.seoDescription : seo.description,
      );
    }
  }, [currentPath, siteConfig.seoTitle, siteConfig.seoDescription]);

  const navigate = (path: string) => {
    const target = normalizeRoute(path);
    if (target !== currentPath) {
      window.history.pushState({}, '', target);
      setCurrentPath(target);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderRoute = () => {
    if (currentPath === '/') {
      return <HomePage onNavigate={navigate} />;
    }
    if (currentPath === '/villages') {
      return <VillagesPage onNavigate={navigate} />;
    }
    if (currentPath.startsWith('/villages/')) {
      const slug = currentPath.replace('/villages/', '');
      return <VillagesPage slug={slug} onNavigate={navigate} />;
    }
    if (currentPath === '/gallery') {
      return <MuseumArchivesPage mode="gallery" onNavigate={navigate} />;
    }
    if (currentPath === '/archives') {
      return <MuseumArchivesPage mode="archives" onNavigate={navigate} />;
    }
    if (currentPath === '/documentaries') {
      return <DocumentariesPage onNavigate={navigate} />;
    }
    if (currentPath === '/memory-project') {
      return <MemoryProjectPage onNavigate={navigate} />;
    }
    if (currentPath === '/admin') {
      return <AdminDashboardPage onNavigate={navigate} />;
    }
    if (
      [
        '/history',
        '/origins',
        '/culture',
        '/nduku-festival',
        '/ikenge-festival',
        '/ukele-music',
        '/dance-masquerades',
        '/leadership',
        '/people',
        '/cuisine',
        '/language',
        '/visit',
        '/diaspora',
        '/news',
        '/contact',
      ].includes(currentPath)
    ) {
      return <EditorialPage route={currentPath} onNavigate={navigate} />;
    }

    return <HomePage onNavigate={navigate} />;
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-[#121210] text-[#171614]">
      {/* Fixed Global Heritage Video + Backup Image Background (Applies to all pages except Footer) */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <img
          src={GENERATED_ASSETS.heroLandscape}
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
        {!prefersReducedMotion && !videoFailed && (
          <video
            ref={bgVideoRef}
            src={GENERATED_ASSETS.heroVideoUrl}
            poster={GENERATED_ASSETS.heroLandscape}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            onPlaying={() => setVideoReady(true)}
            onError={() => {
              setVideoReady(false);
              setVideoFailed(true);
            }}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
              videoReady ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-[#121210]/45 via-[#121210]/50 to-[#121210]/70" />
      </div>

      <div className="relative z-10 flex-1 flex flex-col">
        <SiteHeader
          currentPath={currentPath}
          onNavigate={navigate}
          transparentOverHero={currentPath === '/'}
        />
        <main className="flex-1">{renderRoute()}</main>
      </div>

      <SiteFooter onNavigate={navigate} />
    </div>
  );
};

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <HeritageDataProvider>
          <AppShell />
        </HeritageDataProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}
