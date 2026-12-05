import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Maximize2, Play } from 'lucide-react';
import {
  BRAND_INFO,
  HOME_CRAFT_GALLERY,
  HOME_HERO_IMAGES,
  HOME_STORY_IMAGES,
  LightboxImage,
  PageRoute,
  YOUTUBE_FEATURED_VIDEOS,
} from '../data/brandData';
import { SafeImage } from '../components/SafeImage';

interface HomePageProps {
  onNavigate: (route: PageRoute, extra?: string) => void;
  onOpenLightbox: (img: LightboxImage, gallery?: LightboxImage[]) => void;
}

export function HomePage({ onNavigate, onOpenLightbox }: HomePageProps) {
  const [activeVideoId, setActiveVideoId] = useState<string>(YOUTUBE_FEATURED_VIDEOS[0].id);
  const featuredVideos = YOUTUBE_FEATURED_VIDEOS.slice(0, 3);
  const activeVideo =
    featuredVideos.find((v) => v.id === activeVideoId) || featuredVideos[0];

  return (
    <div>
      {/* 1. FULL-WIDTH UNTINTED CINEMATIC HERO (ZERO BOX, ZERO TINT, ZERO OVERLAY, ZERO GRADIENT) */}
      <section className="relative w-full min-h-[92vh] lg:min-h-[96vh] flex flex-col justify-end overflow-hidden bg-[#E5F3FA]">
        {/* Edge-to-edge untinted 3-panel panoramic photography */}
        <div
          aria-hidden="true"
          className="absolute inset-0 grid grid-cols-1 md:grid-cols-3 gap-0"
        >
          <div className="hidden md:block relative h-full overflow-hidden">
            <SafeImage
              src={HOME_HERO_IMAGES.left.src}
              alt={HOME_HERO_IMAGES.left.alt}
              className="w-full h-full object-cover object-center"
            />
          </div>
          <div className="relative h-full overflow-hidden">
            <SafeImage
              src={HOME_HERO_IMAGES.center.src}
              alt={HOME_HERO_IMAGES.center.alt}
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div className="hidden md:block relative h-full overflow-hidden">
            <SafeImage
              src={HOME_HERO_IMAGES.right.src}
              alt={HOME_HERO_IMAGES.right.alt}
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>

        {/* Borderless Hero Typography Directly Over Untinted Photography */}
        <div className="relative z-10 max-w-[1400px] w-full mx-auto px-6 sm:px-10 lg:px-12 pt-36 md:pt-44 pb-14 sm:pb-20">
          <div className="max-w-2xl">
            <p
              data-gsap="hero-rise"
              className="editorial-kicker text-[#31C7CE] mb-5 [text-shadow:0_2px_14px_rgba(0,0,0,0.85)]"
            >
              Athens, Greece · Hawaii, USA · @thegreekplumber
            </p>

            <h1
              data-gsap="hero-rise"
              className="font-display font-extrabold text-[clamp(2.65rem,5.2vw,4.75rem)] leading-[0.94] tracking-[-0.025em] text-white text-balance [text-shadow:0_4px_28px_rgba(0,0,0,0.75),0_1px_8px_rgba(5,57,86,0.9)]"
            >
              GREEK ROOTS.
              <br />
              HAWAIIAN FLOW.
              <br />
              <span className="text-[#31C7CE]">QUALITY PLUMBING.</span>
            </h1>

            <p
              data-gsap="hero-rise"
              className="mt-6 text-base sm:text-[18px] font-medium leading-[1.65] text-white max-w-xl [text-shadow:0_2px_18px_rgba(0,0,0,0.88),0_1px_5px_rgba(0,0,0,0.75)]"
            >
              A second-generation plumber from Athens, bringing professional plumbing
              experience, passion for quality work and a little Greek spirit to Hawaii.
            </p>

            <div
              data-gsap="hero-rise"
              className="mt-9 flex flex-wrap items-center gap-4 sm:gap-5"
            >
              <a
                href="/my-story"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/my-story');
                }}
                className="cta-hard cta-hard-aqua px-7 py-4 text-[13px] sm:text-sm"
              >
                <span>EXPLORE MY JOURNEY</span>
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
                <span>WATCH MY VIDEOS</span>
                <ArrowRight className="w-4 h-4 cta-arrow" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. EDITORIAL MANIFESTO RIBBON */}
      <section
        aria-label="Brand Principles"
        className="bg-[#075078] text-white py-5 overflow-hidden border-y border-[#31C7CE]/30"
      >
        <div className="animate-marquee font-display font-bold text-sm sm:text-base tracking-[0.16em] uppercase">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-10 pr-10 whitespace-nowrap">
              <span>THE GREEK GUY PLUMBING IN HAWAII</span>
              <span className="text-[#31C7CE]" aria-hidden="true">·</span>
              <span className="text-[#EDE0C9]">SECOND GENERATION PLUMBER FROM ATHENS</span>
              <span className="text-[#31C7CE]" aria-hidden="true">·</span>
              <span>PASSIONATE ABOUT QUALITY WORK</span>
              <span className="text-[#31C7CE]" aria-hidden="true">·</span>
              <span className="text-[#31C7CE]">FIXING PIPES &amp; SPREADING ALOHA</span>
              <span className="text-[#EDE0C9]" aria-hidden="true">·</span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. ASYMMETRIC PORTRAIT & SECOND-GENERATION STORY */}
      <section className="bg-white py-24 sm:py-32">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Overlapping Natural Portraits with Warm Sand architectural backdrop */}
            <div data-gsap="reveal" className="lg:col-span-6 relative">
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -top-6 -left-6 w-2/3 h-4/5 bg-[#EDE0C9]/55 -z-0"
              />
              <div className="relative z-10 grid grid-cols-12 gap-4 items-end">
                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox({
                      src: HOME_STORY_IMAGES.portrait.src,
                      alt: HOME_STORY_IMAGES.portrait.alt,
                      caption: 'Dimitrios Gkasialis in Hawaii — Fixing Pipes & Spreading Aloha',
                      category: 'Dimitrios Portrait',
                    })
                  }
                  className="col-span-8 overflow-hidden group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#176DB0]"
                >
                  <SafeImage
                    src={HOME_STORY_IMAGES.portrait.src}
                    alt={HOME_STORY_IMAGES.portrait.alt}
                    className="w-full aspect-[3/4] object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </button>
                <div className="col-span-4 pb-8 overflow-hidden">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenLightbox({
                        src: HOME_STORY_IMAGES.studio.src,
                        alt: HOME_STORY_IMAGES.studio.alt,
                        caption: 'The Greek Plumber Podcast Studio',
                        category: 'Creator Studio',
                      })
                    }
                    className="block w-full overflow-hidden group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#176DB0]"
                  >
                    <SafeImage
                      src={HOME_STORY_IMAGES.studio.src}
                      alt={HOME_STORY_IMAGES.studio.alt}
                      className="w-full aspect-square object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </button>
                  <p className="mt-3 text-xs font-semibold tracking-wide text-[#075078] leading-snug">
                    Host of The Greek Plumber Podcast
                  </p>
                </div>
              </div>
            </div>

            {/* Editorial Narrative */}
            <div data-gsap="reveal" className="lg:col-span-6 space-y-6">
              <p className="editorial-kicker text-[#C97853]">
                Dimitrios Gkasialis · Hawaii
              </p>

              <h2 className="font-display font-extrabold text-3xl sm:text-5xl leading-[1.01] tracking-[-0.02em] text-[#075078] text-balance">
                Second-Generation Athens Craft{' '}
                <span className="text-[#176DB0]">Meets Island Aloha.</span>
              </h2>

              <p className="text-base sm:text-[17px] leading-[1.72] text-[#293B4A]">
                Raised in Athens by a master plumber father and trained in Greek trade
                school before working abroad and building his life in Hawaii, Dimitrios
                Gkasialis approaches every copper joint, valve assembly, and code walkthrough
                with pride and patience.
              </p>

              <p className="text-base sm:text-[17px] leading-[1.72] text-[#293B4A]/90">
                Known online as{' '}
                <strong className="font-semibold text-[#075078]">@thegreekplumber</strong>,
                he shares daily field problem-solving, Uniform Plumbing Code lessons, and
                real conversations with tradespeople around the world.
              </p>

              {/* Clean Unboxed Metadata Line (Zero Pill Badges) */}
              <div className="pt-3 pb-3.5 border-y border-[#075078]/15 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-semibold text-[#075078] tabular-nums">
                <span>Athens, Greece Origin</span>
                <span aria-hidden="true" className="text-[#31C7CE]">/</span>
                <span>Big Island, Hawaii</span>
                <span aria-hidden="true" className="text-[#31C7CE]">/</span>
                <span>{BRAND_INFO.socials.instagram.posts} on Instagram</span>
                <span aria-hidden="true" className="text-[#31C7CE]">/</span>
                <span>{BRAND_INFO.socials.instagram.followers}</span>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-9">
                <a
                  href="/my-story"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/my-story');
                  }}
                  className="cta-link text-[#075078] hover:text-[#176DB0]"
                >
                  <span>READ MY FULL STORY</span>
                  <ArrowRight className="w-4 h-4 cta-arrow" aria-hidden="true" />
                </a>

                <a
                  href={BRAND_INFO.socials.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-link text-[#C97853] hover:text-[#075078]"
                >
                  <span>FOLLOW ON INSTAGRAM</span>
                  <ArrowUpRight className="w-4 h-4 cta-arrow" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. OPEN CRAFTSMANSHIP SEQUENCE (SOFT SKY BLUE FIELD — ZERO BOXED CARDS) */}
      <section className="relative bg-[#E5F3FA] py-24 sm:py-32 overflow-hidden">
        <div
          aria-hidden="true"
          className="ocean-drift pointer-events-none absolute -top-24 -right-24 w-[520px] h-[520px] rounded-full bg-[#31C7CE]/15 blur-3xl"
        />
        <div className="relative max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div data-gsap="reveal" className="max-w-2xl">
              <p className="editorial-kicker text-[#176DB0] mb-4">
                Verified Worksite Craft
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl leading-[1.01] tracking-[-0.02em] text-[#075078] text-balance">
                Real Pipes. Real Tools.{' '}
                <span className="text-[#176DB0]">Built to Code.</span>
              </h2>
            </div>

            <div data-gsap="reveal">
              <a
                href="/plumbing"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/plumbing');
                }}
                className="cta-link text-[#075078] hover:text-[#176DB0]"
              >
                <span>DISCOVER MY PLUMBING WORK</span>
                <ArrowRight className="w-4 h-4 cta-arrow" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Asymmetric Unboxed Photography Sequence */}
          <div
            data-gsap="stagger-group"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 items-start"
          >
            {HOME_CRAFT_GALLERY.map((item, idx) => (
              <div
                key={item.src}
                data-gsap-item
                className={`group ${idx % 2 === 1 ? 'lg:mt-12' : ''}`}
              >
                <button
                  type="button"
                  onClick={() => onOpenLightbox(item, HOME_CRAFT_GALLERY)}
                  className="relative block w-full text-left overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#176DB0]"
                >
                  <SafeImage
                    src={item.src}
                    alt={item.alt}
                    className="w-full aspect-[3/4] object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 bg-white/95 text-[#075078] px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  >
                    <Maximize2 className="w-3 h-3" /> Expand
                  </span>
                </button>
                <div className="mt-4 pt-3 border-t border-[#075078]/18">
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C97853] tabular-nums">
                    0{idx + 1}. {item.category}
                  </span>
                  <p className="mt-1 font-display font-bold text-lg text-[#075078] leading-snug">
                    {item.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. DEEP OCEAN MEDIA THEATER — YOUTUBE CREATOR & PODCAST */}
      <section className="bg-[#053956] text-white py-24 sm:py-32">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div data-gsap="reveal" className="max-w-2xl">
              <p className="editorial-kicker text-[#31C7CE] mb-4">
                YouTube · Podcast · Greek National TV
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl leading-[1.01] tracking-[-0.02em] text-white text-balance">
                From the Jobsite{' '}
                <span className="text-[#EDE0C9]">to the Mic.</span>
              </h2>
            </div>

            <div data-gsap="reveal">
              <a
                href="/media"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/media');
                }}
                className="cta-link text-[#31C7CE] hover:text-white"
              >
                <span>WATCH ALL VIDEOS</span>
                <ArrowRight className="w-4 h-4 cta-arrow" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Official YouTube Embed Player */}
            <div data-gsap="reveal" className="lg:col-span-7">
              <div className="aspect-video w-full bg-black/30 overflow-hidden">
                <iframe
                  title={activeVideo.title}
                  src={`https://www.youtube-nocookie.com/embed/${activeVideo.id}`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>
              <div className="mt-6">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#31C7CE]">
                  Now Playing · {activeVideo.category}
                </span>
                <h3 className="mt-1.5 font-display font-bold text-2xl sm:text-3xl text-white">
                  {activeVideo.title}
                </h3>
                <p className="mt-2.5 text-base text-white/80 leading-relaxed max-w-2xl">
                  {activeVideo.description}
                </p>
              </div>
            </div>

            {/* Clean Editorial Playlist Selector */}
            <div
              data-gsap="reveal"
              className="lg:col-span-5 divide-y divide-white/15 border-t border-b border-white/15"
            >
              {featuredVideos.map((video) => {
                const isSelected = video.id === activeVideo.id;
                return (
                  <button
                    key={video.id}
                    type="button"
                    onClick={() => setActiveVideoId(video.id)}
                    className={`w-full text-left py-5 px-3 flex items-start gap-4 transition-colors cursor-pointer ${
                      isSelected ? 'bg-[#176DB0]/45' : 'hover:bg-white/5'
                    }`}
                  >
                    <div className="relative w-28 sm:w-32 aspect-video shrink-0 overflow-hidden bg-black/25">
                      <SafeImage
                        src={video.thumbnail}
                        alt={video.title}
                        className="w-full h-full object-cover"
                      />
                      <span
                        aria-hidden="true"
                        className={`absolute bottom-1.5 right-1.5 w-6 h-6 rounded-full flex items-center justify-center ${
                          isSelected
                            ? 'bg-[#31C7CE] text-[#053956]'
                            : 'bg-white/90 text-[#075078]'
                        }`}
                      >
                        <Play className="w-3 h-3 fill-current" />
                      </span>
                    </div>
                    <div className="min-w-0">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#31C7CE]">
                        {isSelected ? 'Playing · ' : ''}
                        {video.category}
                      </span>
                      <p className="mt-1 font-display font-bold text-base text-white leading-snug">
                        {video.title}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. WARM SAND SOCIAL & COLLABORATION INVITATION */}
      <section className="bg-[#EDE0C9] py-20 sm:py-24">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-12 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <div data-gsap="reveal" className="max-w-2xl space-y-4">
            <p className="editorial-kicker text-[#C97853]">
              Connect With @thegreekplumber
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl leading-[1.02] tracking-[-0.02em] text-[#075078] text-balance">
              Fixing Pipes &amp; Spreading Aloha Across Every Platform.
            </h2>
            <p className="text-base sm:text-[17px] text-[#293B4A] leading-relaxed">
              Follow daily Hawaii plumbing jobs, explore Uniform Plumbing Code discussions,
              or reach out for brand partnerships and podcast conversations.
            </p>
          </div>

          <div data-gsap="reveal" className="flex flex-wrap items-center gap-x-9 gap-y-4">
            <a
              href={BRAND_INFO.socials.youtube.url}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-link text-[#075078] hover:text-[#176DB0]"
            >
              <span>SUBSCRIBE ON YOUTUBE</span>
              <ArrowUpRight className="w-4 h-4 cta-arrow" aria-hidden="true" />
            </a>
            <a
              href={BRAND_INFO.socials.tiktok.url}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-link text-[#075078] hover:text-[#176DB0]"
            >
              <span>FOLLOW ON TIKTOK</span>
              <ArrowUpRight className="w-4 h-4 cta-arrow" aria-hidden="true" />
            </a>
            <a
              href="/media#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/media', 'contact');
              }}
              className="cta-link text-[#C97853] hover:text-[#075078]"
            >
              <span>GET IN TOUCH</span>
              <ArrowRight className="w-4 h-4 cta-arrow" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
