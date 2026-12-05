import { useState } from 'react';
import type { VisualVariant } from '../types/travel.ts';

interface DestinationVisualProps {
  imageUrl?: string;
  imageAlt: string;
  title: string;
  subtitle?: string;
  visualVariant: VisualVariant;
  className?: string;
  priority?: boolean;
  width?: number;
  height?: number;
}

const VARIANT_PALETTES: Record<Exclude<VisualVariant, 'photo'>, { bg: string; accent: string }> = {
  'alpine-lake': { bg: 'from-[#0B2545] via-[#133863] to-[#1D4E7A]', accent: '#D4A85A' },
  'emerald-valley': { bg: 'from-[#0D2B3E] via-[#14454E] to-[#1D5B58]', accent: '#D4A85A' },
  'pine-ridge': { bg: 'from-[#11263C] via-[#1B3952] to-[#284D63]', accent: '#D4A85A' },
  'skyline-arch': { bg: 'from-[#0B2545] via-[#18355E] to-[#234876]', accent: '#D4A85A' },
  'coastal-limestone': { bg: 'from-[#0C2D48] via-[#145369] to-[#1B6E7D]', accent: '#D4A85A' },
  'caspian-flame': { bg: 'from-[#10203A] via-[#1C3154] to-[#2A4268]', accent: '#D4A85A' },
  'desert-heritage': { bg: 'from-[#1E2438] via-[#313347] to-[#4A424D]', accent: '#D4A85A' },
  'atoll-horizon': { bg: 'from-[#0B2D48] via-[#124D6E] to-[#1C6E8C]', accent: '#D4A85A' },
  'continental-grand': { bg: 'from-[#0B2545] via-[#192F50] to-[#273E5F]', accent: '#D4A85A' }
};

function VariantArtwork({
  variant,
  title,
  subtitle
}: {
  variant: Exclude<VisualVariant, 'photo'>;
  title: string;
  subtitle?: string;
}) {
  const palette = VARIANT_PALETTES[variant] || VARIANT_PALETTES['alpine-lake'];

  return (
    <div className={`relative w-full h-full bg-gradient-to-br ${palette.bg} text-white overflow-hidden select-none`}>
      <svg
        viewBox="0 0 400 300"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full opacity-35"
        aria-hidden="true"
      >
        <circle cx="320" cy="68" r="46" stroke={palette.accent} strokeWidth="1" fill="none" />
        <circle cx="320" cy="68" r="24" stroke={palette.accent} strokeWidth="0.8" strokeDasharray="3 4" fill="none" />
        {(variant === 'alpine-lake' || variant === 'emerald-valley' || variant === 'pine-ridge') && (
          <>
            <path d="M0 240 L95 145 L175 215 L260 120 L350 205 L400 170 L400 300 L0 300 Z" fill="rgba(255,255,255,0.10)" />
            <path d="M0 260 L125 185 L220 245 L315 168 L400 230 L400 300 L0 300 Z" fill="rgba(212,168,90,0.16)" />
          </>
        )}
        {(variant === 'skyline-arch' || variant === 'caspian-flame' || variant === 'continental-grand') && (
          <path
            d="M30 300 V190 H75 V300 M95 300 V140 H145 V300 M165 300 V110 H210 V300 M230 300 V165 H285 V300 M305 300 V135 H355 V300"
            stroke="rgba(212,168,90,0.45)"
            strokeWidth="1.2"
            fill="rgba(255,255,255,0.06)"
          />
        )}
        {(variant === 'coastal-limestone' || variant === 'atoll-horizon' || variant === 'desert-heritage') && (
          <>
            <path d="M0 225 Q 100 195 200 225 T 400 225 L400 300 L0 300 Z" fill="rgba(212,168,90,0.14)" />
            <path d="M0 250 Q 110 230 220 250 T 400 245 L400 300 L0 300 Z" fill="rgba(255,255,255,0.08)" />
          </>
        )}
      </svg>
      <div className="relative z-10 h-full w-full p-6 flex flex-col justify-end bg-gradient-to-t from-black/45 via-transparent to-transparent">
        <div className="w-10 h-0.5 bg-[#D4A85A] mb-3" />
        <p className="font-display text-2xl font-semibold tracking-tight text-white">{title}</p>
        {subtitle && <p className="text-xs text-slate-200 mt-1 line-clamp-1">{subtitle}</p>}
      </div>
    </div>
  );
}

export function DestinationVisual({
  imageUrl,
  imageAlt,
  title,
  subtitle,
  visualVariant,
  className = '',
  priority = false,
  width = 1200,
  height = 900
}: DestinationVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imageUrl && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-[#0B2545] ${className}`}>
        <img
          src={imageUrl}
          alt={imageAlt}
          width={width}
          height={height}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : 'auto'}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <VariantArtwork
        variant={visualVariant === 'photo' ? 'alpine-lake' : visualVariant}
        title={title}
        subtitle={subtitle}
      />
    </div>
  );
}
