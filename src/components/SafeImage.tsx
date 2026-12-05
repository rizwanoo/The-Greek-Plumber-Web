import { useState, ImgHTMLAttributes } from 'react';
import { Wrench } from 'lucide-react';

interface SafeImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  fallbackTitle?: string;
}

export function SafeImage({
  fallbackTitle = 'The Greek Plumber',
  className = '',
  alt = '',
  ...props
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt || fallbackTitle}
        className={`flex flex-col items-center justify-center gap-3 bg-[#E5F3FA] text-[#075078] p-6 text-center ${className}`}
      >
        <Wrench className="w-7 h-7 opacity-70" aria-hidden="true" />
        <span className="font-display font-bold text-sm tracking-wide uppercase">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      {...props}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
