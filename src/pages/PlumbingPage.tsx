import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, Maximize2 } from 'lucide-react';
import {
  LightboxImage,
  PageRoute,
  PLUMBING_PROJECTS,
  ProjectItem,
} from '../data/brandData';
import { SafeImage } from '../components/SafeImage';

interface PlumbingPageProps {
  initialCategory?: string;
  onNavigate: (route: PageRoute, extra?: string) => void;
  onOpenLightbox: (img: LightboxImage, gallery?: LightboxImage[]) => void;
}

const FILTER_TABS: Array<{ id: 'all' | ProjectItem['category']; label: string }> = [
  { id: 'all', label: 'All Work' },
  { id: 'copper', label: 'Copper & Pipework' },
  { id: 'water-heating', label: 'Water Heating & Flow' },
  { id: 'mains-commercial', label: 'Mains, DWV & Fixtures' },
  { id: 'tools-code', label: 'Tools & UPC Code' },
];

export function PlumbingPage({
  initialCategory,
  onNavigate,
  onOpenLightbox,
}: PlumbingPageProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | ProjectItem['category']>('all');

  useEffect(() => {
    if (
      initialCategory === 'copper' ||
      initialCategory === 'water-heating' ||
      initialCategory === 'mains-commercial' ||
      initialCategory === 'tools-code' ||
      initialCategory === 'all'
    ) {
      setActiveCategory(initialCategory);
    }
  }, [initialCategory]);

  const filteredProjects = useMemo(
    () =>
      activeCategory === 'all'
        ? PLUMBING_PROJECTS
        : PLUMBING_PROJECTS.filter((p) => p.category === activeCategory),
    [activeCategory],
  );

  const projectGallery = useMemo<LightboxImage[]>(
    () =>
      filteredProjects.map((p) => ({
        src: p.image,
        alt: p.alt,
        caption: p.title,
        category: p.categoryLabel,
      })),
    [filteredProjects],
  );

  return (
    <div>
      {/* 1. UNTINTED EDITORIAL PORTFOLIO HEADER (ZERO BOX, ZERO TINT) */}
      <section className="relative w-full min-h-[72vh] lg:min-h-[82vh] flex flex-col justify-end overflow-hidden bg-[#E5F3FA]">
        <div
          aria-hidden="true"
          className="absolute inset-0 grid grid-cols-1 md:grid-cols-2 gap-0"
        >
          <div className="relative h-full overflow-hidden">
            <SafeImage
              src="/assets/images/the-greek-plumber/Tools & Equipment/ridgid-300-galvanized-pipe-threading.jpg"
              alt="Dimitrios threading steel pipe on a Ridgid 300 machine"
              className="w-full h-full object-cover object-center"
            />
          </div>
          <div className="hidden md:block relative h-full overflow-hidden">
            <SafeImage
              src="/assets/images/the-greek-plumber/Plumbing Installations/thermal-expansion-tank-explained.jpg"
              alt="Dimitrios explaining Uniform Plumbing Code thermal expansion tank installation in Hawaii"
              className="w-full h-full object-cover object-left-top"
            />
          </div>
        </div>

        <div className="relative z-10 max-w-[1400px] w-full mx-auto px-6 sm:px-10 lg:px-12 pt-36 pb-16">
          <div className="max-w-2xl">
            <p
              data-gsap="hero-rise"
              className="editorial-kicker text-[#31C7CE] mb-4 [text-shadow:0_2px_14px_rgba(0,0,0,0.85)]"
            >
              Plumbing Services &amp; Field Portfolio · Hawaii
            </p>
            <h1
              data-gsap="hero-rise"
              className="font-display font-extrabold text-[clamp(2.5rem,4.9vw,4.35rem)] leading-[0.94] tracking-[-0.025em] text-white text-balance [text-shadow:0_4px_26px_rgba(0,0,0,0.8),0_1px_8px_rgba(0,0,0,0.9)]"
            >
              CRAFTSMANSHIP
              <br />
              <span className="text-[#31C7CE]">DOCUMENTED ON SITE.</span>
            </h1>
            <p
              data-gsap="hero-rise"
              className="mt-5 text-base sm:text-[18px] font-medium leading-[1.68] text-white max-w-xl [text-shadow:0_2px_18px_rgba(0,0,0,0.88)]"
            >
              Every capability shown here comes directly from Dimitrios Gkasialis&apos;s
              published fieldwork in Hawaii—copper soldering and ProPress, tankless and
              solar water heating, backflow prevention, DWV rough-ins, commercial fixtures,
              and Uniform Plumbing Code education.
            </p>

            <div
              data-gsap="hero-rise"
              className="mt-8 flex flex-wrap items-center gap-4 sm:gap-5"
            >
              <a
                href="/media#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/media', 'contact');
                }}
                className="cta-hard cta-hard-aqua px-7 py-4 text-[13px] sm:text-sm"
              >
                <span>DISCUSS A PROJECT</span>
                <ArrowRight className="w-4 h-4 cta-arrow" aria-hidden="true" />
              </a>

              <a
                href="/media"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/media');
                }}
                className="cta-hard cta-hard-ocean px-7 py-4 text-[13px] sm:text-sm"
              >
                <span>WATCH FIELD VIDEOS</span>
                <ArrowRight className="w-4 h-4 cta-arrow" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE CATEGORY FILTER BAR */}
      <section className="bg-white border-b border-[#075078]/12 sticky top-[72px] md:top-[80px] z-30">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-12 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto max-w-full">
            {FILTER_TABS.map((tab) => {
              const active = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-4 py-2 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.09em] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#075078] text-white'
                      : 'bg-[#E5F3FA]/75 text-[#075078] hover:bg-[#E5F3FA]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#176DB0] tabular-nums whitespace-nowrap shrink-0">
            Showing {filteredProjects.length} documented projects
          </p>
        </div>
      </section>

      {/* 3. FULL-WIDTH ASYMMETRIC PROJECT SHOWCASE (ZERO ROUND/SQUARE CARDS) */}
      <section className="bg-white py-12 sm:py-20">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-12">
          <div className="divide-y divide-[#075078]/12">
            {filteredProjects.map((project, index) => {
              const reversed = index % 2 === 1;
              return (
                <article
                  key={project.id}
                  data-gsap="reveal"
                  className="py-12 sm:py-18 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center"
                >
                  {/* Large Unboxed Field Photograph */}
                  <div
                    className={`lg:col-span-7 ${
                      reversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        onOpenLightbox(projectGallery[index], projectGallery)
                      }
                      className="relative block w-full overflow-hidden group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#176DB0]"
                    >
                      <SafeImage
                        src={project.image}
                        alt={project.alt}
                        className="w-full aspect-[4/3] sm:aspect-[16/11] object-cover transition-transform duration-500 group-hover:scale-[1.025]"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 bg-white/95 text-[#075078] px-3.5 py-2 text-xs font-bold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                        Inspect Photo
                      </span>
                    </button>
                  </div>

                  {/* Editorial Description */}
                  <div
                    className={`lg:col-span-5 space-y-4 ${
                      reversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em]">
                      <span className="text-[#C97853] tabular-nums">
                        {String(index + 1).padStart(2, '0')}.
                      </span>
                      <span className="text-[#176DB0]">{project.categoryLabel}</span>
                    </div>

                    <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#075078] leading-[1.06] text-balance">
                      {project.title}
                    </h2>

                    <p className="text-base sm:text-[17px] font-medium text-[#293B4A] leading-relaxed">
                      {project.summary}
                    </p>

                    <p className="text-sm sm:text-base text-[#293B4A]/85 leading-relaxed">
                      {project.detail}
                    </p>

                    {project.youtubeId && (
                      <div className="pt-2">
                        <a
                          href={`https://www.youtube.com/shorts/${project.youtubeId}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="cta-link text-[#075078] hover:text-[#176DB0]"
                        >
                          <span>WATCH FIELD CLIP ON YOUTUBE</span>
                          <ArrowUpRight className="w-4 h-4 cta-arrow" aria-hidden="true" />
                        </a>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. VERIFIED HAWAII PLUMBING ENQUIRY BAND */}
      <section className="bg-[#EDE0C9] py-20">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div data-gsap="reveal" className="max-w-2xl space-y-3">
            <p className="editorial-kicker text-[#C97853]">
              Hawaii Plumbing &amp; Technical Enquiries
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#075078] text-balance">
              Questions About Plumbing Repairs, Installations, or Tool Partnerships?
            </h2>
            <p className="text-base text-[#293B4A] leading-relaxed">
              Reach out through the enquiry page or connect directly with Dimitrios on
              Instagram, YouTube, or TikTok.
            </p>
          </div>
          <div data-gsap="reveal">
            <a
              href="/media#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/media', 'contact');
              }}
              className="cta-link text-[#075078] hover:text-[#176DB0]"
            >
              <span>SEND AN ENQUIRY</span>
              <ArrowRight className="w-4 h-4 cta-arrow" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
