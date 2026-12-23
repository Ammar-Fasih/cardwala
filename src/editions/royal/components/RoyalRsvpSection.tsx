import React, { useMemo, useState } from 'react';
import { Check, Copy, Edit3, MessageCircle, Minus, Plus } from 'lucide-react';
import type { RoyalEvent } from '../config';
import { GoldDivider } from './RoyalOrnaments';

export const RoyalRsvpSection: React.FC<{
  coupleLabel: string;
  events: RoyalEvent[];
  whatsappNumber: string;
  deadlineDisplay: string;
  onConfirmed: () => void;
}> = ({ coupleLabel, events, whatsappNumber, deadlineDisplay, onConfirmed }) => {
  const [name, setName] = useState('');
  const [attending, setAttending] = useState<'yes' | 'no'>('yes');
  const [guests, setGuests] = useState(2);
  const [selected, setSelected] = useState<string[]>(() => events.map((e) => e.id));
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const msg = useMemo(() => {
    const clean = name.trim() || 'Guest';
    if (attending === 'no') return `Assalam-o-Alaikum! RSVP for ${coupleLabel}\nName: ${clean}\nAttending: Unable to attend\n${note || 'Sending warm prayers!'}`;
    const titles = events.filter((e) => selected.includes(e.id)).map((e) => e.title).join(', ');
    return `Assalam-o-Alaikum! RSVP for ${coupleLabel}\nName: ${clean}\nAttending: Yes\nGuests: ${guests}\nEvents: ${titles}${note ? `\nNote: ${note}` : ''}`;
  }, [attending, coupleLabel, events, guests, name, note, selected]);

  const waHref = `https://wa.me/${whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(msg)}`;

  return (
    <section id="rsvp" className="mx-auto w-full max-w-3xl scroll-mt-6 px-5 py-16 sm:px-8 sm:py-22">
      <div className="text-center">
        <p className="text-xs font-medium tracking-[0.2em] text-gold-300">Kindly Respond</p>
        <h2 className="mt-3 font-serif text-4xl font-medium text-ivory-100 sm:text-5xl">RSVP</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-ivory-300">Please confirm by {deadlineDisplay}. Responses open directly in WhatsApp.</p>
      </div>
      <GoldDivider className="my-7" />
      <div className="rounded-3xl border border-gold-400/32 bg-gradient-to-b from-[#230a13]/95 via-[#18070e]/96 to-[#0e1425]/96 p-6 shadow-2xl sm:p-10">
        {!submitted ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!name.trim()) { setError('Please enter your name.'); return; }
              setError('');
              setSubmitted(true);
              onConfirmed();
            }}
            className="space-y-5"
          >
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your Full Name"
              className="min-h-[48px] w-full rounded-xl border border-gold-400/30 bg-black/30 px-4 text-sm text-ivory-100 placeholder:text-ivory-400/65 focus:border-gold-300 focus:outline-none"
            />
            <div className="grid grid-cols-2 gap-2 rounded-xl border border-gold-400/20 bg-black/25 p-1.5">
              <button type="button" onClick={() => setAttending('yes')} className={`min-h-[44px] cursor-pointer rounded-lg text-sm font-medium ${attending === 'yes' ? 'bg-gold-400 text-[#1a060c]' : 'text-ivory-300'}`}>Yes, Attending</button>
              <button type="button" onClick={() => setAttending('no')} className={`min-h-[44px] cursor-pointer rounded-lg text-sm font-medium ${attending === 'no' ? 'bg-burgundy-600 text-ivory-100' : 'text-ivory-300'}`}>Unable to Attend</button>
            </div>
            {attending === 'yes' && (
              <>
                <div className="flex items-center justify-between border-y border-gold-400/18 py-4">
                  <span className="text-sm text-ivory-100">Guests</span>
                  <div className="flex items-center gap-3">
                    <button type="button" onClick={() => setGuests((g) => Math.max(1, g - 1))} className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-gold-400/40 text-gold-200"><Minus className="h-4 w-4" /></button>
                    <span className="min-w-[2rem] text-center font-serif text-2xl tabular-nums text-ivory-100">{guests}</span>
                    <button type="button" onClick={() => setGuests((g) => Math.min(10, g + 1))} className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-gold-400/40 text-gold-200"><Plus className="h-4 w-4" /></button>
                  </div>
                </div>
                <div className="space-y-2">
                  {events.map((ev) => {
                    const checked = selected.includes(ev.id);
                    return (
                      <button
                        key={ev.id}
                        type="button"
                        onClick={() => setSelected((prev) => prev.includes(ev.id) ? prev.filter((id) => id !== ev.id) : [...prev, ev.id])}
                        className={`flex min-h-[48px] w-full cursor-pointer items-center justify-between rounded-xl border px-4 text-left text-sm ${checked ? 'border-gold-300/65 bg-gold-400/12 text-ivory-100' : 'border-gold-400/20 text-ivory-300'}`}
                      >
                        <span>{ev.title}</span>
                        {checked && <Check className="h-4 w-4 text-gold-300" />}
                      </button>
                    );
                  })}
                </div>
              </>
            )}
            <textarea rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder={`Optional note for ${coupleLabel}…`} className="w-full resize-none rounded-xl border border-gold-400/30 bg-black/30 px-4 py-3 text-sm text-ivory-100 placeholder:text-ivory-400/65 focus:border-gold-300 focus:outline-none" />
            {error && <p className="text-sm text-[#f6a6a6]">{error}</p>}
            <button type="submit" className="min-h-[48px] w-full cursor-pointer rounded-xl bg-gradient-to-b from-[#e8cb88] to-[#b58434] text-sm font-semibold text-[#1a060c]">Confirm RSVP Details</button>
          </form>
        ) : (
          <div className="text-center">
            <h3 className="font-serif text-3xl text-ivory-100">JazakAllah Khair!</h3>
            <pre className="mt-4 whitespace-pre-wrap rounded-xl border border-gold-400/22 bg-black/30 p-4 text-left font-sans text-xs text-ivory-100/90">{msg}</pre>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <a href={waHref} target="_blank" rel="noopener noreferrer" className="flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#25D366] text-sm font-semibold text-[#0a1f12]"><MessageCircle className="h-4 w-4" />Send RSVP via WhatsApp</a>
              <button type="button" onClick={() => { navigator.clipboard.writeText(msg); setCopied(true); }} className="flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-xl border border-gold-400/40 px-5 text-sm text-ivory-100"><Copy className="h-4 w-4" />{copied ? 'Copied' : 'Copy'}</button>
            </div>
            <button type="button" onClick={() => setSubmitted(false)} className="mt-4 inline-flex items-center gap-1.5 text-xs text-ivory-300"><Edit3 className="h-3.5 w-3.5" />Edit Response</button>
          </div>
        )}
      </div>
    </section>
  );
};
