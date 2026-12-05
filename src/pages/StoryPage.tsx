import { ArrowRight, ArrowUpRight, Maximize2 } from 'lucide-react';
import {
  BRAND_INFO,
  LightboxImage,
  PageRoute,
  STORY_MILESTONES,
} from '../data/brandData';
import { SafeImage } from '../components/SafeImage';

interface StoryPageProps {
  onNavigate: (route: PageRoute, extra?: string) => void;
  onOpenLightbox: (img: LightboxImage, gallery?: LightboxImage[]) => void;
}

export function StoryPage({ onNavigate, onOpenLightbox }: StoryPageProps) {
  const milestoneGallery: LightboxImage[] = STORY_MILESTONES.map((step) => ({
    src: step.image,
    alt: step.alt,
    caption: `${step.index}. ${step.title} — ${step.place}`,
    category: 'Personal Journey',
  }));

  return (
    <div>
      {/* 1. FULL-WIDTH UNTINTED PERSONAL STORY HERO (ZERO BOX, ZERO TINT) */}
      <section className="relative w-full min-h-[78vh] lg:min-h-[86vh] flex flex-col justify-end overflow-hidden bg-[#E5F3FA]">
        <div
          aria-hidden="true"
          className="absolute inset-0 grid grid-cols-1 md:grid-cols-2 gap-0"
        >
          <div className="relative h-full overflow-hidden">
            <SafeImage
              src="/assets/images/the-greek-plumber/Dimitrios Portraits/dimitrios-blue-sky-hawaii.jpg"
              alt="Dimitrios Gkasialis outdoors beneath clear Hawaii blue sky"
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div className="hidden md:block relative h-full overflow-hidden">
            <SafeImage
              src="/assets/images/the-greek-plumber/Dimitrios Portraits/dimitrios-podcast-creator-hawaii.jpg"
              alt="Dimitrios Gkasialis outdoors in lush Hawaii greenery"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>

        <div className="relative z-10 max-w-[1400px] w-full mx-auto px-6 sm:px-10 lg:px-12 pt-36 pb-16">
          <div className="max-w-2xl">
            <p
              data-gsap="hero-rise"
              className="editorial-kicker text-[#EDE0C9] mb-4 [text-shadow:0_2px_14px_rgba(0,0,0,0.85)]"
            >
              My Story · Dimitrios Gkasialis
            </p>
            <h1
              data-gsap="hero-rise"
              className="font-display font-extrabold text-[clamp(2.55rem,5vw,4.45rem)] leading-[0.94] tracking-[-0.025em] text-white text-balance [text-shadow:0_4px_26px_rgba(0,0,0,0.78),0_1px_8px_rgba(5,57,86,0.9)]"
            >
              FIXING PIPES.
              <br />
              <span className="text-[#31C7CE]">SPREADING ALOHA.</span>
            </h1>
            <p
              data-gsap="hero-rise"
              className="mt-5 text-base sm:text-[18px] font-medium leading-[1.68] text-white max-w-xl [text-shadow:0_2px_18px_rgba(0,0,0,0.85)]"
            >
              {BRAND_INFO.taglines.join(' · ')}
            </p>

            <div
              data-gsap="hero-rise"
              className="mt-8 flex flex-wrap items-center gap-4 sm:gap-5"
            >
              <a
                href="/plumbing"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/plumbing');
                }}
                className="cta-hard cta-hard-aqua px-7 py-4 text-[13px] sm:text-sm"
              >
                <span>VIEW PLUMBING WORK</span>
                <ArrowRight className="w-4 h-4 cta-arrow" aria-hidden="true" />
              </a>

              <a
                href="/media#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/media', 'contact');
                }}
                className="cta-hard cta-hard-ocean px-7 py-4 text-[13px] sm:text-sm"
              >
                <span>GET IN TOUCH</span>
                <ArrowRight className="w-4 h-4 cta-arrow" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. EDITORIAL TIMELINE — ATHENS TO HAWAII */}
      <section className="bg-white py-24 sm:py-32">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-12">
          <div data-gsap="reveal" className="max-w-2xl mb-16">
            <p className="editorial-kicker text-[#176DB0] mb-4">
              The Journey So Far
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl leading-[1.01] tracking-[-0.02em] text-[#075078] text-balance">
              From a Master Plumber&apos;s Son in Athens{' '}
              <span className="text-[#176DB0]">to Hawaii&apos;s Big Island.</span>
            </h2>
          </div>

          <div className="divide-y divide-[#075078]/12 border-t border-b border-[#075078]/12">
            {STORY_MILESTONES.map((step, idx) => (
              <article
                key={step.index}
                data-gsap="reveal"
                className="py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
              >
                <div
                  className={`lg:col-span-6 space-y-5 ${
                    idx % 2 === 1 ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em]">
                    <span className="text-[#C97853] tabular-nums">{step.index}.</span>
                    <span className="text-[#176DB0]">{step.place}</span>
                  </div>
                  <h3 className="font-display font-extrabold text-3xl sm:text-4xl text-[#075078] leading-tight">
                    {step.title}
                  </h3>
                  <p className="text-base sm:text-[17px] leading-[1.74] text-[#293B4A] max-w-xl">
                    {step.body}
                  </p>
                </div>

                <div
                  className={`lg:col-span-6 ${
                    idx % 2 === 1 ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(milestoneGallery[idx], milestoneGallery)}
                    className="relative block w-full overflow-hidden group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#176DB0]"
                  >
                    <SafeImage
                      src={step.image}
                      alt={step.alt}
                      className={`w-full ${
                        idx === 3 ? 'aspect-video' : 'aspect-[4/5]'
                      } object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]`}
                    />
                    <span
                      aria-hidden="true"
                      className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 bg-white/95 text-[#075078] px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    >
                      <Maximize2 className="w-3 h-3" /> Inspect
                    </span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CORE PRINCIPLES — DEEP OCEAN CONTRAST SECTION */}
      <section className="bg-[#075078] text-white py-24 sm:py-28">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-12">
          <div data-gsap="reveal" className="max-w-2xl mb-14">
            <p className="editorial-kicker text-[#31C7CE] mb-4">
              Work Ethic &amp; Identity
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl leading-[1.02] tracking-[-0.02em] text-white text-balance">
              What Stands Behind{' '}
              <span className="text-[#EDE0C9]">Every Job.</span>
            </h2>
          </div>

          <div
            data-gsap="stagger-group"
            className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14 border-t border-white/15 pt-12"
          >
            <div data-gsap-item className="space-y-3">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#31C7CE] tabular-nums">
                01. Second-Generation Pride
              </span>
              <h3 className="font-display font-bold text-2xl text-white">
                Respect for the Trade
              </h3>
              <p className="text-base leading-relaxed text-white/80">
                Learning alongside a master plumber father in Athens taught Dimitrios that
                the pipes hidden behind drywall deserve the exact same precision as exposed
                copper manifolds.
              </p>
            </div>

            <div data-gsap-item className="space-y-3">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#31C7CE] tabular-nums">
                02. Code-Driven Craft
              </span>
              <h3 className="font-display font-bold text-2xl text-white">
                Uniform Plumbing Code Focus
              </h3>
              <p className="text-base leading-relaxed text-white/80">
                From thermal expansion sizing to trap arm distances and backflow protection,
                every video and job prioritizes doing things to code so systems last.
              </p>
            </div>

            <div data-gsap-item className="space-y-3">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#31C7CE] tabular-nums">
                03. Island &amp; Creator Spirit
              </span>
              <h3 className="font-display font-bold text-2xl text-white">
                Uplifting Apprentices
              </h3>
              <p className="text-base leading-relaxed text-white/80">
                Through The Greek Plumber Podcast and daily field clips, Dimitrios shares
                practical advice, encouragement, and honest trade mentorship for the next
                generation.
              </p>
            </div>
          </div>

          <div
            data-gsap="reveal"
            className="mt-16 pt-10 border-t border-white/15 flex flex-wrap items-center gap-x-10 gap-y-4"
          >
            <a
              href="/plumbing"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/plumbing');
              }}
              className="cta-link text-[#31C7CE] hover:text-white"
            >
              <span>EXPLORE MY PLUMBING WORK</span>
              <ArrowRight className="w-4 h-4 cta-arrow" aria-hidden="true" />
            </a>

            <a
              href={BRAND_INFO.socials.youtube.url}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-link text-[#EDE0C9] hover:text-white"
            >
              <span>LISTEN ON YOUTUBE</span>
              <ArrowUpRight className="w-4 h-4 cta-arrow" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
