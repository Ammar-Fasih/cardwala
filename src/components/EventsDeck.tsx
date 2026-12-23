import React, { useEffect, useRef, useState } from 'react';
import {
  CalendarPlus,
  Check,
  ChevronDown,
  Copy,
  Download,
  ExternalLink,
  MapPin,
  MessageCircle,
  Shirt,
} from 'lucide-react';
import type { WeddingEvent } from '../types';
import { buildGoogleCalendarUrl, downloadIcsFile } from '../utils/calendar';
import { BrassDivider, OliveCornerSprig } from './BotanicalOrnaments';

interface EventsDeckProps {
  events: WeddingEvent[];
  coupleLabel: string;
  whatsappNumber: string;
}

const EventCardItem: React.FC<{
  event: WeddingEvent;
  coupleLabel: string;
  whatsappNumber: string;
  delayMs: number;
}> = ({ event, coupleLabel, whatsappNumber, delayMs }) => {
  const cardRef = useRef<HTMLElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [calOpen, setCalOpen] = useState(false);
  const [savedIcs, setSavedIcs] = useState(false);
  const [copiedAddr, setCopiedAddr] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            obs.disconnect();
          }
        });
      },
      { threshold: 0.12 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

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

  const handleCopyAddress = async () => {
    const addr = `${event.venueName}, ${event.address}, ${event.city}`;
    try {
      await navigator.clipboard.writeText(addr);
      setCopiedAddr(true);
      window.setTimeout(() => setCopiedAddr(false), 2400);
    } catch {
      setCopiedAddr(false);
    }
  };

  const handleDownloadIcs = () => {
    downloadIcsFile(event, coupleLabel);
    setSavedIcs(true);
    setCalOpen(false);
    window.setTimeout(() => setSavedIcs(false), 2600);
  };

  const gcalUrl = buildGoogleCalendarUrl(event, coupleLabel);
  const waHref = `https://wa.me/${whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(
    `Assalam-o-Alaikum! Checking in regarding ${coupleLabel}'s ${event.title} (${event.dateDisplay}).`,
  )}`;

  return (
    <article
      ref={cardRef}
      style={{ transitionDelay: visible ? `${delayMs}ms` : '0ms' }}
      className={`editorial-reveal ${visible ? 'is-visible' : ''} paper-grain group relative flex h-full flex-col rounded-3xl border border-brass/35 bg-parchment shadow-[0_14px_38px_rgba(35,38,35,0.07)]`}
    >
      <OliveCornerSprig className="pointer-events-none absolute top-2 left-2 z-10 h-11 w-11 opacity-55" />

      {/* Artwork Header */}
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-t-3xl bg-linen">
        {!imgFailed && event.imageUrl ? (
          <img
            src={event.imageUrl}
            alt={event.imageAlt}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-sage-soft text-sage-deep">
            <span className="font-serif text-2xl italic">{event.title}</span>
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col p-6">
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-sage-deep">
          {event.orderLabel}
          <span aria-hidden="true" className="mx-2 text-brass">·</span>
          {event.subtitle}
        </p>

        <h3 className="mt-1.5 font-serif text-3xl font-semibold leading-tight text-ink">
          {event.title}
        </h3>

        {/* Dress-Code Pill */}
        <div className="mt-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-sage/40 bg-sage-soft px-3 py-1 text-xs font-medium text-sage-deep">
            <Shirt className="h-3.5 w-3.5 shrink-0" />
            {event.dressCode}
          </span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-ink-muted">{event.description}</p>

        <dl className="mt-5 space-y-2.5 border-t border-brass/25 pt-4 text-sm">
          <div className="flex items-baseline justify-between gap-4">
            <dt className="shrink-0 text-ink-muted">Date</dt>
            <dd className="text-right font-medium text-ink">{event.dateDisplay}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-4">
            <dt className="shrink-0 text-ink-muted">Time</dt>
            <dd className="text-right font-medium tabular-nums text-ink">{event.timeDisplay}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-4">
            <dt className="shrink-0 text-ink-muted">Venue</dt>
            <dd className="text-right font-medium text-ink">
              {event.venueName}
              <span className="mt-0.5 block text-xs font-normal text-ink-muted">
                {event.address}, {event.city}
              </span>
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-4">
            <dt className="shrink-0 text-ink-muted">Palette</dt>
            <dd className="text-right text-xs text-ink-muted">{event.dressCodeNote}</dd>
          </div>
        </dl>

        {/* Actions */}
        <div className="mt-auto space-y-2 pt-5">
          <div className="grid grid-cols-2 gap-2">
            <a
              href={event.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-sage-deep/35 bg-sage-deep px-3 text-xs font-medium text-[#FBF7F0] transition-colors hover:bg-ink"
            >
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              Maps
            </a>
            <button
              type="button"
              onClick={handleCopyAddress}
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-brass/45 bg-cream px-3 text-xs font-medium text-ink transition-colors hover:border-sage hover:text-sage-deep"
            >
              {copiedAddr ? (
                <Check className="h-3.5 w-3.5 shrink-0 text-sage-deep" />
              ) : (
                <Copy className="h-3.5 w-3.5 shrink-0" />
              )}
              {copiedAddr ? 'Copied!' : 'Copy Address'}
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="relative" ref={menuRef}>
              <button
                type="button"
                onClick={() => setCalOpen((o) => !o)}
                aria-expanded={calOpen}
                className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-1 whitespace-nowrap rounded-xl border border-brass/40 bg-parchment px-2.5 text-xs font-medium text-ink transition-colors hover:bg-linen"
              >
                <CalendarPlus className="h-3.5 w-3.5 shrink-0 text-sage-deep" />
                {savedIcs ? 'Saved .ics' : 'Calendar'}
                <ChevronDown
                  className={`h-3.5 w-3.5 shrink-0 transition-transform ${calOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {calOpen && (
                <div className="absolute bottom-full left-0 z-30 mb-2 w-48 overflow-hidden rounded-xl border border-brass/40 bg-parchment p-1.5 shadow-[0_14px_30px_rgba(35,38,35,0.16)]">
                  <button
                    type="button"
                    onClick={handleDownloadIcs}
                    className="flex min-h-[44px] w-full cursor-pointer items-center gap-2 rounded-lg px-3 text-left text-xs font-medium text-ink hover:bg-sage-soft"
                  >
                    <Download className="h-3.5 w-3.5 shrink-0 text-sage-deep" />
                    Download .ics
                  </button>
                  <a
                    href={gcalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setCalOpen(false)}
                    className="flex min-h-[44px] w-full items-center gap-2 rounded-lg px-3 text-left text-xs font-medium text-ink hover:bg-sage-soft"
                  >
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 text-sage-deep" />
                    Google Calendar
                  </a>
                </div>
              )}
            </div>

            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-sage/45 bg-sage-soft px-2.5 text-xs font-medium text-sage-deep transition-colors hover:bg-sage hover:text-[#FBF7F0]"
            >
              <MessageCircle className="h-3.5 w-3.5 shrink-0" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </article>
  );
};

