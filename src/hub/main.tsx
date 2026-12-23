import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import './hub.css';

import sagePreview from '../assets/images/sage_event_nikah_1798044532456.jpg';
import curtainPreview from '../assets/images/event_baraat_art_1798036934815.jpg';
import bookPreview from '../assets/images/og_wedding_preview_1798036934252.jpg';

interface CardEdition {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  description: string;
  path: string;
  image: string;
  accentClass: string;
}

const EDITIONS: CardEdition[] = [
  {
    id: 'sage',
    label: 'Edition 01',
    title: 'Sage & Cream',
    subtitle: 'Parting Linen Curtains · Heart Scratch-Off',
    description:
      'Botanical olive-branch stationery with sealed sage crest, parting cream curtains, scratch-off foil heart date reveal, espresso countdown card, and 3:4 portrait gallery.',
    path: './sage/',
    image: sagePreview,
    accentClass: 'text-sage-deep border-sage/35 bg-[#E9EFE6]',
  },
  {
    id: 'curtain',
    label: 'Edition 02',
    title: 'Royal Velvet Curtain',
    subtitle: 'Swipe-Apart Stage Curtains · Pull-the-Tassel',
    description:
      'Deep burgundy & midnight navy palace invitation with pleated velvet curtains, braided tieback tassels, falling rose petals, pull-the-tassel reveal, and color-accented events deck.',
    path: './curtain/',
    image: curtainPreview,
    accentClass: 'text-[#6A162C] border-[#B89B5E]/40 bg-[#F4EAE6]',
  },
  {
    id: 'book',
    label: 'Edition 03',
    title: 'Royal 3D Hardcover Book',
    subtitle: '3D Cover-Hinge Turn · Pull-the-Tassel',
    description:
      'Tactile gold-foil velvet hardcover book with stitched spine, gilded page edges, monogram wax seal, realistic 3D cover-turn animation, falling petals, and WhatsApp RSVP.',
    path: './book/',
    image: bookPreview,
    accentClass: 'text-[#6A162C] border-[#B89B5E]/40 bg-[#F4EAE6]',
  },
];

function HubApp() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyLink = async (edition: CardEdition) => {
    const absUrl = new URL(edition.path, window.location.href).href;
    try {
      await navigator.clipboard.writeText(absUrl);
      setCopiedId(edition.id);
      window.setTimeout(() => setCopiedId(null), 2400);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <div className="hub-grain min-h-[100dvh] bg-cream px-5 py-12 text-ink sm:px-8 sm:py-16">
      <div className="mx-auto max-w-6xl">
        <header className="mx-auto max-w-2xl text-center">
          <p className="font-script text-3xl text-sage-deep sm:text-4xl">
            Three Independent Editions
          </p>
          <h1 className="mt-1 font-serif text-4xl font-semibold italic leading-tight text-ink sm:text-5xl">
            Ammar Fasih Hanif &amp; Adina Jujara
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-ink-muted sm:text-base">
            Each wedding invitation below is built as a completely standalone page with its own URL, styling, and editable config — ready to share directly on WhatsApp.
          </p>
          <p className="mt-2 text-xs font-medium uppercase tracking-[0.2em] text-sage-deep">
            23 August 2024 · A &amp; A
          </p>
        </header>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-7 md:grid-cols-3 lg:gap-8">
          {EDITIONS.map((ed) => (
            <article
              key={ed.id}
              className="group flex h-full flex-col overflow-hidden rounded-3xl border border-brass/38 bg-parchment shadow-[0_18px_46px_rgba(35,38,35,0.08)]"
            >
              <a href={ed.path} className="relative block aspect-[4/3] overflow-hidden bg-[#EDE4D3]">
                <img
                  src={ed.image}
                  alt={ed.title}
                  className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                />
              </a>

              <div className="flex flex-1 flex-col p-6">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-ink-muted">
                  {ed.label}
                  <span aria-hidden="true" className="mx-2 text-brass">·</span>
                  <span className="text-sage-deep">{ed.path.replace('./', '/')}</span>
                </p>

                <h2 className="mt-1.5 font-serif text-3xl font-semibold text-ink">
                  {ed.title}
                </h2>
                <p className="mt-1 text-xs font-medium text-sage-deep">{ed.subtitle}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {ed.description}
                </p>

                <div className="mt-auto grid grid-cols-2 gap-2.5 pt-6">
                  <a
                    href={ed.path}
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-sage-deep px-4 text-xs font-medium text-[#FBF7F0] transition-colors hover:bg-ink"
                  >
                    Open Card
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopyLink(ed)}
                    className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-brass/45 bg-cream px-4 text-xs font-medium text-ink transition-colors hover:bg-[#E9EFE6] hover:text-sage-deep"
                  >
                    {copiedId === ed.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 shrink-0 text-sage-deep" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 shrink-0" />
                        Copy Link
                      </>
                    )}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <footer className="mt-14 text-center text-xs text-ink-muted">
          Hosted with relative asset paths so every edition works seamlessly on GitHub Pages (<code className="font-sans text-ink">/sage/</code>, <code className="font-sans text-ink">/curtain/</code>, and <code className="font-sans text-ink">/book/</code>).
        </footer>
      </div>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(<HubApp />);
