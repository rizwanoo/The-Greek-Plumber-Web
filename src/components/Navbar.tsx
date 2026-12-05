import { useState, useEffect, useRef } from 'react';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { BRAND_INFO, PageRoute } from '../data/brandData';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, hashOrCategory?: string) => void;
}

const WORK_SUBMENU = [
  { label: 'Copper & Pipework', category: 'copper' },
  { label: 'Water Heating & Flow', category: 'water-heating' },
  { label: 'Mains, DWV & Fixtures', category: 'mains-commercial' },
  { label: 'Tools & UPC Code', category: 'tools-code' },
];

export function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 36);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const openDropdown = () => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setDropdownOpen(true);
  };

  const scheduleCloseDropdown = () => {
    closeTimeoutRef.current = window.setTimeout(() => {
      setDropdownOpen(false);
    }, 170);
  };

  const handleNav = (route: PageRoute, extra?: string) => {
    setDropdownOpen(false);
    setMobileOpen(false);
    onNavigate(route, extra);
  };

  const navLinkClass = (active: boolean) =>
    `relative py-2 text-[13px] font-bold tracking-[0.11em] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#176DB0] ${
      active
        ? 'text-[#075078] after:scale-x-100'
        : 'text-[#075078] hover:text-[#176DB0] after:scale-x-0 hover:after:scale-x-100'
    } after:content-[""] after:absolute after:left-0 after:bottom-0.5 after:w-full after:h-[2px] after:bg-[#176DB0] after:origin-left after:transition-transform after:duration-200`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-lg border-b border-[#075078]/10 shadow-[0_8px_32px_rgba(7,80,120,0.08)] py-2.5'
          : 'bg-transparent py-4'
      }`}
    >
      {/* Subtle scroll progress bar when scrolled */}
      {scrolled && (
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-[#31C7CE] via-[#176DB0] to-[#075078] transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      )}

      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-4 sm:gap-6">
        {/* Zone 1: Noticeably LARGE Original Logo */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNav('/');
          }}
          aria-label="The Greek Plumber — Dimitrios Gkasialis Home"
          className="inline-flex items-center gap-3.5 shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#176DB0]"
        >
          <img
            src={BRAND_INFO.logoPath}
            alt="The Greek Plumber original emblem"
            className={`object-contain rounded-full transition-all duration-300 group-hover:scale-[1.03] drop-shadow-[0_6px_18px_rgba(7,80,120,0.28)] ${
              scrolled ? 'h-14 w-14 md:h-16 md:w-16' : 'h-16 w-16 md:h-20 md:w-20'
            }`}
            referrerPolicy="no-referrer"
          />
          <span
            className={`hidden xl:inline-block font-display font-extrabold tracking-tight text-[#075078] whitespace-nowrap shrink-0 transition-all duration-300 ${
              scrolled
                ? 'text-lg'
                : 'text-xl [text-shadow:0_1px_14px_rgba(255,255,255,0.98),0_0_4px_rgba(255,255,255,0.95)]'
            }`}
          >
            THE GREEK PLUMBER
          </span>
        </a>

        {/* Zone 2: Horizontal Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className={`hidden lg:flex items-center gap-7 xl:gap-8 ${
            !scrolled
              ? '[text-shadow:0_1px_14px_rgba(255,255,255,0.98),0_0_4px_rgba(255,255,255,0.95)]'
              : ''
          }`}
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/');
            }}
            className={navLinkClass(currentRoute === '/')}
          >
            HOME
          </a>
          <a
            href="/my-story"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/my-story');
            }}
            className={navLinkClass(currentRoute === '/my-story')}
          >
            MY STORY
          </a>
          <a
            href="/plumbing"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/plumbing');
            }}
            className={navLinkClass(currentRoute === '/plumbing')}
          >
            PLUMBING
          </a>

          {/* Dropdown Menu that remains open cleanly when moving mouse into submenu */}
          <div
            className="relative"
            onMouseEnter={openDropdown}
            onMouseLeave={scheduleCloseDropdown}
          >
            <button
              type="button"
              aria-expanded={dropdownOpen}
              aria-haspopup="true"
              onClick={() => setDropdownOpen((v) => !v)}
              className={`${navLinkClass(false)} inline-flex items-center gap-1 cursor-pointer`}
            >
              <span>MY WORK</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  dropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {dropdownOpen && (
              <div
                onMouseEnter={openDropdown}
                onMouseLeave={scheduleCloseDropdown}
                className="absolute left-0 top-full pt-2.5 w-64 z-50"
              >
                <div className="bg-white/98 backdrop-blur-md border-t-2 border-[#31C7CE] shadow-[0_20px_44px_rgba(7,80,120,0.16)] py-2.5 [text-shadow:none]">
                  <a
                    href="/plumbing"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav('/plumbing', 'all');
                    }}
                    className="block px-5 py-2.5 text-xs font-bold uppercase tracking-[0.1em] text-[#075078] hover:bg-[#E5F3FA] hover:text-[#176DB0] transition-colors whitespace-nowrap"
                  >
                    All Field Projects
                  </a>
                  {WORK_SUBMENU.map((item) => (
                    <a
                      key={item.category}
                      href={`/plumbing#${item.category}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNav('/plumbing', item.category);
                      }}
                      className="block px-5 py-2.5 text-sm font-medium text-[#293B4A] hover:bg-[#E5F3FA] hover:text-[#075078] transition-colors whitespace-nowrap"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <a
            href="/media"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/media');
            }}
            className={navLinkClass(currentRoute === '/media')}
          >
            MEDIA
          </a>
          <a
            href="/media#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/media', 'contact');
            }}
            className={navLinkClass(false)}
          >
            CONTACT
          </a>
        </nav>

        {/* Zone 3: High-Contrast HARD CTA Button + Mobile Trigger */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          <a
            href="/media#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/media', 'contact');
            }}
            className={`cta-hard px-4 py-2.5 sm:px-6 sm:py-3 text-[11px] sm:text-[13px] ${
              scrolled
                ? 'bg-[#075078] text-white border-2 border-[#075078] hover:bg-[#176DB0] hover:border-[#176DB0] shadow-[0_8px_22px_rgba(7,80,120,0.28)]'
                : 'cta-hard-aqua'
            }`}
          >
            <span>GET IN TOUCH</span>
            <ArrowRight className="w-4 h-4 cta-arrow" aria-hidden="true" />
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className={`lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#075078] bg-transparent cursor-pointer focus-visible:outline-2 focus-visible:outline-[#176DB0] ${
              !scrolled ? 'drop-shadow-[0_1px_8px_rgba(255,255,255,0.95)]' : ''
            }`}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-[#075078]/10 shadow-xl px-6 py-7 space-y-5">
          <div className="flex flex-col space-y-3">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                handleNav('/');
              }}
              className="py-2 text-base font-display font-bold uppercase tracking-wider text-[#075078]"
            >
              HOME
            </a>
            <a
              href="/my-story"
              onClick={(e) => {
                e.preventDefault();
                handleNav('/my-story');
              }}
              className="py-2 text-base font-display font-bold uppercase tracking-wider text-[#075078]"
            >
              MY STORY
            </a>
            <a
              href="/plumbing"
              onClick={(e) => {
                e.preventDefault();
                handleNav('/plumbing', 'all');
              }}
              className="py-2 text-base font-display font-bold uppercase tracking-wider text-[#075078]"
            >
              PLUMBING
            </a>
            <div className="pl-4 space-y-2 border-l border-[#31C7CE]/50">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#176DB0]">
                MY WORK
              </p>
              {WORK_SUBMENU.map((item) => (
                <a
                  key={item.category}
                  href={`/plumbing#${item.category}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav('/plumbing', item.category);
                  }}
                  className="block py-1 text-sm font-medium text-[#293B4A]"
                >
                  {item.label}
                </a>
              ))}
            </div>
            <a
              href="/media"
              onClick={(e) => {
                e.preventDefault();
                handleNav('/media');
              }}
              className="py-2 text-base font-display font-bold uppercase tracking-wider text-[#075078]"
            >
              MEDIA
            </a>
            <a
              href="/media#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNav('/media', 'contact');
              }}
              className="py-2 text-base font-display font-bold uppercase tracking-wider text-[#075078]"
            >
              CONTACT
            </a>
          </div>
          <div className="pt-4 border-t border-[#075078]/10">
            <a
              href="/media#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNav('/media', 'contact');
              }}
              className="cta-hard cta-hard-ocean px-6 py-3.5 text-sm w-full"
            >
              <span>GET IN TOUCH</span>
              <ArrowRight className="w-4 h-4 cta-arrow" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
