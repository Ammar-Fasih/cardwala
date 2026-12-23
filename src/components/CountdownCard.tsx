import React, { useEffect, useRef, useState } from 'react';
import { CalendarPlus, ChevronDown, Download, ExternalLink, MapPin, MessageCircle } from 'lucide-react';
import type { WeddingEvent } from '../types';
import { buildGoogleCalendarUrl, downloadIcsFile } from '../utils/calendar';
import { BrassDivider } from './BotanicalOrnaments';

interface CountdownCardProps {
  mode: 'anniversary' | 'countdown';
  targetIso: string;
  dateDisplay: string;
  mainEvent: WeddingEvent;
  coupleLabel: string;
}

interface TimerParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function computeParts(targetIso: string, mode: 'anniversary' | 'countdown'): TimerParts {
  const targetMs = new Date(targetIso).getTime();
  const now = Date.now();
  const rawDiff = mode === 'anniversary' ? now - targetMs : targetMs - now;
  const safeDiff = Math.max(0, rawDiff);
  const totalSeconds = Math.floor(safeDiff / 1000);

  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

function pad2(n: number) {
  return String(n).padStart(2, '0');
}

export const CountdownCard: React.FC<CountdownCardProps> = ({
  mode,
  targetIso,
  dateDisplay,
  mainEvent,
  coupleLabel,
}) => {
  const [parts, setParts] = useState<TimerParts>(() => computeParts(targetIso, mode));
  const [calOpen, setCalOpen] = useState(false);
  const [savedIcs, setSavedIcs] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setParts(computeParts(targetIso, mode));
    const id = window.setInterval(() => {
      setParts(computeParts(targetIso, mode));
    }, 1000);
    return () => window.clearInterval(id);
  }, [mode, targetIso]);

  useEffect(() => {
    if (!calOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setCalOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [calOpen]);

  const handleDownloadIcs = () => {
    downloadIcsFile(mainEvent, coupleLabel);
    setSavedIcs(true);
    setCalOpen(false);
    window.setTimeout(() => setSavedIcs(false), 2600);
  };

  const gcalUrl = buildGoogleCalendarUrl(mainEvent, coupleLabel);
  const isAnniversary = mode === 'anniversary';

  return (
    <section
      aria-label={isAnniversary ? 'Anniversary keepsake timer' : 'Wedding countdown timer'}
      className="mx-auto w-full max-w-4xl px-5 py-8 sm:px-8 sm:py-12"
    >
      {/* Single Intentional Dark Charcoal / Espresso Contrast Card */}
      <div className="relative rounded-[28px] border border-brass/35 bg-espresso px-6 py-10 text-center text-[#F5EFE4] shadow-[0_24px_56px_rgba(30,31,29,0.22)] sm:px-12 sm:py-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-[20px] border border-brass/18"
        />

        <p className="relative text-[11px] font-medium uppercase tracking-[0.24em] text-[#C8B079]">
          {isAnniversary ? 'Keepsake & Anniversary' : 'Counting Down'}
        </p>
        <h2 className="relative mt-2.5 font-serif text-3xl font-medium italic text-[#FBF7F0] sm:text-4xl">
          {isAnniversary ? 'Forever Since We Said Qubool Hai' : 'Until Our Wedding Day'}
        </h2>
        <p className="relative mt-1.5 text-sm text-[#D5CFC2]">{dateDisplay}</p>

        <BrassDivider dark className="relative my-7" />

        {/* Clean Tabular Timer */}
        <div
          className="relative mx-auto grid max-w-xl grid-cols-4 border-y border-brass/25 py-6 sm:py-8"
          role="timer"
          aria-live="off"
        >
          {[
            { value: String(parts.days), label: 'Days' },
            { value: pad2(parts.hours), label: 'Hours' },
            { value: pad2(parts.minutes), label: 'Minutes' },
            { value: pad2(parts.seconds), label: 'Seconds' },
          ].map((seg, idx) => (
            <div
              key={seg.label}
              className={`flex flex-col items-center px-1 ${
                idx !== 0 ? 'border-l border-brass/22' : ''
              }`}
            >
              <span className="font-serif text-3xl font-semibold leading-none tabular-nums text-[#FBF7F0] sm:text-5xl">
                {seg.value}
              </span>
              <span className="mt-2 text-[11px] tracking-wide text-[#B8B2A4] sm:text-xs">
                {seg.label}
              </span>
            </div>
          ))}
        </div>

        {/* One-Tap Quick Actions */}
        <div className="relative mt-8 flex flex-wrap items-center justify-center gap-3">
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setCalOpen((o) => !o)}
              aria-expanded={calOpen}
              className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-[#C8B079]/60 bg-[#F5EFE4] px-6 text-xs font-semibold text-espresso transition-colors hover:bg-[#E9E0CE]"
            >
              <CalendarPlus className="h-4 w-4 shrink-0" />
              {savedIcs ? 'Saved .ics' : 'Save to Calendar'}
              <ChevronDown
                className={`h-3.5 w-3.5 shrink-0 transition-transform ${calOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {calOpen && (
              <div className="absolute bottom-full left-1/2 z-30 mb-2 w-52 -translate-x-1/2 overflow-hidden rounded-xl border border-brass/40 bg-[#292B28] p-1.5 shadow-xl">
                <button
                  type="button"
                  onClick={handleDownloadIcs}
                  className="flex min-h-[44px] w-full cursor-pointer items-center gap-2.5 rounded-lg px-3 text-left text-xs font-medium text-[#F5EFE4] hover:bg-white/10"
                >
                  <Download className="h-3.5 w-3.5 shrink-0 text-[#C8B079]" />
                  Download .ics File
                </button>
                <a
                  href={gcalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setCalOpen(false)}
                  className="flex min-h-[44px] w-full items-center gap-2.5 rounded-lg px-3 text-left text-xs font-medium text-[#F5EFE4] hover:bg-white/10"
                >
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#C8B079]" />
                  Google Calendar
                </a>
              </div>
            )}
          </div>

          <a
            href={mainEvent.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] items-center gap-1.5 whitespace-nowrap rounded-full border border-[#F5EFE4]/28 px-5 text-xs font-medium text-[#F5EFE4] transition-colors hover:border-[#C8B079] hover:text-[#E6D3A5]"
          >
            <MapPin className="h-3.5 w-3.5 shrink-0" />
            Venue Map
          </a>

          <a
            href="#rsvp"
            className="inline-flex min-h-[46px] items-center gap-1.5 whitespace-nowrap rounded-full border border-sage/65 bg-sage/25 px-5 text-xs font-medium text-[#E5EFE3] transition-colors hover:bg-sage/40"
          >
            <MessageCircle className="h-3.5 w-3.5 shrink-0" />
            WhatsApp RSVP
          </a>
        </div>
      </div>
    </section>
  );
};