export const EventsDeck: React.FC<EventsDeckProps> = ({
  events,
  coupleLabel,
  whatsappNumber,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileLayout, setMobileLayout] = useState<'swipe' | 'stack'>('swipe');
  const scrollerRef = useRef<HTMLDivElement | null>(null);

  const goToSlide = (idx: number) => {
    setActiveIndex(idx);
    if (mobileLayout !== 'swipe') {
      setMobileLayout('swipe');
      window.requestAnimationFrame(() => {
        const el = scrollerRef.current?.children[idx] as HTMLElement | undefined;
        el?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      });
      return;
    }
    const el = scrollerRef.current?.children[idx] as HTMLElement | undefined;
    el?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  };

  const handleScroll = () => {
    const el = scrollerRef.current;
    if (!el || !el.clientWidth) return;
    const center = el.scrollLeft + el.clientWidth / 2;
    let closest = 0;
    let best = Infinity;
    Array.from(el.children).forEach((child, idx) => {
      const node = child as HTMLElement;
      const dist = Math.abs(center - (node.offsetLeft + node.offsetWidth / 2));
      if (dist < best) {
        best = dist;
        closest = idx;
      }
    });
    setActiveIndex(closest);
  };

  return (
    <section
      id="events"
      aria-labelledby="events-heading"
      className="mx-auto w-full max-w-6xl scroll-mt-6 px-5 py-16 sm:px-8 sm:py-22"
    >
      <div className="text-center">
        <p className="font-script text-3xl text-sage-deep sm:text-4xl">The Celebrations</p>
        <h2
          id="events-heading"
          className="mt-1 font-serif text-3xl font-semibold text-ink sm:text-4xl"
        >
          Events &amp; Dress Codes
        </h2>
        <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-ink-muted">
          Three warm gatherings honoring family, tradition, and new beginnings. Tap any card to open maps or save to your calendar.
        </p>
      </div>

      <BrassDivider className="my-7" />

      {/* Mobile Tab Switcher & View Toggle */}
      <div className="mb-5 flex flex-col items-center gap-3 md:hidden">
        <div
          className="flex w-full max-w-sm items-center gap-1 rounded-full border border-brass/35 bg-parchment p-1"
          role="tablist"
          aria-label="Wedding functions"
        >
          {events.map((ev, idx) => {
            const active = mobileLayout === 'swipe' && activeIndex === idx;
            return (
              <button
                key={ev.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => goToSlide(idx)}
                className={`min-h-[40px] flex-1 cursor-pointer whitespace-nowrap rounded-full px-2 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-sage-deep text-[#FBF7F0]'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {ev.title.split(' ')[0]}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setMobileLayout((m) => (m === 'swipe' ? 'stack' : 'swipe'))}
          className="min-h-[36px] cursor-pointer text-xs text-sage-deep underline decoration-brass/60 underline-offset-4"
        >
          {mobileLayout === 'swipe' ? 'View all stacked vertically' : 'Switch to swipeable deck'}
        </button>
      </div>

      {/* Mobile Layout */}
      <div className="md:hidden">
        {mobileLayout === 'swipe' ? (
          <>
            <div
              ref={scrollerRef}
              onScroll={handleScroll}
              className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4"
            >
              {events.map((event, idx) => (
                <div key={event.id} className="w-[86vw] max-w-[360px] shrink-0 snap-center">
                  <EventCardItem
                    event={event}
                    coupleLabel={coupleLabel}
                    whatsappNumber={whatsappNumber}
                    delayMs={idx * 70}
                  />
                </div>
              ))}
            </div>
            <div className="mt-1 flex items-center justify-center gap-2">
              {events.map((ev, idx) => (
                <button
                  key={ev.id}
                  type="button"
                  onClick={() => goToSlide(idx)}
                  aria-label={`View ${ev.title}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    activeIndex === idx ? 'w-7 bg-sage-deep' : 'w-2 bg-sage/35'
                  }`}
                />
              ))}
            </div>
          </>
        ) : (
          <div className="space-y-6">
            {events.map((event, idx) => (
              <EventCardItem
                key={event.id}
                event={event}
                coupleLabel={coupleLabel}
                whatsappNumber={whatsappNumber}
                delayMs={idx * 70}
              />
            ))}
          </div>
        )}
      </div>

      {/* Desktop 3-Column Balanced Grid */}
      <div className="hidden items-stretch gap-6 md:grid md:grid-cols-3 lg:gap-8">
        {events.map((event, idx) => (
          <EventCardItem
            key={event.id}
            event={event}
            coupleLabel={coupleLabel}
            whatsappNumber={whatsappNumber}
            delayMs={idx * 100}
          />
        ))}
      </div>
    </section>
  );
};
