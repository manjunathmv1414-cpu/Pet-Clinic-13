import React, { useState } from 'react';
import { IllustrationKey } from '../types';

export function ServiceMedicalIllustration({
  kind,
  className = 'w-12 h-12',
}: {
  kind: IllustrationKey;
  className?: string;
}) {
  switch (kind) {
    case 'consultation':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="1.25" strokeOpacity="0.25" />
          <path
            d="M20 20v12c0 6.627 5.373 12 12 12s12-5.373 12-12V20"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <circle cx="20" cy="18" r="2.5" fill="#E58D76" />
          <circle cx="44" cy="18" r="2.5" fill="#E58D76" />
          <path d="M32 44v6c0 3 2.5 5 5.5 5H43" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          <circle cx="46" cy="55" r="4" stroke="currentColor" strokeWidth="1.75" fill="#F2E4AD" />
        </svg>
      );
    case 'vaccination':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M32 10L49 17.5V31.5C49 42.5 41.7 51.6 32 55C22.3 51.6 15 42.5 15 31.5V17.5L32 10Z"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path d="M32 23V41M23 32H41" stroke="#E58D76" strokeWidth="2" strokeLinecap="round" />
          <circle cx="32" cy="32" r="14" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" strokeOpacity="0.35" />
        </svg>
      );
    case 'surgery':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="10" y="14" width="44" height="36" rx="10" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M15 34H23L27 23L33 43L38 30L41 34H49"
            stroke="#E58D76"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="46" cy="21" r="2.5" fill="#B9CEB9" />
        </svg>
      );
    case 'diagnostics':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="29" cy="29" r="16" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="29" cy="29" r="8" stroke="#E58D76" strokeWidth="1.4" strokeDasharray="3 3" />
          <circle cx="29" cy="29" r="2.5" fill="currentColor" />
          <path d="M41 41L53 53" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M10 18H16M10 40H16" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeOpacity="0.45" />
        </svg>
      );
    case 'dental':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M21 16C16.5 16 14 20.5 15.2 26.5C16.7 34.2 19.2 48 23.2 48C26.2 48 27.6 38.5 32 38.5C36.4 38.5 37.8 48 40.8 48C44.8 48 47.3 34.2 48.8 26.5C50 20.5 47.5 16 43 16C39 16 36.2 18.5 32 18.5C27.8 18.5 25 16 21 16Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M25 26C27 24.5 29.5 24.5 32 25.5" stroke="#E58D76" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'nutrition':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M18 44C18 30 28 18 46 16C45 34 35 45 18 44Z"
            stroke="currentColor"
            strokeWidth="1.6"
            fill="#B9CEB9"
            fillOpacity="0.25"
          />
          <path d="M18 44C26 36 33 29 44 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="24" cy="22" r="3" fill="#E58D76" />
        </svg>
      );
    case 'senior':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="20" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.3" />
          <path
            d="M32 16C23.163 16 16 23.163 16 32C16 40.837 23.163 48 32 48"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M32 23V32L39 36"
            stroke="#E58D76"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="45" cy="20" r="3" fill="#F2E4AD" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      );
    case 'emergency':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="22" stroke="#E58D76" strokeWidth="1.6" />
          <path d="M32 20V44M20 32H44" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="32" cy="32" r="27" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" strokeOpacity="0.35" />
        </svg>
      );
    case 'checkup':
    default:
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="16" y="12" width="32" height="40" rx="6" stroke="currentColor" strokeWidth="1.6" />
          <path d="M25 12V10C25 8.895 25.895 8 27 8H37C38.105 8 39 8.895 39 10V12" stroke="currentColor" strokeWidth="1.6" />
          <path d="M24 27L29.5 32.5L40 22" stroke="#E58D76" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M24 41H40" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.5" />
        </svg>
      );
  }
}

export function ArchitecturalBotanicalGraphic({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 420 280" fill="none" className={className} aria-hidden="true">
      <path
        d="M20 250C95 245 145 190 190 120C235 50 305 22 400 28"
        stroke="#B9CEB9"
        strokeWidth="1.5"
        strokeOpacity="0.55"
      />
      <path
        d="M60 260C135 230 185 170 240 125C295 80 355 75 410 85"
        stroke="#F2E4AD"
        strokeWidth="1"
        strokeDasharray="4 6"
        strokeOpacity="0.55"
      />
      <circle cx="190" cy="120" r="6" fill="#E58D76" />
      <circle cx="290" cy="70" r="4" fill="#F2E4AD" />
      <path
        d="M115 195C115 160 140 138 175 138C173 172 148 195 115 195Z"
        fill="#B9CEB9"
        fillOpacity="0.22"
      />
    </svg>
  );
}

export function EditorialImage({
  src,
  alt,
  title,
  subtitle,
  tone = 'teal',
  className = '',
  imgClassName = '',
}: {
  src?: string;
  alt: string;
  title: string;
  subtitle?: string;
  tone?: 'teal' | 'sage' | 'aqua' | 'sand';
  className?: string;
  imgClassName?: string;
}) {
  const [failed, setFailed] = useState(false);

  const toneMap = {
    teal: 'from-[#123F46] via-[#174F57] to-[#0E3136] text-[#F8F7F1]',
    sage: 'from-[#DCE7DC] via-[#B9CEB9] to-[#CADBC9] text-[#123F46]',
    aqua: 'from-[#E2EFEC] via-[#CEE3DE] to-[#BBD6D0] text-[#123F46]',
    sand: 'from-[#F2E4AD]/65 via-[#F8F7F1] to-[#E9E4D5] text-[#123F46]',
  }[tone];

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden bg-gradient-to-br ${toneMap} flex flex-col justify-between p-7 ${className}`}
      >
        <svg
          viewBox="0 0 240 240"
          fill="none"
          className="absolute -right-10 -bottom-10 w-64 h-64 opacity-20 pointer-events-none"
          aria-hidden="true"
        >
          <circle cx="120" cy="120" r="95" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="120" cy="120" r="65" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
          <path d="M120 45V195M45 120H195" stroke="currentColor" strokeWidth="1" />
        </svg>
        <div className="relative z-10 flex items-center justify-between text-xs tracking-wider uppercase opacity-75">
          <span>Kestrel Veterinary</span>
          <span className="font-mono-tabular">Clinical Archive</span>
        </div>
        <div className="relative z-10 mt-auto pt-10">
          <p className="font-display text-2xl leading-snug">{title}</p>
          {subtitle && <p className="text-sm mt-2 opacity-80">{subtitle}</p>}
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#E2EFEC] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
