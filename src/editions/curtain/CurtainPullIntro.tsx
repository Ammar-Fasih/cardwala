import React, { useCallback, useRef, useState } from 'react';
import { ChevronsLeftRight, Volume2 } from 'lucide-react';
import { MandalaCrest } from '../royal/components/RoyalOrnaments';

interface Props {
  monogram: string;
  groomFull: string;
  brideFull: string;
  blessingTransliteration: string;
  weddingDateDisplay: string;
  stage: 'closed' | 'opening' | 'fading' | 'done';
  onOpen: (withMusic: boolean) => void;
}

const DRAG_THRESHOLD_PX = 80;

export const CurtainPullIntro: React.FC<Props> = ({
  monogram,
  groomFull,
  brideFull,
  blessingTransliteration,
  weddingDateDisplay,
  stage,
  onOpen,
}) => {
  const [dragAmount, setDragAmount] = useState(0);
  const [dragging, setDragging] = useState(false);
  const startXRef = useRef(0);
  const sideRef = useRef<'left' | 'right' | 'center'>('center');
  const movedRef = useRef(false);

  const finish = useCallback((withMusic: boolean) => {
    if (stage !== 'closed') return;
    setDragging(false);
    setDragAmount(100);
    onOpen(withMusic);
  }, [onOpen, stage]);

  const onDown = (e: React.PointerEvent<HTMLElement>, side: 'left' | 'right' | 'center') => {
    if (stage !== 'closed') return;
    e.currentTarget.setPointerCapture(e.pointerId);
    startXRef.current = e.clientX;
    sideRef.current = side;
    movedRef.current = false;
    setDragging(true);
  };

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!dragging || stage !== 'closed') return;
    const raw = e.clientX - startXRef.current;
    const pull = sideRef.current === 'left' ? -raw : sideRef.current === 'right' ? raw : Math.abs(raw);
    if (Math.abs(raw) > 6) movedRef.current = true;
    const clamped = Math.max(0, Math.min(DRAG_THRESHOLD_PX * 1.4, pull));
    setDragAmount((clamped / DRAG_THRESHOLD_PX) * 34);
    if (clamped >= DRAG_THRESHOLD_PX) {
      e.currentTarget.releasePointerCapture(e.pointerId);
      finish(true);
    }
  };

  const onUp = (e: React.PointerEvent<HTMLElement>) => {
    if (!dragging) return;
    setDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
    if (!movedRef.current || dragAmount >= 24) finish(true);
    else setDragAmount(0);
  };

  if (stage === 'done') return null;

  const isOpen = stage === 'opening' || stage === 'fading';
  const pct = isOpen ? 104 : dragAmount;
  const frac = Math.min(1, pct / 100);
  const scaleX = 1 - frac * 0.14;
  const transition = dragging ? 'none' : 'transform 1300ms cubic-bezier(0.22, 1, 0.36, 1)';

  return (
    <div
      className={`fixed inset-0 z-50 overflow-hidden transition-opacity duration-700 ${isOpen ? 'pointer-events-none' : 'pointer-events-auto'} ${stage === 'fading' ? 'opacity-0' : 'opacity-100'}`}
      role="dialog"
      aria-modal="true"
    >
      {/* Left Pleated Curtain */}
      <div
        onPointerDown={(e) => onDown(e, 'left')}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        className="stage-curtain-left absolute inset-y-0 left-0 z-20 w-[51%] cursor-grab touch-none select-none border-r border-gold-300/65 shadow-[14px_0_48px_rgba(0,0,0,0.84)] active:cursor-grabbing"
        style={{ transform: `translate3d(${-pct}%, 0, 0) scaleX(${scaleX})`, transition }}
      >
        <div className="pointer-events-none absolute inset-y-0 right-2.5 w-[2px] bg-gradient-to-b from-gold-200/75 via-gold-400/70 to-gold-500/45" />
        <div className="pointer-events-none absolute top-[54%] right-0 flex items-center" aria-hidden="true">
          <span className="h-[3px] w-16 rounded-l-full bg-gradient-to-r from-transparent via-gold-400 to-gold-200 sm:w-28" />
          <svg width="26" height="54" viewBox="0 0 28 58" fill="none" className="tassel-sway -ml-2 mt-9 shrink-0">
            <circle cx="14" cy="6" r="4.5" fill="#ebd091" /><path d="M9 12H19L22 24H6L9 12Z" fill="#d6ad60" /><path d="M7 24L4 52C8 55 20 55 24 52L21 24H7Z" fill="#8b1b35" />
          </svg>
        </div>
      </div>

      {/* Right Pleated Curtain */}
      <div
        onPointerDown={(e) => onDown(e, 'right')}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        className="stage-curtain-right absolute inset-y-0 right-0 z-20 w-[51%] cursor-grab touch-none select-none border-l border-gold-300/65 shadow-[-14px_0_48px_rgba(0,0,0,0.84)] active:cursor-grabbing"
        style={{ transform: `translate3d(${pct}%, 0, 0) scaleX(${scaleX})`, transition }}
      >
        <div className="pointer-events-none absolute inset-y-0 left-2.5 w-[2px] bg-gradient-to-b from-gold-200/75 via-gold-400/70 to-gold-500/45" />
        <div className="pointer-events-none absolute top-[54%] left-0 flex flex-row-reverse items-center" aria-hidden="true">
          <span className="h-[3px] w-16 rounded-r-full bg-gradient-to-l from-transparent via-gold-400 to-gold-200 sm:w-28" />
          <svg width="26" height="54" viewBox="0 0 28 58" fill="none" className="tassel-sway -mr-2 mt-9 shrink-0">
            <circle cx="14" cy="6" r="4.5" fill="#ebd091" /><path d="M9 12H19L22 24H6L9 12Z" fill="#d6ad60" /><path d="M7 24L4 52C8 55 20 55 24 52L21 24H7Z" fill="#8b1b35" />
          </svg>
        </div>
      </div>

      {/* Top Royal Valance */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-30 transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{ transform: isOpen ? 'translate3d(0, -110%, 0)' : 'translate3d(0, 0, 0)' }}
      >
        <div className="stage-valance h-14 w-full border-b-2 border-gold-300/65 shadow-xl sm:h-16" />
        <div className="valance-fringe h-3 w-full" />
      </div>

      {/* Center Seal & Action */}
      <div
        className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center px-6 text-center transition-all duration-500"
        style={{ opacity: isOpen ? 0 : Math.max(0, 1 - frac * 2.2), transform: `scale(${1 - frac * 0.14})` }}
      >
        <p className="mb-5 font-serif text-base italic text-gold-200">{blessingTransliteration}</p>
        <button
          type="button"
          onPointerDown={(e) => onDown(e, 'center')}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          aria-label="Pull curtains apart or tap to open"
          className="pointer-events-auto group relative mb-6 flex h-44 w-44 cursor-grab touch-none select-none items-center justify-center rounded-full"
        >
          <span className="seal-halo pointer-events-none absolute inset-0 rounded-full bg-radial from-gold-400/28 to-transparent" />
          <MandalaCrest size={184} className="pointer-events-none absolute text-gold-300/80 transition-transform duration-700 group-hover:rotate-12" />
          <span className="relative flex h-28 w-28 items-center justify-center rounded-full border border-gold-300/90 bg-gradient-to-br from-[#62152b] via-[#340815] to-[#1a050b] shadow-2xl">
            <span className="gold-shimmer font-serif text-3xl font-semibold">{monogram}</span>
          </span>
        </button>
        <div className="mb-3 inline-flex items-center gap-2 text-xs text-gold-200/95">
          <ChevronsLeftRight className="h-4 w-4" />
          Swipe curtains apart or tap to open
        </div>
        <h1 className="font-serif text-3xl font-medium text-ivory-100 sm:text-4xl">{groomFull} &amp; {brideFull}</h1>
        <p className="mt-1.5 text-sm text-ivory-300">{weddingDateDisplay}</p>
        <button type="button" onClick={() => finish(true)} className="pointer-events-auto mt-7 inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full bg-gradient-to-b from-[#ebd091] via-[#d6ad60] to-[#b58434] px-8 text-sm font-semibold text-[#1a060c] shadow-xl">
          <Volume2 className="h-4 w-4" />Pull Curtains Open
        </button>
        <button type="button" onClick={() => finish(false)} className="pointer-events-auto mt-2.5 min-h-[40px] cursor-pointer text-xs text-ivory-300 underline decoration-gold-400/40 underline-offset-4">
          Open quietly without music
        </button>
      </div>
    </div>
  );
};
