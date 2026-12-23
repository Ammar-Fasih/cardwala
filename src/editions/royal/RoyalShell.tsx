import React, { useCallback, useEffect, useState } from 'react';
import { Check, ChevronDown, Grid2x2, RotateCcw, Share2 } from 'lucide-react';
import { weddingAudio } from '../../utils/audio';
import { ROYAL_CONFIG } from './config';
import { PetalCanvas } from './components/PetalCanvas';
import { TasselDateReveal } from './components/TasselDateReveal';
import { RoyalEventsDeck } from './components/RoyalEventsDeck';
import { RoyalGallery } from './components/RoyalGallery';
import { RoyalRsvpSection } from './components/RoyalRsvpSection';
import { QuickActionBar } from './components/QuickActionBar';
import { DiyaLamp, GoldDivider, MandalaCrest, MughalArchFrame } from './components/RoyalOrnaments';

interface RoyalShellProps {
  editionName: string;
  playOpenSfx: () => void;
  renderIntro: (props: {
    stage: 'closed' | 'opening' | 'fading' | 'done';
    onOpen: (withMusic: boolean) => void;
  }) => React.ReactNode;
}

export const RoyalShell: React.FC<RoyalShellProps> = ({ editionName, playOpenSfx, renderIntro }) => {
  const coupleShort = `${ROYAL_CONFIG.groomFirst} & ${ROYAL_CONFIG.brideFirst}`;
  const coupleFull = `${ROYAL_CONFIG.groomFull} & ${ROYAL_CONFIG.brideFull}`;
  const mainEvent = ROYAL_CONFIG.events[1];

  const [stage, setStage] = useState<'closed' | 'opening' | 'fading' | 'done'>('closed');
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    document.body.style.overflow = stage !== 'done' ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [stage]);

  useEffect(() => () => weddingAudio.dispose(), []);

  const handleOpen = useCallback(async (withMusic: boolean) => {
    setStage('opening');
    setBurstKey((k) => k + 1);
    if (withMusic) {
      const ok = await weddingAudio.start();
      setAudioPlaying(ok);
      if (ok) window.setTimeout(playOpenSfx, 100);
    }
    window.setTimeout(() => setStage('fading'), 1350);
    window.setTimeout(() => setStage('done'), 2050);
  }, [playOpenSfx]);

  const handleToggleAudio = useCallback(async () => {
    if (audioPlaying) {
      weddingAudio.pause();
      setAudioPlaying(false);
    } else {
      setAudioPlaying(await weddingAudio.start());
    }
  }, [audioPlaying]);

  const handleShare = useCallback(async () => {
    if (navigator.share) {
      try { await navigator.share({ title: `${coupleFull} — ${editionName}`, url: window.location.href }); return; } catch { /* ignore */ }
    }
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch { /* ignore */ }
  }, [coupleFull, editionName]);

  return (
    <div className="relative min-h-[100dvh] w-full bg-velvet-950 text-ivory-100">
      <PetalCanvas burstKey={burstKey} />
      {renderIntro({ stage, onOpen: handleOpen })}

      {stage === 'done' && (
        <>
          <a href="../" className="fixed top-4 left-4 z-40 inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-gold-400/40 bg-[#1a070e]/82 px-3.5 text-xs font-medium text-gold-200 backdrop-blur-md hover:border-gold-300">
            <Grid2x2 className="h-3.5 w-3.5" />All Editions
          </a>
          <button type="button" onClick={handleShare} aria-label="Share link" className="fixed top-4 right-4 z-40 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-gold-400/40 bg-[#1a070e]/82 text-gold-200 backdrop-blur-md hover:border-gold-300">
            {copied ? <Check className="h-4 w-4" /> : <Share2 className="h-4 w-4" />}
          </button>
        </>
      )}

      <main className="relative z-10 w-full">
        <section className="relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden px-5 py-20 text-center">
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <img src={ROYAL_CONFIG.backdropImageUrl} alt="" className="hidden h-full w-full object-cover opacity-45 md:block" />
            <img src={ROYAL_CONFIG.heroImageUrl} alt="" className="absolute inset-0 mx-auto h-full w-full object-cover opacity-78 md:max-w-3xl md:[mask-image:linear-gradient(90deg,transparent,black_18%,black_82%,transparent)]" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#080d1a]/75 via-[#18070f]/48 to-[#0c0407]" />
          </div>
          <MughalArchFrame className="pointer-events-none absolute h-[88%] w-[94%] max-w-[540px] opacity-65" />
          <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center">
            <p dir="rtl" className="font-serif text-2xl text-gold-200 sm:text-3xl">{ROYAL_CONFIG.blessingArabic}</p>
            <p className="mt-1 font-serif text-base italic text-gold-300/95">{ROYAL_CONFIG.blessingTransliteration}</p>
            <GoldDivider className="my-6 w-full max-w-xs" />
            <p className="max-w-lg text-sm text-ivory-100/90 sm:text-base">{ROYAL_CONFIG.invitationLead}</p>
            <h1 className="gold-shimmer mt-5 font-serif text-[clamp(2.4rem,8vw,4.5rem)] font-semibold leading-tight">{ROYAL_CONFIG.groomFull}</h1>
            <span className="my-1 font-serif text-2xl italic text-gold-200">&amp;</span>
            <p className="gold-shimmer font-serif text-[clamp(2.4rem,8vw,4.5rem)] font-semibold leading-tight">{ROYAL_CONFIG.brideFull}</p>
            <p className="mt-5 text-sm font-medium text-gold-200">{ROYAL_CONFIG.weddingDateDisplay} · {ROYAL_CONFIG.cityDisplay}</p>
            <div className="mt-9 flex gap-10" aria-hidden="true"><DiyaLamp delay="0s" /><DiyaLamp delay="0.7s" /><DiyaLamp delay="1.4s" /></div>
          </div>
          <a href="#date-reveal" className="scroll-cue absolute bottom-18 left-1/2 flex -translate-x-1/2 flex-col items-center text-xs text-gold-200/80 sm:bottom-8"><span>Scroll</span><ChevronDown className="h-4 w-4" /></a>
        </section>

        <div className="bg-gradient-to-b from-[#0c0407] via-[#13060c] to-[#090e1c]">
          <TasselDateReveal
            day={ROYAL_CONFIG.weddingDateDay}
            month={ROYAL_CONFIG.weddingDateMonth}
            year={ROYAL_CONFIG.weddingDateYear}
            weekday={ROYAL_CONFIG.weddingDateWeekday}
            fullDateDisplay={`${ROYAL_CONFIG.weddingDateWeekday}, ${ROYAL_CONFIG.weddingDateDay} ${ROYAL_CONFIG.weddingDateMonth} ${ROYAL_CONFIG.weddingDateYear}`}
            targetIso={ROYAL_CONFIG.countdownTargetIso}
            mainEvent={mainEvent}
            coupleLabel={coupleShort}
            onRevealed={() => { weddingAudio.playRevealChime(); setBurstKey((k) => k + 1); }}
          />
          <RoyalEventsDeck events={ROYAL_CONFIG.events} coupleLabel={coupleShort} whatsappNumber={ROYAL_CONFIG.whatsappRsvpNumber} />
          <RoyalGallery photos={ROYAL_CONFIG.gallery} />
          <RoyalRsvpSection
            coupleLabel={coupleShort}
            events={ROYAL_CONFIG.events}
            whatsappNumber={ROYAL_CONFIG.whatsappRsvpNumber}
            deadlineDisplay={ROYAL_CONFIG.rsvpDeadlineDisplay}
            onConfirmed={() => { weddingAudio.playRevealChime(); setBurstKey((k) => k + 1); }}
          />
          <footer className="border-t border-gold-400/20 px-5 pb-28 pt-14 text-center">
            <div className="mx-auto flex max-w-xl flex-col items-center">
              <div className="relative mb-5 flex h-24 w-24 items-center justify-center">
                <MandalaCrest size={96} className="absolute text-gold-400/55" />
                <span className="gold-shimmer font-serif text-2xl font-semibold">{ROYAL_CONFIG.monogram}</span>
              </div>
              <p className="text-sm text-ivory-300">{ROYAL_CONFIG.closingNote}</p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button type="button" onClick={() => { window.scrollTo({ top: 0, behavior: 'auto' }); setStage('closed'); }} className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-full border border-ivory-300/25 px-5 text-xs text-ivory-300"><RotateCcw className="h-3.5 w-3.5" />Replay Opening</button>
                <a href="../" className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-gold-400/40 px-5 text-xs text-gold-200"><Grid2x2 className="h-3.5 w-3.5" />View All 3 Editions</a>
              </div>
            </div>
          </footer>
        </div>
      </main>

      {stage === 'done' && <QuickActionBar audioPlaying={audioPlaying} onToggleAudio={handleToggleAudio} />}
    </div>
  );
};
