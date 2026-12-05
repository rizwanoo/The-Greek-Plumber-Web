import { FormEvent, useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Maximize2, Play } from 'lucide-react';
import {
  BRAND_INFO,
  LightboxImage,
  MEDIA_EXTRA_PHOTOS,
  YOUTUBE_FEATURED_VIDEOS,
  YOUTUBE_SHORTS,
} from '../data/brandData';
import { SafeImage } from '../components/SafeImage';

interface MediaContactPageProps {
  onOpenLightbox: (img: LightboxImage, gallery?: LightboxImage[]) => void;
}

const ENQUIRY_TYPES = [
  'General Enquiry',
  'Plumbing Enquiry (Hawaii)',
  'Brand Collaboration',
  'Media / Press Enquiry',
  'Podcast / Creator Partnership',
] as const;

export function MediaContactPage({ onOpenLightbox }: MediaContactPageProps) {
  const [selectedVideoId, setSelectedVideoId] = useState<string>(
    YOUTUBE_FEATURED_VIDEOS[0].id,
  );
  const selectedVideo =
    YOUTUBE_FEATURED_VIDEOS.find((v) => v.id === selectedVideoId) ||
    YOUTUBE_FEATURED_VIDEOS[0];

  const [csrfToken, setCsrfToken] = useState<string>('');
  const [smtpConfigured, setSmtpConfigured] = useState<boolean>(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [enquiryType, setEnquiryType] = useState<string>(ENQUIRY_TYPES[0]);
  const [details, setDetails] = useState('');
  const [message, setMessage] = useState('');
  const [websiteHoneypot, setWebsiteHoneypot] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    kind: 'error' | 'configured-ok' | 'unconfigured';
    text: string;
  } | null>(null);

  useEffect(() => {
    fetch('/api/csrf-token')
      .then((res) => res.json())
      .then((data) => {
        if (typeof data?.csrfToken === 'string') setCsrfToken(data.csrfToken);
        if (typeof data?.smtpConfigured === 'boolean')
          setSmtpConfigured(data.smtpConfigured);
      })
      .catch(() => {
        // Handled cleanly if server is temporarily unreachable
      });
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setFeedback({ kind: 'error', text: 'Please enter your name (at least 2 characters).' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail)) {
      setFeedback({ kind: 'error', text: 'Please provide a valid email address.' });
      return;
    }
    if (trimmedMessage.length < 10) {
      setFeedback({
        kind: 'error',
        text: 'Please write a message of at least 10 characters.',
      });
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-csrf-token': csrfToken,
        },
        body: JSON.stringify({
          csrfToken,
          name: trimmedName,
          email: trimmedEmail,
          enquiryType,
          details: details.trim(),
          message: trimmedMessage,
          website: websiteHoneypot,
        }),
      });

      const data = await response.json();
      if (typeof data?.nextCsrfToken === 'string') {
        setCsrfToken(data.nextCsrfToken);
      }

      if (!response.ok) {
        setFeedback({
          kind: 'error',
          text: data?.error || 'Could not process your enquiry. Please check all fields.',
        });
      } else if (data?.ok && data?.configured) {
        setFeedback({
          kind: 'configured-ok',
          text: data.message,
        });
        setName('');
        setEmail('');
        setDetails('');
        setMessage('');
      } else {
        setFeedback({
          kind: 'unconfigured',
          text:
            data?.message ||
            'Direct email delivery is not configured yet. Please contact Dimitrios directly via Instagram (@thegreekplumber), YouTube, or TikTok.',
        });
      }
    } catch {
      setFeedback({
        kind: 'error',
        text: 'Unable to reach the server right now. Please connect directly on Instagram (@thegreekplumber).',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      {/* 1. UNTINTED CREATOR & MEDIA HERO (ZERO BOX, ZERO TINT) */}
      <section className="relative w-full min-h-[70vh] lg:min-h-[78vh] flex flex-col justify-end overflow-hidden bg-[#E5F3FA]">
        <div
          aria-hidden="true"
          className="absolute inset-0 grid grid-cols-1 md:grid-cols-2 gap-0"
        >
          <div className="relative h-full overflow-hidden">
            <SafeImage
              src="/assets/images/the-greek-plumber/Creator Photography/chromex-brand-ambassador.jpg"
              alt="Dimitrios Gkasialis reviewing Chromex plumbing gear on camera"
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div className="hidden md:block relative h-full overflow-hidden">
            <SafeImage
              src="/assets/images/the-greek-plumber/Creator Photography/plumbing-trade-code-learning.jpg"
              alt="Dimitrios Gkasialis inspecting plumbing piping during field video creation"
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
              YouTube · Instagram · TikTok · Enquiries
            </p>
            <h1
              data-gsap="hero-rise"
              className="font-display font-extrabold text-[clamp(2.5rem,4.9vw,4.4rem)] leading-[0.94] tracking-[-0.025em] text-white text-balance [text-shadow:0_4px_26px_rgba(0,0,0,0.8),0_1px_8px_rgba(0,0,0,0.9)]"
            >
              MEDIA, PODCAST
              <br />
              <span className="text-[#31C7CE]">&amp; COLLABORATIONS.</span>
            </h1>
            <p
              data-gsap="hero-rise"
              className="mt-5 text-base sm:text-[18px] font-medium leading-[1.68] text-white max-w-xl [text-shadow:0_2px_18px_rgba(0,0,0,0.88)]"
            >
              Watch official videos from @thegreekplumber, tune into The Greek Plumber
              Podcast, or reach out for Hawaii plumbing work, brand partnerships, and
              press opportunities.
            </p>

            <div
              data-gsap="hero-rise"
              className="mt-8 flex flex-wrap items-center gap-4 sm:gap-5"
            >
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="cta-hard cta-hard-aqua px-7 py-4 text-[13px] sm:text-sm"
              >
                <span>SEND AN ENQUIRY</span>
                <ArrowRight className="w-4 h-4 cta-arrow" aria-hidden="true" />
              </a>

              <a
                href={BRAND_INFO.socials.youtube.url}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-hard cta-hard-ocean px-7 py-4 text-[13px] sm:text-sm"
              >
                <span>YOUTUBE CHANNEL</span>
                <ArrowUpRight className="w-4 h-4 cta-arrow" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. OFFICIAL YOUTUBE CHANNEL & DEEP OCEAN EMBED PLAYER */}
      <section className="bg-[#053956] text-white py-20 sm:py-28">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div data-gsap="reveal" className="max-w-2xl">
              <p className="editorial-kicker text-[#31C7CE] mb-3">
                Official YouTube Channel
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white">
                Long-Form Videos, Code Guides{' '}
                <span className="text-[#EDE0C9]">&amp; Podcast.</span>
              </h2>
            </div>

            <a
              href={BRAND_INFO.socials.youtube.url}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-link text-[#31C7CE] hover:text-white"
            >
              <span>SUBSCRIBE ON YOUTUBE</span>
              <ArrowUpRight className="w-4 h-4 cta-arrow" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Active YouTube Embed */}
            <div className="lg:col-span-7">
              <div className="aspect-video w-full bg-black/30 overflow-hidden">
                <iframe
                  title={selectedVideo.title}
                  src={`https://www.youtube-nocookie.com/embed/${selectedVideo.id}`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>
              <div className="mt-6 space-y-2">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#31C7CE]">
                  Now Playing · {selectedVideo.category}
                </span>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-white">
                  {selectedVideo.title}
                </h3>
                <p className="text-base text-white/80 leading-relaxed">
                  {selectedVideo.description}
                </p>
                <div className="pt-3">
                  <a
                    href={selectedVideo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cta-link text-[#EDE0C9] hover:text-white"
                  >
                    <span>OPEN VIDEO ON YOUTUBE</span>
                    <ArrowUpRight className="w-4 h-4 cta-arrow" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Interactive Video Queue */}
            <div className="lg:col-span-5 divide-y divide-white/15 border-t border-b border-white/15">
              {YOUTUBE_FEATURED_VIDEOS.map((item) => {
                const active = item.id === selectedVideo.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedVideoId(item.id)}
                    className={`w-full text-left py-4 px-3 flex items-start gap-4 transition-colors cursor-pointer ${
                      active ? 'bg-[#176DB0]/45' : 'hover:bg-white/5'
                    }`}
                  >
                    <div className="relative w-28 aspect-video shrink-0 overflow-hidden bg-black/25">
                      <SafeImage
                        src={item.thumbnail}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                      <span
                        aria-hidden="true"
                        className={`absolute bottom-1 right-1 w-6 h-6 rounded-full flex items-center justify-center ${
                          active
                            ? 'bg-[#31C7CE] text-[#053956]'
                            : 'bg-white/95 text-[#075078]'
                        }`}
                      >
                        <Play className="w-3 h-3 fill-current" />
                      </span>
                    </div>
                    <div className="min-w-0">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#31C7CE]">
                        {active ? 'Playing · ' : ''}
                        {item.category}
                      </span>
                      <p className="mt-0.5 font-display font-bold text-base text-white leading-snug">
                        {item.title}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Open Vertical YouTube Shorts Strip */}
          <div className="mt-20 pt-14 border-t border-white/15">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="editorial-kicker text-[#31C7CE] mb-2">
                  Short-Form Field Highlights
                </p>
                <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                  Popular Jobsite Shorts
                </h3>
              </div>
            </div>

            <div
              data-gsap="stagger-group"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
            >
              {YOUTUBE_SHORTS.map((short) => (
                <a
                  key={short.id}
                  data-gsap-item
                  href={short.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block"
                >
                  <div className="relative overflow-hidden">
                    <SafeImage
                      src={short.thumbnail}
                      alt={short.title}
                      className="w-full aspect-[9/14] object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 bg-white/95 text-[#075078] px-3 py-1.5 text-xs font-bold uppercase tracking-wider"
                    >
                      <Play className="w-3 h-3 fill-current" /> Watch
                    </span>
                  </div>
                  <div className="mt-3 pt-3 border-t border-white/15">
                    <p className="font-display font-bold text-lg text-white group-hover:text-[#31C7CE] transition-colors leading-snug">
                      {short.title}
                    </p>
                    <p className="mt-1 text-sm text-white/75">{short.description}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. INSTAGRAM & TIKTOK CREATOR HUB */}
      <section className="bg-[#E5F3FA] py-24 sm:py-28">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div data-gsap="reveal" className="lg:col-span-5 space-y-6">
              <p className="editorial-kicker text-[#C97853]">
                Instagram &amp; TikTok Hub
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl leading-[1.02] text-[#075078] text-balance">
                Daily Dispatches from Hawaii.
              </h2>
              <p className="text-base sm:text-[17px] text-[#293B4A] leading-relaxed">
                Follow Dimitrios across Instagram and TikTok for daily jobsite stories,
                tool setups, quick plumbing code reminders, and behind-the-scenes clips from
                life in Hawaii.
              </p>

              {/* Verified Instagram Snapshot */}
              <div className="pt-4 border-t border-[#075078]/15 space-y-2 text-sm text-[#075078] font-medium tabular-nums">
                <p className="font-display font-bold text-lg">
                  Instagram · {BRAND_INFO.socials.instagram.handle}
                </p>
                <p className="text-[#293B4A]">
                  {BRAND_INFO.socials.instagram.posts} ·{' '}
                  {BRAND_INFO.socials.instagram.followers} ·{' '}
                  {BRAND_INFO.socials.instagram.following}
                </p>
              </div>

              <div className="pt-2 flex flex-col items-start gap-5">
                <a
                  href={BRAND_INFO.socials.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-link text-[#075078] hover:text-[#176DB0]"
                >
                  <span>FOLLOW ON INSTAGRAM</span>
                  <ArrowUpRight className="w-4 h-4 cta-arrow" aria-hidden="true" />
                </a>

                <a
                  href={BRAND_INFO.socials.tiktok.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-link text-[#176DB0] hover:text-[#075078]"
                >
                  <span>FOLLOW ON TIKTOK</span>
                  <ArrowUpRight className="w-4 h-4 cta-arrow" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div
              data-gsap="stagger-group"
              className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6"
            >
              {MEDIA_EXTRA_PHOTOS.map((photo) => (
                <button
                  key={photo.src}
                  data-gsap-item
                  type="button"
                  onClick={() => onOpenLightbox(photo, MEDIA_EXTRA_PHOTOS)}
                  className="group text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#176DB0]"
                >
                  <div className="relative overflow-hidden">
                    <SafeImage
                      src={photo.src}
                      alt={photo.alt}
                      className="w-full aspect-[3/4] object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute bottom-3 right-3 inline-flex items-center gap-1 bg-white/95 text-[#075078] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    >
                      <Maximize2 className="w-3 h-3" /> View
                    </span>
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-[#075078]/15">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C97853]">
                      {photo.category}
                    </span>
                    <p className="mt-1 text-sm font-semibold text-[#075078] leading-snug">
                      {photo.caption}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. CONTACT & COLLABORATION ENQUIRY SECTION */}
      <section id="contact" className="bg-white py-24 sm:py-32 scroll-mt-24">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
            {/* Direct Channels Column */}
            <div data-gsap="reveal" className="lg:col-span-5 space-y-6">
              <p className="editorial-kicker text-[#C97853]">
                Contact &amp; Collaborations
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl leading-[1.02] text-[#075078] text-balance">
                Let&apos;s Talk Plumbing, Media,{' '}
                <span className="text-[#176DB0]">or Partnerships.</span>
              </h2>
              <p className="text-base sm:text-[17px] text-[#293B4A] leading-relaxed">
                Open for general enquiries, Hawaii plumbing enquiries, brand and tool
                collaborations, press interviews, and podcast guest appearances.
              </p>

              <div className="pt-4 border-t border-[#075078]/15 space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#176DB0]">
                  Primary Verified Channels
                </p>
                <p className="text-sm text-[#293B4A]/90 leading-relaxed">
                  Until an official business email address is published, Dimitrios&apos;s
                  primary direct channels are his verified Instagram, YouTube, and TikTok
                  profiles:
                </p>
                <div className="space-y-3 pt-1">
                  <a
                    href={BRAND_INFO.socials.instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between py-2.5 border-b border-[#075078]/12 text-sm font-semibold text-[#075078] hover:text-[#176DB0]"
                  >
                    <span>Instagram · @thegreekplumber</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <a
                    href={BRAND_INFO.socials.youtube.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between py-2.5 border-b border-[#075078]/12 text-sm font-semibold text-[#075078] hover:text-[#176DB0]"
                  >
                    <span>YouTube · @thegreekplumber</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <a
                    href={BRAND_INFO.socials.tiktok.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between py-2.5 border-b border-[#075078]/12 text-sm font-semibold text-[#075078] hover:text-[#176DB0]"
                  >
                    <span>TikTok · @thegreekplumber</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Clean Borderless-Style Editorial Enquiry Form */}
            <div data-gsap="reveal" className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-8 bg-[#EDE0C9]/45 p-7 sm:p-11"
              >
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website-field">Website</label>
                  <input
                    id="website-field"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={websiteHoneypot}
                    onChange={(e) => setWebsiteHoneypot(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#075078] mb-2"
                    >
                      Your Name *
                    </label>
                    <input
                      id="enquiry-name"
                      type="text"
                      required
                      maxLength={100}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="w-full bg-transparent border-b-2 border-[#075078]/25 focus:border-[#176DB0] py-2.5 text-base text-[#075078] placeholder:text-[#293B4A]/45 outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-email"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#075078] mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      id="enquiry-email"
                      type="email"
                      required
                      maxLength={160}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full bg-transparent border-b-2 border-[#075078]/25 focus:border-[#176DB0] py-2.5 text-base text-[#075078] placeholder:text-[#293B4A]/45 outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label
                      htmlFor="enquiry-type"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#075078] mb-2"
                    >
                      Enquiry Type *
                    </label>
                    <select
                      id="enquiry-type"
                      value={enquiryType}
                      onChange={(e) => setEnquiryType(e.target.value)}
                      className="w-full bg-transparent border-b-2 border-[#075078]/25 focus:border-[#176DB0] py-2.5 text-base text-[#075078] outline-none transition-colors cursor-pointer"
                    >
                      {ENQUIRY_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-details"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#075078] mb-2"
                    >
                      Project / Collaboration Details (Optional)
                    </label>
                    <input
                      id="enquiry-details"
                      type="text"
                      maxLength={500}
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="e.g., Island location, brand, or topic"
                      className="w-full bg-transparent border-b-2 border-[#075078]/25 focus:border-[#176DB0] py-2.5 text-base text-[#075078] placeholder:text-[#293B4A]/45 outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-message"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#075078] mb-2"
                  >
                    Message *
                  </label>
                  <textarea
                    id="enquiry-message"
                    required
                    rows={5}
                    maxLength={2500}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share details about your enquiry, collaboration idea, or Hawaii plumbing project..."
                    className="w-full bg-transparent border-b-2 border-[#075078]/25 focus:border-[#176DB0] py-2.5 text-base text-[#075078] placeholder:text-[#293B4A]/45 outline-none transition-colors resize-y"
                  />
                </div>

                {!smtpConfigured && !feedback && (
                  <p className="text-xs text-[#293B4A]/80 leading-relaxed">
                    Note: Direct email forwarding activates once an official verified email
                    destination is configured in server environment settings. Meanwhile,
                    submitting validates your enquiry and directs you to verified social
                    channels.
                  </p>
                )}

                {feedback && (
                  <div
                    role="status"
                    className={`p-4 text-sm leading-relaxed ${
                      feedback.kind === 'error'
                        ? 'bg-[#C97853]/20 text-[#6F2D12]'
                        : feedback.kind === 'configured-ok'
                        ? 'bg-[#31C7CE]/25 text-[#075078]'
                        : 'bg-white text-[#075078]'
                    }`}
                  >
                    <p className="font-semibold">{feedback.text}</p>
                    {feedback.kind === 'unconfigured' && (
                      <div className="mt-3 flex flex-wrap gap-6">
                        <a
                          href={BRAND_INFO.socials.instagram.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="cta-link text-[#075078]"
                        >
                          <span>MESSAGE ON INSTAGRAM</span>
                          <ArrowUpRight className="w-4 h-4 cta-arrow" aria-hidden="true" />
                        </a>
                        <a
                          href={BRAND_INFO.socials.youtube.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="cta-link text-[#176DB0]"
                        >
                          <span>YOUTUBE CHANNEL</span>
                          <ArrowUpRight className="w-4 h-4 cta-arrow" aria-hidden="true" />
                        </a>
                      </div>
                    )}
                  </div>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="cta-link text-[#075078] hover:text-[#176DB0] disabled:opacity-50"
                  >
                    <span>{submitting ? 'VALIDATING ENQUIRY...' : 'SEND ENQUIRY'}</span>
                    <ArrowRight className="w-4 h-4 cta-arrow" aria-hidden="true" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
