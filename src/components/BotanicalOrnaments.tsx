import React from 'react';

/** Fine brass hairline divider with delicate centered olive leaf diamond */
export const BrassDivider: React.FC<{ className?: string; dark?: boolean }> = ({
  className = '',
  dark = false,
}) => {
  const strokeColor = dark ? '#C8B079' : '#B89B5E';
  const leafColor = dark ? '#9EB19C' : '#5F715E';

  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span
        className="h-px flex-1 max-w-[96px]"
        style={{
          background: `linear-gradient(90deg, transparent, ${strokeColor}99)`,
        }}
      />
      <svg width="28" height="14" viewBox="0 0 28 14" fill="none" className="shrink-0">
        <path
          d="M14 7C10.5 3.2 6 3 2 7C6 11 10.5 10.8 14 7Z"
          stroke={leafColor}
          strokeWidth="0.9"
          fill={`${leafColor}22`}
        />
        <path
          d="M14 7C17.5 3.2 22 3 26 7C22 11 17.5 10.8 14 7Z"
          stroke={leafColor}
          strokeWidth="0.9"
          fill={`${leafColor}22`}
        />
        <circle cx="14" cy="7" r="1.8" fill={strokeColor} />
      </svg>
      <span
        className="h-px flex-1 max-w-[96px]"
        style={{
          background: `linear-gradient(90deg, ${strokeColor}99, transparent)`,
        }}
      />
    </div>
  );
};

/** Delicate olive-branch corner sprig SVG for cream stationery framing */
export const OliveCornerSprig: React.FC<{ className?: string; flipX?: boolean; flipY?: boolean }> = ({
  className = '',
  flipX = false,
  flipY = false,
}) => {
  const scaleTransform = `${flipX ? 'scaleX(-1)' : ''} ${flipY ? 'scaleY(-1)' : ''}`.trim();
  return (
    <svg
      width="68"
      height="68"
      viewBox="0 0 68 68"
      fill="none"
      className={className}
      style={scaleTransform ? { transform: scaleTransform } : undefined}
      aria-hidden="true"
    >
      {/* Fine stem curving gently along top-left corner */}
      <path
        d="M6 62C6 36 16 16 40 8C48 5.5 55 5 62 6"
        stroke="#5F715E"
        strokeWidth="1"
        strokeOpacity="0.65"
        strokeLinecap="round"
      />
      {/* Delicate olive leaves */}
      <path
        d="M14 39C7 34 6 25 13 22C17 27 17 33 14 39Z"
        stroke="#5F715E"
        strokeWidth="0.9"
        fill="rgba(125, 143, 123, 0.2)"
      />
      <path
        d="M21 28C22 19 29 14 35 17C32 23 26 27 21 28Z"
        stroke="#5F715E"
        strokeWidth="0.9"
        fill="rgba(125, 143, 123, 0.22)"
      />
      <path
        d="M32 14C34 7 42 5 47 9C43 13 37 15 32 14Z"
        stroke="#5F715E"
        strokeWidth="0.85"
        fill="rgba(125, 143, 123, 0.16)"
      />
      <path
        d="M11 49C17 44 24 44 28 49C22 52 16 52 11 49Z"
        stroke="#5F715E"
        strokeWidth="0.85"
        fill="rgba(125, 143, 123, 0.16)"
      />
      {/* Small muted brass olive buds */}
      <circle cx="24" cy="34" r="1.8" fill="#B89B5E" fillOpacity="0.78" />
      <circle cx="43" cy="18" r="1.6" fill="#B89B5E" fillOpacity="0.72" />
      <circle cx="15" cy="15" r="1.3" fill="#B89B5E" fillOpacity="0.6" />
    </svg>
  );
};

/** Small botanical olive wreath emblem for monogram crest */
export const BotanicalWreath: React.FC<{ className?: string; size?: number }> = ({
  className = '',
  size = 160,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 180 180"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <circle cx="90" cy="90" r="82" stroke="#B89B5E" strokeWidth="0.8" strokeOpacity="0.55" />
    <circle
      cx="90"
      cy="90"
      r="76"
      stroke="#5F715E"
      strokeWidth="0.8"
      strokeOpacity="0.45"
      strokeDasharray="2 5"
    />
    {/* Left wreath arc leaves */}
    {[-55, -35, -15, 5, 25, 45, 65].map((angle, i) => (
      <g key={`l-${i}`} transform={`rotate(${angle} 90 90)`}>
        <path
          d="M14 90C18 82 24 81 28 87C23 92 18 93 14 90Z"
          stroke="currentColor"
          strokeWidth="0.85"
          fill="currentColor"
          fillOpacity="0.14"
        />
      </g>
    ))}
    {/* Right wreath arc leaves */}
    {[-55, -35, -15, 5, 25, 45, 65].map((angle, i) => (
      <g key={`r-${i}`} transform={`scale(-1, 1) translate(-180, 0) rotate(${angle} 90 90)`}>
        <path
          d="M14 90C18 82 24 81 28 87C23 92 18 93 14 90Z"
          stroke="currentColor"
          strokeWidth="0.85"
          fill="currentColor"
          fillOpacity="0.14"
        />
      </g>
    ))}
  </svg>
);

/** Subtle brass horizontal olive branch header ornament */
export const OliveBranchRule: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    width="124"
    height="22"
    viewBox="0 0 124 22"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M8 11C34 9 90 9 116 11"
      stroke="#5F715E"
      strokeWidth="0.9"
      strokeOpacity="0.6"
      strokeLinecap="round"
    />
    <path d="M32 10C28 5 22 4 19 8C24 10 28 11 32 10Z" fill="rgba(125,143,123,0.28)" stroke="#5F715E" strokeWidth="0.7" />
    <path d="M46 10C43 16 37 18 34 14C39 11 42 10 46 10Z" fill="rgba(125,143,123,0.24)" stroke="#5F715E" strokeWidth="0.7" />
    <path d="M92 10C96 5 102 4 105 8C100 10 96 11 92 10Z" fill="rgba(125,143,123,0.28)" stroke="#5F715E" strokeWidth="0.7" />
    <path d="M78 10C81 16 87 18 90 14C85 11 82 10 78 10Z" fill="rgba(125,143,123,0.24)" stroke="#5F715E" strokeWidth="0.7" />
    <circle cx="62" cy="9.5" r="2.1" fill="#B89B5E" fillOpacity="0.85" />
    <circle cx="54" cy="9.5" r="1.2" fill="#B89B5E" fillOpacity="0.55" />
    <circle cx="70" cy="9.5" r="1.2" fill="#B89B5E" fillOpacity="0.55" />
  </svg>
);
