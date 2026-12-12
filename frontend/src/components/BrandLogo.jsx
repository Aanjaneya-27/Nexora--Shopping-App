import React from 'react';

export default function BrandLogo({ variant = 'header', subtitle = 'Express Plus' }) {
  const isDarkSurface = variant === 'header' || variant === 'footer' || variant === 'auth';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      {/* Custom Geometric Shopping Bag + 'N' Monogram Emblem */}
      <svg
        width="36"
        height="36"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 drop-shadow-sm"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="nexoraLogoGrad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="55%" stopColor="#6366F1" />
            <stop offset="100%" stopColor="#E11D48" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="36" height="36" rx="10" fill="url(#nexoraLogoGrad)" />
        {/* Stylized Bag Handle */}
        <path
          d="M15 14V11.5C15 9.01472 17.0147 7 19.5 7H20.5C22.9853 7 25 9.01472 25 11.5V14"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Crisp Bag Silhouette + Stylized 'N' Monogram */}
        <path
          d="M11.5 14.5H28.5L27 29.5C26.86 30.9 25.68 32 24.27 32H15.73C14.32 32 13.14 30.9 13 29.5L11.5 14.5Z"
          fill="#FFFFFF"
          fillOpacity="0.18"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M16.5 27V19L23.5 27V19"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Accent Spark Dot */}
        <circle cx="29" cy="11" r="3" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1.2" />
      </svg>

      <div className="flex flex-col leading-none gap-0.5">
        <div className="flex items-baseline">
          <span
            className={`font-headline text-[20px] font-extrabold tracking-tight ${
              isDarkSurface ? 'text-white' : 'text-royal-blue'
            }`}
          >
            Nex<span className="text-warm-yellow">ora</span>
          </span>
        </div>
        {subtitle && (
          <span
            className={`font-label text-[10.5px] tracking-wide flex items-center gap-1 ${
              isDarkSurface ? 'text-white/85' : 'text-light-on-surface-variant'
            }`}
          >
            <span>{subtitle}</span>
            <svg width="9" height="9" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path
                d="M6 0.5L7.4 4.6L11.5 6L7.4 7.4L6 11.5L4.6 7.4L0.5 6L4.6 4.6L6 0.5Z"
                fill="#38BDF8"
              />
            </svg>
          </span>
        )}
      </div>
    </div>
  );
}
