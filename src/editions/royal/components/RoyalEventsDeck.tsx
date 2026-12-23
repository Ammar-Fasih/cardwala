import React, { useState } from 'react';
import { CalendarPlus, Check, Copy, MapPin, MessageCircle, Shirt } from 'lucide-react';
import type { RoyalEvent } from '../config';
import { downloadIcsFile } from '../../../utils/calendar';
import { CornerFlourish, GoldDivider } from './RoyalOrnaments';

const ACCENTS = {
  emerald: { border: 'border-emerald-400/35', surface: 'from-[#0d241b]/95 to-[#0c0e14]/96', badge: 'border-emerald-300/45 bg-emerald-400/12 text-emerald-100', kicker: 'text-emerald-200' },
  crimson: { border: 'border-gold-400/38', surface: 'from-[#2e0c18]/95 to-[#0e0b14]/96', badge: 'border-gold-300/50 bg-gold-400/14 text-gold-200', kicker: 'text-gold-200' },
  sapphire: { border: 'border-sky-300/30', surface: 'from-[#101c34]/95 to-[#0a0c14]/96', badge: 'border-sky-200/40 bg-sky-300/12 text-sky-100', kicker: 'text-sky-200' },
};

export const RoyalEventsDeck: React.FC<{ events: RoyalEvent[]; coupleLabel: string; whatsappNumber: string }> = ({
  events,
  coupleLabel,
  whatsappNumber,
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [savedId, setSavedId] = useState<string | null>(null);

  const handleCopy = async (ev: RoyalEvent) => {
    try {
      await navigator.clipboard.writeText(`${ev.venueName}, ${ev.address}, ${ev.city}`);
      setCopiedId(ev.id);
      window.setTimeout(() => setCopiedId(null), 2200);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <section id="events" className="mx-auto w-full max-w-6xl scroll-mt-6 px-5 py-14 sm:px-8 sm:py-20">
      <div className="text-center">
        <p className="text-xs font-medium tracking-[0.2em] text-gold-300">Functions &amp; Dress Codes</p>
        <h2 className="mt-3 font-serif text-4xl font-medium text-ivory-100 sm:text-5xl">Events Schedule</h2>
      </div>
      <GoldDivider className="my-7" />
      <div className="grid grid-cols-1 items-stretch gap-7 md:grid-cols-3 lg:gap-8">
        {events.map((ev) => {
          const st = ACCENTS[ev.accent];
          return (
            <article key={ev.id} className={`relative flex h-full flex-col rounded-2xl border ${st.border} bg-gradient-to-b ${st.surface} shadow-[0_18px_46px_rgba(0,0,0,0.48)]`}>
              <CornerFlourish className="pointer-events-none absolute top-2 left-2 z-10 h-5 w-5 text-gold-300/70" />
              <div className="relative aspect-[4/3] overflow-hidden rounded-t-2xl">
                <img src={ev.imageUrl} alt={ev.imageAlt} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#12060c] via-transparent to-transparent" />
                <p className={`absolute bottom-3 left-5 text-xs font-medium ${st.kicker}`}>{ev.orderLabel} · {ev.subtitle}</p>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-serif text-3xl font-medium text-ivory-100">{ev.title}</h3>
                <div className="mt-3">
                  <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${st.badge}`}>
                    <Shirt className="h-3.5 w-3.5" />
                    {ev.dressCodeShort}
                  </span>
                </div>
                <p className="mt-3 text-sm text-ivory-300">{ev.description}</p>
                <dl className="mt-5 space-y-2 border-t border-gold-400/18 pt-4 text-sm">
                  <div className="flex justify-between gap-3"><dt className="text-ivory-400">Date</dt><dd className="text-right text-ivory-100">{ev.dateDisplay}</dd></div>
                  <div className="flex justify-between gap-3"><dt className="text-ivory-400">Time</dt><dd className="text-right tabular-nums text-ivory-100">{ev.timeDisplay}</dd></div>
                  <div className="flex justify-between gap-3"><dt className="text-ivory-400">Venue</dt><dd className="text-right text-ivory-100">{ev.venueName}</dd></div>
                </dl>
                <div className="mt-auto grid grid-cols-2 gap-2 pt-5">
                  <a href={ev.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-gold-400/45 bg-gold-400/12 text-xs text-gold-200 hover:bg-gold-400/22">
                    <MapPin className="h-3.5 w-3.5" />Maps
                  </a>
                  <button type="button" onClick={() => handleCopy(ev)} className="inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-ivory-300/22 bg-white/[0.04] text-xs text-ivory-100">
                    {copiedId === ev.id ? <Check className="h-3.5 w-3.5 text-emerald-300" /> : <Copy className="h-3.5 w-3.5" />}
                    {copiedId === ev.id ? 'Copied' : 'Copy Address'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      downloadIcsFile(ev as unknown as Parameters<typeof downloadIcsFile>[0], coupleLabel);
                      setSavedId(ev.id);
                      window.setTimeout(() => setSavedId(null), 2200);
                    }}
                    className="inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-ivory-300/22 bg-white/[0.04] text-xs text-ivory-100"
                  >
                    <CalendarPlus className="h-3.5 w-3.5" />
                    {savedId === ev.id ? 'Saved .ics' : 'Save .ics'}
                  </button>
                  <a
                    href={`https://wa.me/${whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(`Assalam-o-Alaikum! Replying for ${coupleLabel}'s ${ev.title}.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-[#25D366]/40 bg-[#25D366]/10 text-xs text-[#a3f3bf]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />WhatsApp
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
