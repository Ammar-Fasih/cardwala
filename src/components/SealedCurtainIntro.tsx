import React from 'react';
import { BotanicalWreath, OliveCornerSprig } from './BotanicalOrnaments';

interface SealedCurtainIntroProps {
  monogram: string;
  groomFull: string;
  brideFull: string;
  blessingTransliteration: string;
  weddingDateDisplay: string;
  stage: 'closed' | 'opening' | 'done';
  onOpen: () => void;
}

export const SealedCurtainIntro: React.FC<SealedCurtainIntroProps> = ({
  monogram,
  groomFull,
  brideFull,
  blessingTransliteration,
  weddingDateDisplay,
  stage,
  onOpen,
}) => {
  if (stage === 'done') return null;

  const isOpening = stage === 'opening';

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden ${
        isOpening ? 'pointer-events-none' : 'pointer-events-auto'
      }`}
      role="dialog"
      aria-modal="true"
      aria-label={`Wedding invitation for ${groomFull} and ${brideFull}`}
    >
      {/* Left Soft Cream Curtain Panel */}
      <div
        className="cream-curtain-left absolute inset-y-0 left-0 w-[51%] border-r border-brass/35 shadow-[10px_0_32px_rgba(35,38,35,0.12)] transition-transform duration-[1200ms] ease-[cubic-bezier(0.74,0,0.24,1)]"
        style={{
          transform: isOpening ? 'translate3d(-104%, 0, 0)' : 'translate3d(0, 0, 0)',
        }}
      >
        <div className="pointer-events-none absolute inset-y-0 right-2.5 w-px bg-brass/30" />
        <OliveCornerSprig className="pointer-events-none absolute top-4 left-4 h-14 w-14 opacity-60 sm:h-16 sm:w-16" />
        <OliveCornerSprig
          flipY
          className="pointer-events-none absolute bottom-4 left-4 h-14 w-14 opacity-60 sm:h-16 sm:w-16"
        />
      </div>

      {/* Right Soft Cream Curtain Panel */}
      <div
        className="cream-curtain-right absolute inset-y-0 right-0 w-[51%] border-l border-brass/35 shadow-[-10px_0_32px_rgba(35,38,35,0.12)] transition-transform duration-[1200ms] ease-[cubic-bezier(0.74,0,0.24,1)]"
        style={{
          transform: isOpening ? 'translate3d(104%, 0, 0)' : 'translate3d(0, 0, 0)',
        }}
      >
        <div className="pointer-events-none absolute inset-y-0 left-2.5 w-px bg-brass/30" />
        <OliveCornerSprig
          flipX
          className="pointer-events-none absolute top-4 right-4 h-14 w-14 opacity-60 sm:h-16 sm:w-16"
        />
        <OliveCornerSprig
          flipX
          flipY
          className="pointer-events-none absolute right-4 bottom-4 h-14 w-14 opacity-60 sm:h-16 sm:w-16"
        />
      </div>

      {/* Sage-Green Envelope Cover Band Behind Center Crest */}
      <div
        className="relative z-10 mx-4 flex w-full max-w-[350px] flex-col items-center rounded-[28px] border border-brass/45 bg-gradient-to-b from-[#7D8F7B] via-[#71836F] to-[#5F715E] px-7 py-10 text-center text-[#FBF7F0] shadow-[0_24px_60px_rgba(35,38,35,0.26)] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] sm:max-w-[390px] sm:py-12"
        style={{
          opacity: isOpening ? 0 : 1,
          transform: isOpening
            ? 'translate3d(0, 0, 0) scale(0.9)'
            : 'translate3d(0, 0, 0) scale(1)',
        }}
      >
        {/* Inner fine brass frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-[20px] border border-[#FBF7F0]/25"
        />

        <p className="relative font-script text-2xl tracking-wide text-[#F5EFE4]/95 sm:text-3xl">
          Wedding Invitation
        </p>
        <p className="relative mt-1 font-serif text-sm italic tracking-wide text-[#F5EFE4]/85">
          {blessingTransliteration}
        </p>

        {/* Circular Cream Crest & Monogram Seal */}
        <button
          type="button"
          onClick={onOpen}
          aria-label="Tap to open wedding invitation"
          className="group relative my-7 flex h-40 w-40 cursor-pointer items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBF7F0]"
        >
          <span
            aria-hidden="true"
            className="crest-ring pointer-events-none absolute inset-0 rounded-full border border-[#FBF7F0]/45"
          />
          <BotanicalWreath
            size={164}
            className="pointer-events-none absolute text-[#F5EFE4]/75 transition-transform duration-700 group-hover:rotate-6"
          />
          <span className="relative flex h-28 w-28 items-center justify-center rounded-full border border-brass/55 bg-[#FBF7F0] text-sage-deep shadow-[0_12px_28px_rgba(35,38,35,0.24),inset_0_1px_6px_rgba(184,155,94,0.18)] transition-transform duration-200 group-hover:scale-105 group-active:scale-95">
            <span className="font-serif text-3xl font-semibold tracking-wider text-ink">
              {monogram}
            </span>
          </span>
        </button>

        <h1 className="relative font-serif text-2xl font-medium italic leading-tight text-[#FBF7F0] sm:text-3xl">
          {groomFull}
        </h1>
        <span className="relative my-0.5 font-serif text-base italic text-[#E7DAC1]">&amp;</span>
        <p className="relative font-serif text-2xl font-medium italic leading-tight text-[#FBF7F0] sm:text-3xl">
          {brideFull}
        </p>

        <p className="relative mt-3 text-xs tracking-[0.18em] text-[#F5EFE4]/85 uppercase">
          {weddingDateDisplay}
        </p>

        <button
          type="button"
          onClick={onOpen}
          className="relative mt-7 inline-flex min-h-[48px] cursor-pointer items-center justify-center whitespace-nowrap rounded-full border border-[#FBF7F0]/45 bg-[#FBF7F0] px-9 py-3 text-sm font-medium tracking-wide text-ink shadow-[0_10px_24px_rgba(35,38,35,0.2)] transition-transform duration-200 hover:scale-[1.03] hover:bg-cream active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBF7F0]"
        >
          Tap to Open
        </button>
      </div>
    </div>
  );
};
