import { ArrowUpRight } from 'lucide-react';
import { BRAND_INFO, PageRoute } from '../data/brandData';

interface FooterProps {
  onNavigate: (route: PageRoute, extra?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#075078] text-white pt-20 pb-12">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/15 items-start">
          {/* Large Original Brand Identity */}
          <div className="lg:col-span-5 space-y-6">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-flex items-center gap-5 group"
            >
              <img
                src={BRAND_INFO.logoPath}
                alt="The Greek Plumber original circular emblem"
                className="h-24 w-24 object-contain rounded-full shrink-0 transition-transform duration-300 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div>
                <span className="block font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                  THE GREEK PLUMBER
                </span>
                <span className="block text-sm font-medium text-[#31C7CE] mt-1">
                  Dimitrios Gkasialis · Athens to Hawaii
                </span>
              </div>
            </a>

            <p className="text-white/80 text-base leading-relaxed max-w-md">
              Second-generation plumber from Athens bringing Uniform Plumbing Code discipline,
              passionate workmanship, and Aloha spirit to Hawaii.
            </p>
          </div>

          {/* Site Navigation */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[#31C7CE]">
              Navigation
            </h2>
            <ul className="space-y-2.5 text-sm font-medium">
              <li>
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/');
                  }}
                  className="text-white/85 hover:text-[#31C7CE] transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/my-story"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/my-story');
                  }}
                  className="text-white/85 hover:text-[#31C7CE] transition-colors"
                >
                  My Story — Dimitrios Gkasialis
                </a>
              </li>
              <li>
                <a
                  href="/plumbing"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/plumbing');
                  }}
                  className="text-white/85 hover:text-[#31C7CE] transition-colors"
                >
                  Plumbing Work &amp; Projects
                </a>
              </li>
              <li>
                <a
                  href="/media"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/media');
                  }}
                  className="text-white/85 hover:text-[#31C7CE] transition-colors"
                >
                  Media, Podcast &amp; Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Official Social Channels */}
          <div className="lg:col-span-4 space-y-4">
            <h2 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[#31C7CE]">
              Official Channels
            </h2>
            <div className="space-y-3 text-sm">
              <a
                href={BRAND_INFO.socials.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between py-2 border-b border-white/15 text-white/90 hover:text-[#31C7CE] transition-colors"
              >
                <span>Instagram · {BRAND_INFO.socials.instagram.handle}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
              <a
                href={BRAND_INFO.socials.youtube.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between py-2 border-b border-white/15 text-white/90 hover:text-[#31C7CE] transition-colors"
              >
                <span>YouTube · The Greek Plumber &amp; Podcast</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
              <a
                href={BRAND_INFO.socials.tiktok.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between py-2 border-b border-white/15 text-white/90 hover:text-[#31C7CE] transition-colors"
              >
                <span>TikTok · {BRAND_INFO.socials.tiktok.handle}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Quiet Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/65">
          <p>
            © {new Date().getFullYear()} The Greek Plumber — Dimitrios Gkasialis. Hawaii, USA.
          </p>
          <p>Fixing Pipes &amp; Spreading Aloha · Athens Heritage, Island Flow.</p>
        </div>
      </div>
    </footer>
  );
}
