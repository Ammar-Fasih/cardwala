import React from 'react';
import { Volume2 } from 'lucide-react';
import { CornerFlourish, GoldDivider, MandalaCrest } from '../royal/components/RoyalOrnaments';

interface Props {
  monogram: string;
  groomFull: string;
  brideFull: string;
  blessingArabic: string;
  blessingTransliteration: string;
  weddingDateDisplay: string;
  stage: 'closed' | 'opening' | 'fading' | 'done';
  onOpen: (withMusic: boolean) => void;
}

export const BookIntro: React.FC<Props> = ({
  monogram,
  groomFull,
  brideFull,
  blessingArabic,
  blessingTransliteration,
  weddingDateDisplay,
  stage,
  onOpen,
}) => {
  if (stage === 'done') return null;

  const isCoverOpen = stage === 'opening' || stage === 'fading';
  const isFading = stage === 'fading';

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_38%,#2b0b16_0%,#12050a_52%,#070a14_100%)] px-5 py-8 transition-opacity duration-700 ${isFading ? 'pointer-events-none opacity-0' : 'pointer-events-auto opacity-100'}`}
      role="dialog"
      aria-modal="true"
    >
      <p className={`mb-5 font-serif text-sm italic text-gold-200/90 transition-opacity duration-500 ${isCoverOpen ? 'opacity-0' : 'opacity-100'}`}>
        {blessingTransliteration}
      </p>

      <div className={`book-stage relative flex w-full max-w-[330px] items-center justify-center transition-transform duration-1000 sm:max-w-[360px] ${isFading ? 'scale-110' : isCoverOpen ? 'translate-x-4 scale-[1.02] sm:translate-x-10' : 'scale-100'}`}>
        <div className="book-3d relative aspect-[3/4.2] w-full rounded-r-xl">
          <div aria-hidden="true" className="book-page-edges absolute inset-y-[6px] -right-[10px] w-[12px] rounded-r-md border-y border-r border-gold-500/40 shadow-lg" />
          <div aria-hidden="true" className="absolute inset-0 rounded-l-sm rounded-r-xl border border-gold-500/35 bg-[#1b040c] shadow-2xl" />

          {/* Inner Cream Parchment Flyleaf */}
          <div className="book-flyleaf absolute inset-[5px] left-[16px] flex flex-col items-center justify-center rounded-r-lg border border-gold-500/30 px-6 text-center text-parchment-ink">
            <CornerFlourish className="pointer-events-none absolute top-3 left-3 h-5 w-5 text-gold-500/80" />
            <CornerFlourish className="pointer-events-none absolute top-3 right-3 h-5 w-5 -scale-x-100 text-gold-500/80" />
            <p dir="rtl" className="font-serif text-lg text-[#5e1b2c]">{blessingArabic}</p>
            <GoldDivider className="my-4 w-full max-w-[180px]" />
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#7a4f25]">The Wedding Of</p>
            <p className="mt-3 font-serif text-2xl font-semibold text-[#3d0e1c]">{groomFull}</p>
            <p className="my-1 font-serif text-xl italic text-[#8a5d29]">&amp;</p>
            <p className="font-serif text-2xl font-semibold text-[#3d0e1c]">{brideFull}</p>
            <GoldDivider className="my-4 w-full max-w-[180px]" />
            <p className="text-xs font-medium text-[#6b4220]">{weddingDateDisplay}</p>
          </div>

          <div aria-hidden="true" className="book-spine absolute inset-y-0 left-0 z-20 w-[20px] rounded-l-md border-r border-gold-400/35" />

          {/* 3D Hinged Velvet Cover */}
          <div
            className="book-cover-velvet absolute inset-y-0 left-[14px] right-0 z-30 flex flex-col items-center justify-between overflow-hidden rounded-r-xl border border-gold-400/55 px-6 py-8 shadow-2xl transition-transform duration-[1150ms] ease-[cubic-bezier(0.68,0.02,0.22,1)]"
            style={{ transform: isCoverOpen ? 'rotateY(-158deg)' : 'rotateY(0deg)' }}
          >
            {isCoverOpen && <div className="foil-sweep pointer-events-none absolute inset-y-0 -left-1/3 w-2/3 bg-gradient-to-r from-transparent via-gold-200/35 to-transparent" />}
            <div className="book-cover-back pointer-events-none absolute inset-0 rounded-l-xl" />
            <div className="pointer-events-none absolute inset-3 rounded-r-lg border border-gold-400/40" />
            <CornerFlourish className="pointer-events-none absolute top-4 left-4 h-6 w-6 text-gold-300/85" />
            <CornerFlourish className="pointer-events-none absolute top-4 right-4 h-6 w-6 -scale-x-100 text-gold-300/85" />
            <CornerFlourish className="pointer-events-none absolute bottom-4 left-4 h-6 w-6 -scale-y-100 text-gold-300/85" />
            <CornerFlourish className="pointer-events-none absolute right-4 bottom-4 h-6 w-6 -scale-x-100 -scale-y-100 text-gold-300/85" />
            <p className="relative z-10 mt-2 text-[11px] font-medium tracking-[0.26em] text-gold-300/90">INVITATION</p>
            <button type="button" onClick={() => onOpen(true)} aria-label="Open book cover" className="group relative z-10 flex h-40 w-40 cursor-pointer items-center justify-center rounded-full">
              <span className="seal-halo pointer-events-none absolute inset-0 rounded-full bg-radial from-gold-400/22 to-transparent" />
              <MandalaCrest size={160} className="pointer-events-none absolute text-gold-300/75 transition-transform duration-700 group-hover:rotate-12" />
              <span className="relative flex h-24 w-24 items-center justify-center rounded-full border border-gold-300/85 bg-gradient-to-br from-[#61152b] via-[#340815] to-[#1a050b] shadow-xl">
                <span className="gold-shimmer font-serif text-3xl font-semibold">{monogram}</span>
              </span>
            </button>
            <div className="relative z-10 mb-2 text-center">
              <p className="font-serif text-xl font-medium text-ivory-100">{groomFull}</p>
              <p className="my-0.5 font-serif text-base italic text-gold-300">&amp;</p>
              <p className="font-serif text-xl font-medium text-ivory-100">{brideFull}</p>
            </div>
          </div>
        </div>
      </div>

      <div className={`mt-9 flex flex-col items-center transition-all duration-500 ${isCoverOpen ? 'pointer-events-none opacity-0' : 'opacity-100'}`}>
        <button type="button" onClick={() => onOpen(true)} className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full bg-gradient-to-b from-[#ebd091] via-[#d6ad60] to-[#b58434] px-8 text-sm font-semibold text-[#1a060c] shadow-xl">
          <Volume2 className="h-4 w-4" />Open Invitation
        </button>
        <button type="button" onClick={() => onOpen(false)} className="mt-2.5 min-h-[40px] cursor-pointer text-xs text-ivory-300 underline decoration-gold-400/40 underline-offset-4">
          Open quietly without music
        </button>
      </div>
    </div>
  );
};
