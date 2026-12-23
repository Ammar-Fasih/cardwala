import React from 'react';

export const GoldDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
    <span className="h-px flex-1 max-w-[110px] gold-divider" />
    <svg width="26" height="16" viewBox="0 0 26 16" fill="none" className="shrink-0 text-gold-400">
      <path d="M13 1L16.2 8L13 15L9.8 8L13 1Z" stroke="currentColor" strokeWidth="1" fill="rgba(214, 173, 96, 0.2)" />
      <path d="M2 8C5 5.2 7.5 5.2 9.8 8C7.5 10.8 5 10.8 2 8Z" stroke="currentColor" strokeWidth="0.9" />
      <path d="M24 8C21 5.2 18.5 5.2 16.2 8C18.5 10.8 21 10.8 24 8Z" stroke="currentColor" strokeWidth="0.9" />
      <circle cx="13" cy="8" r="1.4" fill="#f6e4b8" />
    </svg>
    <span className="h-px flex-1 max-w-[110px] gold-divider" />
  </div>
);

export const MandalaCrest: React.FC<{ className?: string; size?: number }> = ({ className = '', size = 180 }) => (
  <svg width={size} height={size} viewBox="0 0 200 200" fill="none" className={className} aria-hidden="true">
    <circle cx="100" cy="100" r="94" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.45" />
    <circle cx="100" cy="100" r="82" stroke="currentColor" strokeWidth="0.7" strokeOpacity="0.35" strokeDasharray="3 5" />
    <circle cx="100" cy="100" r="64" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.5" />
    {Array.from({ length: 12 }).map((_, i) => (
      <g key={i} transform={`rotate(${i * 30} 100 100)`}>
        <path d="M100 16C106 28 109 36 100 46C91 36 94 28 100 16Z" stroke="currentColor" strokeWidth="0.85" strokeOpacity="0.55" fill="rgba(214, 173, 96, 0.06)" />
        <circle cx="100" cy="10" r="1.8" fill="currentColor" fillOpacity="0.65" />
      </g>
    ))}
  </svg>
);

export const MughalArchFrame: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 420 620" fill="none" preserveAspectRatio="xMidYMin slice" className={className} aria-hidden="true">
    <path d="M28 620V220C28 178 44 152 64 132C64 108 82 88 108 82C118 58 144 40 174 36C188 18 202 8 210 4C218 8 232 18 246 36C276 40 302 58 312 82C338 88 356 108 356 132C376 152 392 178 392 220V620" stroke="url(#archGold)" strokeWidth="1.4" strokeOpacity="0.62" />
    <path d="M40 620V224C40 186 54 162 74 144C74 122 90 104 114 98C124 74 148 56 178 52C191 35 202 25 210 21C218 25 229 35 242 52C272 56 296 74 306 98C330 104 346 122 346 144C366 162 380 186 380 224V620" stroke="url(#archGold)" strokeWidth="0.7" strokeOpacity="0.34" strokeDasharray="4 6" />
    <circle cx="210" cy="4" r="3" fill="#f6e4b8" fillOpacity="0.85" />
    <defs>
      <linearGradient id="archGold" x1="210" y1="0" x2="210" y2="620" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#f6e4b8" />
        <stop offset="45%" stopColor="#d6ad60" />
        <stop offset="100%" stopColor="#d6ad60" stopOpacity="0" />
      </linearGradient>
    </defs>
  </svg>
);

export const DiyaLamp: React.FC<{ className?: string; delay?: string }> = ({ className = '', delay = '0s' }) => (
  <svg width="28" height="26" viewBox="0 0 28 26" fill="none" className={className} aria-hidden="true">
    <g className="diya-flame" style={{ animationDelay: delay, transformOrigin: '14px 13px' }}>
      <ellipse cx="14" cy="9" rx="6" ry="7" fill="rgba(255, 198, 92, 0.22)" />
      <path d="M14 2C16.2 5.6 17 8.4 17 10.6C17 12.6 15.7 13.8 14 13.8C12.3 13.8 11 12.6 11 10.6C11 8.4 11.8 5.6 14 2Z" fill="#f7b749" />
      <path d="M14 5.5C15.1 7.6 15.5 9.2 15.5 10.5C15.5 11.6 14.8 12.3 14 12.3C13.2 12.3 12.5 11.6 12.5 10.5C12.5 9.2 12.9 7.6 14 5.5Z" fill="#fff4cf" />
    </g>
    <path d="M4 15.5C6.5 14.5 9.8 14.2 14 14.2C18.2 14.2 21.5 14.5 24 15.5C22.4 20.4 19 22.8 14 22.8C9 22.8 5.6 20.4 4 15.5Z" fill="#8e5f23" stroke="#ebd091" strokeWidth="0.9" />
    <path d="M9 22.8H19" stroke="#d6ad60" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

export const CornerFlourish: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg width="26" height="26" viewBox="0 0 26 26" fill="none" className={className} aria-hidden="true">
    <path d="M1 25V9C1 4.58 4.58 1 9 1H25" stroke="currentColor" strokeWidth="1" strokeOpacity="0.65" />
    <path d="M5 20V10C5 7.24 7.24 5 10 5H20" stroke="currentColor" strokeWidth="0.6" strokeOpacity="0.38" />
    <circle cx="9.5" cy="9.5" r="1.4" fill="currentColor" fillOpacity="0.7" />
  </svg>
);
