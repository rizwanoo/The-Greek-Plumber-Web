import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { LightboxImage } from '../data/brandData';

interface LightboxProps {
  image: LightboxImage | null;
  gallery?: LightboxImage[];
  onSelectImage?: (img: LightboxImage) => void;
  onClose: () => void;
}

export function Lightbox({ image, gallery, onSelectImage, onClose }: LightboxProps) {
  const currentIndex =
    image && gallery ? gallery.findIndex((item) => item.src === image.src) : -1;
  const hasNav = gallery && gallery.length > 1 && currentIndex >= 0 && onSelectImage;

  useEffect(() => {
    if (!image) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (hasNav && e.key === 'ArrowRight') {
        const next = gallery[(currentIndex + 1) % gallery.length];
        onSelectImage(next);
      }
      if (hasNav && e.key === 'ArrowLeft') {
        const prev = gallery[(currentIndex - 1 + gallery.length) % gallery.length];
        onSelectImage(prev);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [image, hasNav, gallery, currentIndex, onSelectImage, onClose]);

  if (!image) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={image.caption}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#053956]/95 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close full image view"
        className="absolute top-5 right-5 inline-flex items-center justify-center w-12 h-12 text-white hover:text-[#31C7CE] transition-colors cursor-pointer"
      >
        <X className="w-7 h-7" />
      </button>

      {hasNav && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelectImage(
                gallery[(currentIndex - 1 + gallery.length) % gallery.length],
              );
            }}
            aria-label="Previous image"
            className="hidden sm:inline-flex absolute left-5 top-1/2 -translate-y-1/2 w-12 h-12 items-center justify-center text-white/80 hover:text-[#31C7CE] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelectImage(gallery[(currentIndex + 1) % gallery.length]);
            }}
            aria-label="Next image"
            className="hidden sm:inline-flex absolute right-5 top-1/2 -translate-y-1/2 w-12 h-12 items-center justify-center text-white/80 hover:text-[#31C7CE] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-8 h-8" />
          </button>
        </>
      )}

      <div
        onClick={(e) => e.stopPropagation()}
        className="max-w-5xl w-full flex flex-col items-center gap-5"
      >
        <img
          src={image.src}
          alt={image.alt}
          referrerPolicy="no-referrer"
          className="max-h-[76vh] w-auto max-w-full object-contain"
        />
        <div className="text-center max-w-2xl space-y-1.5">
          <div className="flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#31C7CE] tabular-nums">
            <span>{image.category}</span>
            {hasNav && (
              <>
                <span aria-hidden="true">·</span>
                <span>
                  {String(currentIndex + 1).padStart(2, '0')} /{' '}
                  {String(gallery.length).padStart(2, '0')}
                </span>
              </>
            )}
          </div>
          <p className="font-display text-lg sm:text-xl font-bold text-white">
            {image.caption}
          </p>
        </div>
      </div>
    </div>
  );
}
