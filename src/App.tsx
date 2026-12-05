import { useCallback, useEffect, useRef, useState } from 'react';
import { Footer } from './components/Footer';
import { Lightbox } from './components/Lightbox';
import { Navbar } from './components/Navbar';
import { LightboxImage, PAGE_SEO, PageRoute } from './data/brandData';
import { useCinematicMotion } from './hooks/useCinematicMotion';
import { HomePage } from './pages/HomePage';
import { MediaContactPage } from './pages/MediaContactPage';
import { PlumbingPage } from './pages/PlumbingPage';
import { StoryPage } from './pages/StoryPage';

function parseRoute(pathname: string): PageRoute {
  if (pathname === '/my-story') return '/my-story';
  if (pathname === '/plumbing') return '/plumbing';
  if (pathname === '/media') return '/media';
  return '/';
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() =>
    parseRoute(window.location.pathname),
  );
  const [plumbingFilter, setPlumbingFilter] = useState<string | undefined>(() => {
    const hash = window.location.hash.replace('#', '');
    return hash || undefined;
  });
  const [lightboxState, setLightboxState] = useState<{
    image: LightboxImage;
    gallery?: LightboxImage[];
  } | null>(null);
  const mainRef = useRef<HTMLElement | null>(null);

  useCinematicMotion(mainRef, [route]);

  useEffect(() => {
    const meta = PAGE_SEO[route];
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', meta.title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', meta.description);
  }, [route]);

  useEffect(() => {
    const onPopState = () => {
      const next = parseRoute(window.location.pathname);
      setRoute(next);
      const hash = window.location.hash.replace('#', '');
      setPlumbingFilter(hash || undefined);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((targetRoute: PageRoute, extra?: string) => {
    const nextHash = extra && extra !== 'all' ? `#${extra}` : '';
    const nextUrl = `${targetRoute}${nextHash}`;
    if (window.location.pathname + window.location.hash !== nextUrl) {
      window.history.pushState({}, '', nextUrl);
    }

    setRoute(targetRoute);
    if (targetRoute === '/plumbing') {
      setPlumbingFilter(extra || 'all');
    }

    if (extra === 'contact' && targetRoute === '/media') {
      window.setTimeout(() => {
        const el = document.getElementById('contact');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const openLightbox = useCallback(
    (image: LightboxImage, gallery?: LightboxImage[]) => {
      setLightboxState({ image, gallery });
    },
    [],
  );

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#293B4A]">
      <Navbar currentRoute={route} onNavigate={navigate} />

      <main ref={mainRef} className="flex-1">
        {route === '/' && (
          <HomePage onNavigate={navigate} onOpenLightbox={openLightbox} />
        )}
        {route === '/my-story' && (
          <StoryPage onNavigate={navigate} onOpenLightbox={openLightbox} />
        )}
        {route === '/plumbing' && (
          <PlumbingPage
            initialCategory={plumbingFilter}
            onNavigate={navigate}
            onOpenLightbox={openLightbox}
          />
        )}
        {route === '/media' && (
          <MediaContactPage onOpenLightbox={openLightbox} />
        )}
      </main>

      <Footer onNavigate={navigate} />
      <Lightbox
        image={lightboxState?.image ?? null}
        gallery={lightboxState?.gallery}
        onSelectImage={(image) =>
          setLightboxState((prev) => (prev ? { ...prev, image } : { image }))
        }
        onClose={() => setLightboxState(null)}
      />
    </div>
  );
}
