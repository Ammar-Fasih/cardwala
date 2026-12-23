import React, { useCallback, useEffect, useRef, useState } from 'react';
import { CalendarPlus, ChevronDown, Download, ExternalLink, RotateCcw } from 'lucide-react';
import type { RoyalEvent } from '../config';
import { buildGoogleCalendarUrl, downloadIcsFile } from '../../../utils/calendar';
import { CornerFlourish, GoldDivider } from './RoyalOrnaments';

const PULL_THRESHOLD = 82;
const MAX_PULL = 128;

function computeCounter(targetIso: string) {
  const targetMs = new Date(targetIso).getTime();
  const now = Date.now();
  const isPast = now >= targetMs;
  const totalSeconds = Math.floor(Math.abs(targetMs - now) / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    isPast,
  };
}

export const TasselDateReveal: React.FC<{
  day: string;
  month: string;
  year: string;
  weekday: string;
  fullDateDisplay: string;
  targetIso: string;
  mainEvent: RoyalEvent;
  coupleLabel: string;
  onRevealed: () => void;
}> = ({ day, month, year, weekday, fullDateDisplay, targetIso, mainEvent, coupleLabel, onRevealed }) => {
  const [revealed, setRevealed] = useState(false);
  const [pullY, setPullY] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [calOpen, setCalOpen] = useState(false);
  const [savedIcs, setSavedIcs] = useState(false);
  const [counter, setCounter] = useState(() => computeCounter(targetIso));
  const startYRef = useRef(0);
  const movedRef = useRef(false);

  useEffect(() => {
    const id = window.setInterval(() => setCounter(computeCounter(targetIso)), 1000);
    return () => window.clearInterval(id);
  }, [targetIso]);

  const triggerReveal = useCallback(() => {
    if (revealed) return;
    setRevealed(true);
    setPullY(0);
    setDragging(false);
    onRevealed();
  }, [onRevealed, revealed]);

  const pad2 = (n: number) => String(n).padStart(2, '0');
  const progress = Math.min(1, pullY / PULL_THRESHOLD);
  const gcalUrl = buildGoogleCalendarUrl(mainEvent as unknown as Parameters<typeof buildGoogleCalendarUrl>[0], coupleLabel);

  return (
    <section id="date-reveal" className="relative mx-auto w-full max-w-4xl scroll-mt-6 px-5 py-16 sm:px-8 sm:py-24">
      <div className="text-center">
        <p className="text-xs font-medium tracking-[0.2em] text-gold-300">{revealed ? 'Save the Date' : 'Interactive Reveal'}</p>
        <h2 className="mt-3 font-serif text-4xl font-medium text-ivory-100 sm:text-5xl">
          {revealed ? 'The Wedding Date' : 'Pull the Tassel to Reveal'}
        </h2>
        <p className="mx-auto mt-2.5 max-w-md text-sm text-ivory-300">
          {revealed
            ? 'Marking the unforgettable day our families became one.'
            : 'Drag the silk tassel gently downward — or simply tap it — to unveil our wedding date.'}
        </p>
      </div>
      <GoldDivider className="my-8" />
      <div className="relative mx-auto max-w-2xl rounded-3xl border border-gold-400/32 bg-gradient-to-b from-[#230a13]/95 via-[#17060d]/96 to-[#0c1222]/96 px-6 pb-10 pt-0 shadow-[0_24px_60px_rgba(0,0,0,0.52)] sm:px-10 sm:pb-12">
        <CornerFlourish className="pointer-events-none absolute top-3 left-3 h-6 w-6 text-gold-300/65" />
        <CornerFlourish className="pointer-events-none absolute top-3 right-3 h-6 w-6 -scale-x-100 text-gold-300/65" />
        {!revealed ? (
          <div className="flex min-h-[330px] flex-col items-center">
            <div className="h-5 w-16 rounded-b-full border-x border-b border-gold-300/70 bg-gradient-to-b from-[#f0d494] to-[#9f7028]" aria-hidden="true" />
            <div className={dragging ? '' : 'tassel-sway'}>
              <div className="flex flex-col items-center">
                <div
                  className="h-24 w-[4px] origin-top rounded-full bg-gradient-to-b from-gold-300 via-gold-400 to-[#8f6021]"
                  style={{ transform: `scaleY(${1 + pullY / 115})`, transition: dragging ? 'none' : 'transform 380ms cubic-bezier(0.34,1.56,0.64,1)' }}
                />
                <button
                  type="button"
                  onPointerDown={(e) => {
                    e.currentTarget.setPointerCapture(e.pointerId);
                    startYRef.current = e.clientY;
                    movedRef.current = false;
                    setDragging(true);
                  }}
                  onPointerMove={(e) => {
                    if (!dragging) return;
                    const delta = e.clientY - startYRef.current;
                    if (Math.abs(delta) > 6) movedRef.current = true;
                    const clamped = Math.max(0, Math.min(MAX_PULL, delta));
                    setPullY(clamped);
                    if (clamped >= PULL_THRESHOLD) { e.currentTarget.releasePointerCapture(e.pointerId); triggerReveal(); }
                  }}
                  onPointerUp={(e) => {
                    if (!dragging) return;
                    setDragging(false);
                    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
                    if (!movedRef.current || pullY >= PULL_THRESHOLD * 0.72) triggerReveal();
                    else setPullY(0);
                  }}
                  aria-label="Pull or tap silk tassel to reveal date"
                  className="-mt-2 cursor-grab touch-none select-none active:cursor-grabbing"
                  style={{ transform: `translate3d(0, ${pullY}px, 0)`, transition: dragging ? 'none' : 'transform 420ms cubic-bezier(0.34,1.56,0.64,1)' }}
                >
                  <svg width="74" height="120" viewBox="0 0 74 124" fill="none" aria-hidden="true">
                    <circle cx="37" cy="10" r="7" fill="#ebd091" stroke="#fff3cf" strokeWidth="1" />
                    <path d="M27 27C27 22 47 22 47 27L52 44C44 48 30 48 22 44L27 27Z" fill="#d6ad60" />
                    <path d="M24 44L17 110C21 114 25 115 28 112L30 46Z" fill="#7c1831" />
                    <path d="M30 46L26 116C30 119 34 119 37 116L37 47Z" fill="#9a213d" />
                    <path d="M37 47L37 117C41 119 45 119 48 115L44 46Z" fill="#6b1429" />
                    <path d="M44 46L46 113C50 115 54 113 57 109L50 44Z" fill="#8f1e38" />
                    <path d="M37 47L37 115" stroke="#f6e4b8" strokeWidth="0.9" strokeOpacity="0.7" />
                  </svg>
                </button>
              </div>
            </div>
            <div className="mt-7 flex flex-col items-center gap-2">
              <div className="h-1.5 w-36 overflow-hidden rounded-full bg-gold-400/15">
                <div className="h-full origin-left rounded-full bg-gold-300" style={{ transform: `scaleX(${Math.max(0.08, progress)})` }} />
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs text-gold-200/90">
                <ChevronDown className="h-3.5 w-3.5" />
                Drag down or tap tassel
              </span>
            </div>
          </div>
        ) : (
          <div className="reveal-pop pt-10 text-center">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-gold-300">{weekday}</p>
            <div className="mt-4 flex flex-col items-center justify-center sm:flex-row sm:gap-7">
              <span className="font-serif text-xl uppercase tracking-[0.2em] text-ivory-300 sm:text-2xl">{month}</span>
              <span className="gold-shimmer font-serif text-7xl font-semibold leading-none tabular-nums sm:text-8xl">{day}</span>
              <span className="font-serif text-xl tracking-[0.2em] text-ivory-300 tabular-nums sm:text-2xl">{year}</span>
            </div>
            <p className="mt-3 text-sm text-gold-200">{fullDateDisplay}</p>
            <div className="mx-auto mt-8 max-w-lg">
              <p className="mb-3 text-xs text-ivory-300">{counter.isPast ? 'Happily Married · Time Since Our Wedding' : 'Countdown to the Ceremony'}</p>
              <div className="grid grid-cols-4 border-y border-gold-400/25 py-5">
                {[
                  { val: String(counter.days), lbl: 'Days' },
                  { val: pad2(counter.hours), lbl: 'Hours' },
                  { val: pad2(counter.minutes), lbl: 'Minutes' },
                  { val: pad2(counter.seconds), lbl: 'Seconds' },
                ].map((s, idx) => (
                  <div key={s.lbl} className={`flex flex-col items-center ${idx !== 0 ? 'border-l border-gold-400/20' : ''}`}>
                    <span className="gold-shimmer font-serif text-3xl font-semibold tabular-nums sm:text-5xl">{s.val}</span>
                    <span className="mt-1.5 text-[11px] text-ivory-300">{s.lbl}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setCalOpen((o) => !o)}
                  className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full bg-gradient-to-b from-[#ebd091] via-[#d6ad60] to-[#b58434] px-7 text-sm font-semibold text-[#1a060c]"
                >
                  <CalendarPlus className="h-4 w-4" />
                  {savedIcs ? 'Saved .ics' : 'Save to Calendar'}
                  <ChevronDown className="h-4 w-4" />
                </button>
                {calOpen && (
                  <div className="absolute bottom-full left-1/2 z-30 mb-2 w-52 -translate-x-1/2 rounded-xl border border-gold-400/35 bg-[#1b0810] p-1.5 shadow-xl">
                    <button
                      type="button"
                      onClick={() => {
                        downloadIcsFile(mainEvent as unknown as Parameters<typeof downloadIcsFile>[0], coupleLabel);
                        setSavedIcs(true);
                        setCalOpen(false);
                      }}
                      className="flex min-h-[44px] w-full cursor-pointer items-center gap-2 rounded-lg px-3 text-xs text-ivory-100 hover:bg-gold-400/15"
                    >
                      <Download className="h-3.5 w-3.5 text-gold-300" />
                      Download .ics File
                    </button>
                    <a
                      href={gcalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setCalOpen(false)}
                      className="flex min-h-[44px] w-full items-center gap-2 rounded-lg px-3 text-xs text-ivory-100 hover:bg-gold-400/15"
                    >
                      <ExternalLink className="h-3.5 w-3.5 text-gold-300" />
                      Google Calendar
                    </a>
                  </div>
                )}
              </div>
              <button
                type="button"
                onClick={() => { setRevealed(false); setPullY(0); }}
                className="inline-flex min-h-[46px] cursor-pointer items-center gap-1.5 rounded-full border border-ivory-300/25 px-5 text-xs text-ivory-300 hover:text-gold-200"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Pull Again
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
