import React, { useCallback, useEffect, useState } from 'react';
import { Check, ChevronDown, Grid2x2, RotateCcw, Share2, Volume2, VolumeX } from 'lucide-react';
import type { WeddingConfig } from './types';
import { weddingAudio } from './utils/audio';
import { SealedCurtainIntro } from './components/SealedCurtainIntro';
import { HeartScratchReveal } from './components/HeartScratchReveal';
import { CountdownCard } from './components/CountdownCard';
import { EventsDeck } from './components/EventsDeck';
import { CoupleGallery } from './components/CoupleGallery';
import { RsvpSection } from './components/RsvpSection';
import {
  BotanicalWreath,
  BrassDivider,
  OliveBranchRule,
  OliveCornerSprig,
} from './components/BotanicalOrnaments';
import sageHeroImg from './assets/images/sage_hero_venue_1798044531732.jpg';
import sageMehndiImg from './assets/images/sage_event_mehndi_1798044530585.jpg';
import sageNikahImg from './assets/images/sage_event_nikah_1798044532456.jpg';
import sageWalimaImg from './assets/images/sage_event_walima_1798044531613.jpg';
import sageHandsImg from './assets/images/sage_couple_hands_1798044532989.jpg';
import sageGardenImg from './assets/images/sage_couple_garden_1798044533172.jpg';

/**
 * ============================================================================
 * CONFIG — Edit all names, dates, venues, RSVP WhatsApp number, countdown mode,
 * and photos right here. Everything on the page updates automatically.
 * ============================================================================
 */
