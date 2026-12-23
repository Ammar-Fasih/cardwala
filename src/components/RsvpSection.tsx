import React, { useMemo, useState } from 'react';
import { Check, Copy, Edit3, MessageCircle, Minus, Plus } from 'lucide-react';
import type { WeddingEvent } from '../types';
import { BrassDivider, OliveCornerSprig } from './BotanicalOrnaments';

interface RsvpSectionProps {
  coupleLabel: string;
  events: WeddingEvent[];
  whatsappNumber: string;
  deadlineDisplay: string;
  onConfirmed?: () => void;
}

export const RsvpSection: React.FC<RsvpSectionProps> = ({
  coupleLabel,
  events,
  whatsappNumber,
  deadlineDisplay,
  onConfirmed,
}) => {
  const [guestName, setGuestName] = useState('');
  const [attending, setAttending] = useState<'yes' | 'no'>('yes');
  const [guestCount, setGuestCount] = useState(2);
  const [selectedEvents, setSelectedEvents] = useState<string[]>(() => events.map((e) => e.id));
  const [note, setNote] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const toggleEvent = (id: string) => {
    setSelectedEvents((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const whatsappMessage = useMemo(() => {
    const cleanName = guestName.trim() || 'Guest';
    if (attending === 'no') {
      return [
        `Assalam-o-Alaikum! RSVP for ${coupleLabel}'s Wedding`,
        `Name: ${cleanName}`,
        `Attending: Regretfully unable to attend`,
        note.trim() ? `Wishes: ${note.trim()}` : `Sending heartfelt prayers and best wishes!`,
      ].join('\n');
    }

    const chosenTitles = events
      .filter((e) => selectedEvents.includes(e.id))
      .map((e) => e.title);

    const lines = [
      `Assalam-o-Alaikum! RSVP for ${coupleLabel}'s Wedding`,
      `Name: ${cleanName}`,
      `Attending: Yes, joyfully attending`,
      `Guests: ${guestCount}`,
      `Events: ${chosenTitles.length ? chosenTitles.join(', ') : 'All Events'}`,
    ];
    if (note.trim()) lines.push(`Note: ${note.trim()}`);
    return lines.join('\n');
  }, [attending, coupleLabel, events, guestCount, guestName, note, selectedEvents]);

  const whatsappHref = useMemo(() => {
    const digits = whatsappNumber.replace(/\D/g, '');
    return `https://wa.me/${digits}?text=${encodeURIComponent(whatsappMessage)}`;
  }, [whatsappMessage, whatsappNumber]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) {
      setError('Please enter your name before continuing.');
      return;
    }
    if (attending === 'yes' && selectedEvents.length === 0) {
      setError('Please select at least one event.');
      return;
    }
    setError(null);
    setSubmitted(true);
    onConfirmed?.();
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(whatsappMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="rsvp"
      aria-labelledby="rsvp-heading"
      className="mx-auto w-full max-w-3xl scroll-mt-6 px-5 py-16 sm:px-8 sm:py-22"
    >
      <div className="text-center">
        <p className="font-script text-3xl text-sage-deep sm:text-4xl">Kindly Respond</p>
        <h2
          id="rsvp-heading"
          className="mt-1 font-serif text-3xl font-semibold text-ink sm:text-4xl"
        >
          RSVP via WhatsApp
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-muted">
          Kindly share your response by {deadlineDisplay}. Your details open directly inside WhatsApp with no sign-up required.
        </p>
      </div>

      <BrassDivider className="my-7" />

      <div className="paper-grain relative overflow-hidden rounded-[28px] border border-brass/38 bg-parchment p-6 shadow-[0_20px_48px_rgba(35,38,35,0.08)] sm:p-10">
        <OliveCornerSprig className="pointer-events-none absolute top-2 left-2 h-14 w-14 opacity-50" />
        <OliveCornerSprig flipX className="pointer-events-none absolute top-2 right-2 h-14 w-14 opacity-50" />
        <OliveCornerSprig flipY className="pointer-events-none absolute bottom-2 left-2 h-14 w-14 opacity-50" />
        <OliveCornerSprig
          flipX
          flipY
          className="pointer-events-none absolute right-2 bottom-2 h-14 w-14 opacity-50"
        />

        {!submitted ? (
          <form onSubmit={handleSubmit} noValidate className="relative space-y-6">
            <div>
              <label htmlFor="rsvp-name" className="mb-2 block text-sm font-medium text-ink">
                Full Name
              </label>
              <input
                id="rsvp-name"
                type="text"
                autoComplete="name"
                value={guestName}
                onChange={(e) => {
                  setGuestName(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="e.g., Bilal & Ayesha Siddiqui"
                className="min-h-[48px] w-full rounded-xl border border-brass/40 bg-cream/70 px-4 text-sm text-ink placeholder:text-ink-muted/65 transition-colors focus:border-sage-deep focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-sage/25"
              />
            </div>

            <div>
              <span className="mb-2 block text-sm font-medium text-ink">
                Will you be joining us?
              </span>
              <div className="grid grid-cols-2 gap-1.5 rounded-full border border-brass/35 bg-cream p-1">
                <button
                  type="button"
                  onClick={() => setAttending('yes')}
                  className={`min-h-[44px] cursor-pointer rounded-full px-3 text-sm font-medium transition-colors ${
                    attending === 'yes'
                      ? 'bg-sage-deep text-[#FBF7F0]'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  Yes, Attending
                </button>
                <button
                  type="button"
                  onClick={() => setAttending('no')}
                  className={`min-h-[44px] cursor-pointer rounded-full px-3 text-sm font-medium transition-colors ${
                    attending === 'no'
                      ? 'bg-espresso text-[#F5EFE4]'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  Unable to Attend
                </button>
              </div>
            </div>

            {attending === 'yes' && (
              <>
                <div className="flex flex-wrap items-center justify-between gap-4 border-y border-brass/25 py-4">
                  <div>
                    <span className="block text-sm font-medium text-ink">Number of Guests</span>
                    <span className="text-xs text-ink-muted">Including yourself</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setGuestCount((c) => Math.max(1, c - 1))}
                      disabled={guestCount <= 1}
                      aria-label="Decrease guests"
                      className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-brass/45 bg-cream text-ink transition-colors hover:bg-sage-soft disabled:opacity-40"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="min-w-[2rem] text-center font-serif text-2xl font-semibold tabular-nums text-ink">
                      {guestCount}
                    </span>
                    <button
                      type="button"
                      onClick={() => setGuestCount((c) => Math.min(10, c + 1))}
                      disabled={guestCount >= 10}
                      aria-label="Increase guests"
                      className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-brass/45 bg-cream text-ink transition-colors hover:bg-sage-soft disabled:opacity-40"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div>
                  <span className="mb-2.5 block text-sm font-medium text-ink">
                    Select Functions
                  </span>
                  <div className="space-y-2.5">
                    {events.map((ev) => {
                      const checked = selectedEvents.includes(ev.id);
                      return (
                        <button
                          key={ev.id}
                          type="button"
                          role="checkbox"
                          aria-checked={checked}
                          onClick={() => {
                            toggleEvent(ev.id);
                            if (error) setError(null);
                          }}
                          className={`flex min-h-[52px] w-full cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-colors ${
                            checked
                              ? 'border-sage-deep/55 bg-sage-soft text-ink'
                              : 'border-brass/30 bg-cream/55 text-ink-muted hover:border-sage/50'
                          }`}
                        >
                          <div>
                            <span className="block text-sm font-medium">{ev.title}</span>
                            <span className="block text-xs text-ink-muted">
                              {ev.dateDisplay} · {ev.timeDisplay}
                            </span>
                          </div>
                          <span
                            aria-hidden="true"
                            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border ${
                              checked
                                ? 'border-sage-deep bg-sage-deep text-[#FBF7F0]'
                                : 'border-brass/50 bg-transparent'
                            }`}
                          >
                            {checked && <Check className="h-4 w-4 stroke-[2.4]" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            )}

            <div>
              <label htmlFor="rsvp-note" className="mb-2 block text-sm font-medium text-ink">
                Message or Duas (Optional)
              </label>
              <textarea
                id="rsvp-note"
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder={`Write a warm blessing for ${coupleLabel}…`}
                className="w-full resize-none rounded-xl border border-brass/40 bg-cream/70 px-4 py-3 text-sm text-ink placeholder:text-ink-muted/65 transition-colors focus:border-sage-deep focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-sage/25"
              />
            </div>

            {error && (
              <p role="alert" className="text-sm font-medium text-[#9A3A3A]">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-sage-deep px-6 py-3 text-sm font-medium tracking-wide text-[#FBF7F0] shadow-[0_10px_24px_rgba(95,113,94,0.25)] transition-colors hover:bg-ink"
            >
              Prepare WhatsApp RSVP
            </button>
          </form>
        ) : (
          <div className="relative flex flex-col items-center py-4 text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-sage-deep/40 bg-sage-soft text-sage-deep">
              <Check className="h-7 w-7 stroke-[2.2]" />
            </div>
            <h3 className="font-serif text-3xl font-semibold italic text-ink">
              {attending === 'yes' ? 'JazakAllah Khair!' : 'Thank You for Your Prayers'}
            </h3>
            <p className="mt-1.5 max-w-md text-sm text-ink-muted">
              Tap below to send your pre-filled RSVP message directly via WhatsApp.
            </p>

            <pre className="mt-5 w-full whitespace-pre-wrap rounded-2xl border border-brass/30 bg-cream p-4 text-left font-sans text-xs leading-relaxed text-ink sm:text-sm">
              {whatsappMessage}
            </pre>

            <div className="mt-6 flex w-full flex-col gap-3 sm:flex-row">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[50px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-sage-deep px-5 text-sm font-medium text-[#FBF7F0] shadow-sm transition-colors hover:bg-ink"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                Send via WhatsApp
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="flex min-h-[50px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full border border-brass/45 bg-cream px-5 text-sm font-medium text-ink transition-colors hover:bg-linen"
              >
                {copied ? <Check className="h-4 w-4 shrink-0" /> : <Copy className="h-4 w-4 shrink-0" />}
                {copied ? 'Copied' : 'Copy Message'}
              </button>
            </div>

            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="mt-4 inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 text-xs font-medium text-ink-muted hover:text-sage-deep"
            >
              <Edit3 className="h-3.5 w-3.5" />
              Edit Response
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