export const CONFIG: WeddingConfig = {
  monogram: 'A & A',
  groomFirst: 'Ammar',
  groomFull: 'Ammar Fasih Hanif',
  groomFamilyLine: 'Son of the Hanif Family',
  brideFirst: 'Adina',
  brideFull: 'Adina Jujara',
  brideFamilyLine: 'Daughter of the Jujara Family',

  blessingArabic: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ',
  blessingTransliteration: 'Bismillah-ir-Rahman-ir-Rahim',
  blessingTranslation: 'In the name of Allah, the Most Gracious, the Most Merciful',

  letterSalutation: 'With gratitude & love,',
  letterBody:
    'In the presence of Allah and surrounded by the warmth of our cherished families and friends, we warmly invite you to share in the joy and prayers of our wedding celebrations as we begin a blessed life together.',
  letterSignoff: 'We look forward to celebrating with you.',

  weddingDateDisplay: '23 August 2024',
  weddingDateShort: 'August 22 – 24, 2024',
  weddingWeekday: 'Friday',
  cityDisplay: 'Lahore, Pakistan',

  // Switch between 'anniversary' (time since 23 Aug 2024) or 'countdown' (future wedding date)
  countdownMode: 'anniversary',
  countdownTargetIso: '2024-08-23T18:00:00+05:00',

  scratchKeepsakeHeading: 'Together Forever',
  scratchKeepsakeMessage:
    'Two hearts, two families, and a lifetime of prayers beginning on this cherished Friday.',

  // Digits only with country code (no +, spaces, or dashes)
  whatsappRsvpNumber: '923001234567',
  rsvpDeadlineDisplay: '10 August 2024',

  heroImageUrl: sageHeroImg,
  heroImageAlt: 'Sunlit Pakistani garden courtyard prepared with sage olive branches, ivory roses, and brass lanterns',

  events: [
    {
      id: 'mehndi-dholki',
      orderLabel: 'Day One',
      title: 'Mehndi & Dholki',
      subtitle: 'Henna & Songs',
      dateDisplay: 'Thursday, 22 August 2024',
      timeDisplay: '7:00 PM – 11:00 PM',
      startIso: '2024-08-22T19:00:00+05:00',
      endIso: '2024-08-22T23:00:00+05:00',
      venueName: 'The Garden Haveli',
      address: '14-B Old Canal Lawn, Gulberg III',
      city: 'Lahore',
      dressCode: 'Festive Sage & Butter Yellow',
      dressCodeNote: 'Kurta, Sharara or Festive Florals',
      description:
        'An intimate evening of fragrant jasmine mogra garlands, henna artistry, folk songs, and warm family laughter.',
      mapsUrl: 'https://maps.google.com/?q=Gulberg+III+Lahore+Pakistan',
      imageUrl: sageMehndiImg,
      imageAlt: 'Brass tray with fresh jasmine garlands, butter yellow blooms, sage silk dupatta, and henna cone',
    },
    {
      id: 'nikah-baraat',
      orderLabel: 'Day Two',
      title: 'Nikah & Baraat',
      subtitle: 'The Ceremony',
      dateDisplay: 'Friday, 23 August 2024',
      timeDisplay: '6:00 PM – 10:30 PM',
      startIso: '2024-08-23T18:00:00+05:00',
      endIso: '2024-08-23T22:30:00+05:00',
      venueName: 'Royal Palm Courtyard',
      address: '52 Canal Bank Road',
      city: 'Lahore',
      dressCode: 'Ivory, Sage & Antique Brass',
      dressCodeNote: 'Traditional Formal Attire',
      description:
        'Join us as Ammar and Adina exchange vows during the sacred Nikah ceremony, followed by the Baraat welcome and dinner.',
      mapsUrl: 'https://maps.google.com/?q=Royal+Palm+Golf+and+Country+Club+Lahore',
      imageUrl: sageNikahImg,
      imageAlt: 'Airy cream chiffon Nikah pavilion framed with olive branches, ivory roses, and brass lanterns',
    },
    {
      id: 'walima',
      orderLabel: 'Day Three',
      title: 'Walima Reception',
      subtitle: 'Evening Banquet',
      dateDisplay: 'Saturday, 24 August 2024',
      timeDisplay: '7:30 PM – 11:00 PM',
      startIso: '2024-08-24T19:30:00+05:00',
      endIso: '2024-08-24T23:00:00+05:00',
      venueName: 'Pearl Continental Lawn',
      address: 'Shahrah-e-Quaid-e-Azam, The Mall',
      city: 'Lahore',
      dressCode: 'Soft Pastels & Champagne',
      dressCodeNote: 'Formal Evening Wear',
      description:
        'A warm reception banquet celebrating the newlyweds beneath soft golden lights with family prayers and heartfelt company.',
      mapsUrl: 'https://maps.google.com/?q=Pearl+Continental+Hotel+Lahore',
      imageUrl: sageWalimaImg,
      imageAlt: 'Minimalist Walima reception table with cream linen, sage napkins, ivory roses, and olive branches',
    },
  ],

  // 3:4 portrait gallery — leave imageUrl empty "" to show a clean botanical placeholder
  gallery: [
    {
      id: 'garden-arch',
      title: 'Under the Olive Arch',
      caption: 'Quiet afternoon sunlight filtering through white garden roses and sage olive branches.',
      meta: 'Garden Courtyard · 2024',
      imageUrl: sageGardenImg,
      imageAlt: 'Couple standing smiling beneath a white rose and olive-branch archway',
    },
    {
      id: 'henna-hands',
      title: 'Henna & Promises',
      caption: 'Intricate bridal mehndi, heirloom pearl bangles, and a gentle promise held close.',
      meta: 'Mehndi & Nikah · 2024',
      imageUrl: sageHandsImg,
      imageAlt: 'Close-up of Pakistani bride and groom gently holding hands with henna and pearl bangles',
    },
    {
      id: 'nikah-pavilion',
      title: 'The Nikah Pavilion',
      caption: 'Flowing ivory drapes and soft brass lanterns arranged for an intimate afternoon ceremony.',
      meta: '23 August 2024',
      imageUrl: sageHeroImg,
      imageAlt: 'Sunlit outdoor garden Nikah courtyard lined with olive branches and brass lanterns',
    },
    {
      id: 'future-keepsake',
      title: 'Memories to Cherish',
      caption: 'Swap this frame with your favourite wedding portrait anytime inside the top CONFIG object.',
      meta: 'Placeholder Slot',
      imageUrl: '',
      imageAlt: 'Placeholder monogram portrait frame',
    },
  ],
};

export default function App() {
  const coupleShort = `${CONFIG.groomFirst} & ${CONFIG.brideFirst}`;
  const coupleFull = `${CONFIG.groomFull} & ${CONFIG.brideFull}`;
  const mainEvent = CONFIG.events[1] ?? CONFIG.events[0];

  const [introStage, setIntroStage] = useState<'closed' | 'opening' | 'done'>('closed');
  // Audio stays strictly OFF until the guest taps the mute/unmute toggle
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);

  useEffect(() => {
    if (introStage !== 'done') {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [introStage]);

  useEffect(() => {
    return () => {
      weddingAudio.dispose();
    };
  }, []);

  const handleOpenIntro = useCallback(() => {
    setIntroStage('opening');
    window.setTimeout(() => {
      setIntroStage('done');
    }, 1220);
  }, []);

  const handleToggleAudio = useCallback(async () => {
    if (audioPlaying) {
      weddingAudio.pause();
      setAudioPlaying(false);
    } else {
      const ok = await weddingAudio.start();
      setAudioPlaying(ok);
    }
  }, [audioPlaying]);

  const handleShare = useCallback(async () => {
    const shareData = {
      title: `${coupleFull} — Wedding Invitation`,
      text: `${CONFIG.blessingTransliteration}. You are warmly invited to celebrate the wedding of ${coupleFull} (${CONFIG.weddingDateDisplay}).`,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // Fall through to clipboard
      }
    }

    try {
      await navigator.clipboard.writeText(window.location.href);
      setShareCopied(true);
      window.setTimeout(() => setShareCopied(false), 2400);
    } catch {
      setShareCopied(false);
    }
  }, [coupleFull]);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setIntroStage('closed');
  }, []);

  return (
    <div className="paper-grain relative min-h-[100dvh] w-full bg-cream text-ink">
      {/* 1. Sealed Sage Crest & Parting Cream Curtains Intro (100dvh) */}
      <SealedCurtainIntro
        monogram={CONFIG.monogram}
        groomFull={CONFIG.groomFull}
        brideFull={CONFIG.brideFull}
        blessingTransliteration={CONFIG.blessingTransliteration}
        weddingDateDisplay={CONFIG.weddingDateDisplay}
        stage={introStage}
        onOpen={handleOpenIntro}
      />

      {/* Subtle Floating Top Utility Controls (All Editions on left, Share & Audio on right) */}
      {introStage === 'done' && (
        <>
          <a
            href="../"
            className="fixed top-4 left-4 z-40 inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-brass/40 bg-parchment/90 px-3.5 text-xs font-medium text-ink shadow-[0_6px_18px_rgba(35,38,35,0.1)] backdrop-blur-sm transition-colors hover:bg-sage-soft hover:text-sage-deep sm:top-5 sm:left-6"
          >
            <Grid2x2 className="h-3.5 w-3.5" />
            All Editions
          </a>
          <div className="fixed top-4 right-4 z-40 flex items-center gap-2 sm:top-5 sm:right-6">
          <button
            type="button"
            onClick={handleShare}
            aria-label={shareCopied ? 'Invitation link copied' : 'Share invitation link'}
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-brass/40 bg-parchment/90 text-ink shadow-[0_6px_18px_rgba(35,38,35,0.1)] backdrop-blur-sm transition-colors hover:bg-sage-soft hover:text-sage-deep"
          >
            {shareCopied ? <Check className="h-4 w-4" /> : <Share2 className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={handleToggleAudio}
            aria-label={audioPlaying ? 'Mute ambient music' : 'Play ambient music'}
            aria-pressed={audioPlaying}
            className={`flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border shadow-[0_6px_18px_rgba(35,38,35,0.1)] backdrop-blur-sm transition-colors ${
              audioPlaying
                ? 'border-sage-deep bg-sage-deep text-[#FBF7F0]'
                : 'border-brass/40 bg-parchment/90 text-ink hover:bg-sage-soft hover:text-sage-deep'
            }`}
          >
            {audioPlaying ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </button>
        </div>
        </>
      )}

      <main className="relative w-full">
        {/* Hero Invitation Banner */}
        <section
          aria-label="Wedding invitation hero"
          className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden px-5 py-16 text-center"
        >
          {/* Soft Sunlit Garden Courtyard Backdrop */}
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <img
              src={CONFIG.heroImageUrl}
              alt={CONFIG.heroImageAlt}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center opacity-35"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-cream/75 via-cream/60 to-cream" />
          </div>

          {/* Center Framed Cotton Stationery Hero Card */}
          <div className="paper-grain relative z-10 mx-auto flex w-full max-w-xl flex-col items-center rounded-[30px] border border-brass/40 bg-parchment/92 px-6 py-12 shadow-[0_24px_60px_rgba(35,38,35,0.1)] backdrop-blur-[2px] sm:px-12 sm:py-16">
            <OliveCornerSprig className="pointer-events-none absolute top-3 left-3 h-14 w-14 opacity-70 sm:h-16 sm:w-16" />
            <OliveCornerSprig
              flipX
              className="pointer-events-none absolute top-3 right-3 h-14 w-14 opacity-70 sm:h-16 sm:w-16"
            />
            <OliveCornerSprig
              flipY
              className="pointer-events-none absolute bottom-3 left-3 h-14 w-14 opacity-70 sm:h-16 sm:w-16"
            />
            <OliveCornerSprig
              flipX
              flipY
              className="pointer-events-none absolute right-3 bottom-3 h-14 w-14 opacity-70 sm:h-16 sm:w-16"
            />

            <p dir="rtl" className="font-serif text-2xl leading-relaxed text-sage-deep sm:text-3xl">
              {CONFIG.blessingArabic}
            </p>
            <p className="mt-0.5 font-serif text-sm italic tracking-wide text-ink-muted sm:text-base">
              {CONFIG.blessingTransliteration}
            </p>

            <OliveBranchRule className="my-5" />

            <p className="font-script text-2xl text-brass-deep sm:text-3xl">
              Together with their families
            </p>

            <div className="mt-4 flex flex-col items-center">
              <h1 className="font-serif text-[clamp(2.2rem,7.2vw,3.6rem)] font-semibold italic leading-[1.08] text-ink">
                {CONFIG.groomFull}
              </h1>
              <span className="my-1.5 font-script text-3xl text-sage-deep">&amp;</span>
              <p className="font-serif text-[clamp(2.2rem,7.2vw,3.6rem)] font-semibold italic leading-[1.08] text-ink">
                {CONFIG.brideFull}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs text-ink-muted sm:text-sm">
              <span>{CONFIG.groomFamilyLine}</span>
              <span aria-hidden="true" className="text-brass">·</span>
              <span>{CONFIG.brideFamilyLine}</span>
            </div>

            <BrassDivider className="my-6 w-full max-w-[240px]" />

            <p className="text-sm font-medium tracking-[0.14em] text-sage-deep uppercase">
              {CONFIG.weddingDateDisplay}
            </p>
            <p className="mt-1 text-xs tracking-wide text-ink-muted">
              {CONFIG.weddingDateShort} · {CONFIG.cityDisplay}
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#reveal"
                className="inline-flex min-h-[46px] items-center justify-center whitespace-nowrap rounded-full bg-sage-deep px-7 text-xs font-medium tracking-wide text-[#FBF7F0] shadow-sm transition-colors hover:bg-ink"
              >
                Scratch to Reveal
              </a>
              <a
                href="#rsvp"
                className="inline-flex min-h-[46px] items-center justify-center whitespace-nowrap rounded-full border border-brass/50 bg-cream px-7 text-xs font-medium tracking-wide text-ink transition-colors hover:bg-sage-soft hover:text-sage-deep"
              >
                RSVP Now
              </a>
            </div>
          </div>

          <a
            href="#letter"
            aria-label="Scroll to invitation letter"
            className="float-cue absolute bottom-5 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 text-xs tracking-wide text-sage-deep/80"
          >
            <span>Scroll</span>
            <ChevronDown className="h-4 w-4" />
          </a>
        </section>

        {/* 2. Editorial Family Letter Stationery Card */}
        <section
          id="letter"
          aria-labelledby="letter-heading"
          className="mx-auto w-full max-w-2xl scroll-mt-6 px-5 py-14 sm:px-8 sm:py-20"
        >
          <div className="paper-grain relative rounded-[26px] border border-brass/32 bg-parchment px-7 py-12 text-center shadow-[0_14px_40px_rgba(35,38,35,0.06)] sm:px-12 sm:py-14">
            <OliveCornerSprig className="pointer-events-none absolute top-2.5 left-2.5 h-12 w-12 opacity-50" />
            <OliveCornerSprig
              flipX
              flipY
              className="pointer-events-none absolute right-2.5 bottom-2.5 h-12 w-12 opacity-50"
            />

            <p id="letter-heading" className="font-script text-3xl text-sage-deep sm:text-4xl">
              {CONFIG.letterSalutation}
            </p>
            <p className="mx-auto mt-4 max-w-lg font-serif text-lg leading-relaxed text-ink sm:text-xl">
              {CONFIG.letterBody}
            </p>
            <BrassDivider className="my-6" />
            <p className="text-sm italic text-ink-muted">{CONFIG.letterSignoff}</p>
            <p className="mt-2 text-xs font-medium tracking-[0.16em] text-sage-deep uppercase">
              {coupleShort} · {CONFIG.cityDisplay}
            </p>
          </div>
        </section>

        {/* 3. Interactive Sage-Green Heart Scratch-Off Reveal */}
        <HeartScratchReveal
          dateDisplay={CONFIG.weddingDateDisplay}
          weekday={CONFIG.weddingWeekday}
          heading={CONFIG.scratchKeepsakeHeading}
          message={CONFIG.scratchKeepsakeMessage}
          onRevealed={() => {
            if (audioPlaying) weddingAudio.playRevealChime();
          }}
        />

        {/* 4. Dark Charcoal / Espresso Contrast Countdown Card */}
        <CountdownCard
          mode={CONFIG.countdownMode}
          targetIso={CONFIG.countdownTargetIso}
          dateDisplay={CONFIG.weddingDateDisplay}
          mainEvent={mainEvent}
          coupleLabel={coupleShort}
        />

        {/* 5. Swipeable / Tabbed Functions & Dress-Code Deck */}
        <EventsDeck
          events={CONFIG.events}
          coupleLabel={coupleShort}
          whatsappNumber={CONFIG.whatsappRsvpNumber}
        />

        {/* 6. Swipeable 3:4 Portrait Couple Photo Carousel & Lightbox */}
        <CoupleGallery photos={CONFIG.gallery} monogram={CONFIG.monogram} />

        {/* 7. WhatsApp RSVP Builder */}
        <RsvpSection
          coupleLabel={coupleShort}
          events={CONFIG.events}
          whatsappNumber={CONFIG.whatsappRsvpNumber}
          deadlineDisplay={CONFIG.rsvpDeadlineDisplay}
          onConfirmed={() => {
            if (audioPlaying) weddingAudio.playRevealChime();
          }}
        />
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-brass/28 bg-linen/55 px-5 py-14 text-center sm:px-8">
        <div className="mx-auto flex max-w-lg flex-col items-center">
          <div className="relative mb-5 flex h-20 w-20 items-center justify-center">
            <BotanicalWreath size={80} className="absolute text-sage-deep/55" />
            <span className="font-serif text-xl font-semibold text-ink">{CONFIG.monogram}</span>
          </div>

          <p className="font-script text-3xl text-sage-deep">With love &amp; prayers</p>
          <p className="mt-2 text-xs leading-relaxed text-ink-muted">
            {coupleFull} · {CONFIG.weddingDateDisplay} · {CONFIG.cityDisplay}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-sage-deep/35 bg-parchment px-5 text-xs font-medium text-sage-deep transition-colors hover:bg-sage-deep hover:text-[#FBF7F0]"
            >
              {shareCopied ? <Check className="h-3.5 w-3.5" /> : <Share2 className="h-3.5 w-3.5" />}
              {shareCopied ? 'Link Copied' : 'Share Invitation'}
            </button>

            <button
              type="button"
              onClick={handleReplayIntro}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-brass/40 px-5 text-xs font-medium text-ink-muted transition-colors hover:border-sage hover:text-sage-deep"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Replay Opening
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
