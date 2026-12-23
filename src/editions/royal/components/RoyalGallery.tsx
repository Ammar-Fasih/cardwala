import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { RoyalPhoto } from '../config';
import { GoldDivider } from './RoyalOrnaments';

export const RoyalGallery: React.FC<{ photos: RoyalPhoto[] }> = ({ photos }) => {
  const [idx, setIdx] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const total = photos.length;
  const current = photos[idx];

  const prev = () => setIdx((i) => (i - 1 + total) % total);
  const next = () => setIdx((i) => (i + 1) % total);

  return (
    <section id="gallery" className="mx-auto w-full max-w-5xl scroll-mt-6 px-5 py-14 sm:px-8 sm:py-20">
      <div className="text-center">
        <p className="text-xs font-medium tracking-[0.2em] text-gold-300">Moments &amp; Portraits</p>
        <h2 className="mt-3 font-serif text-4xl font-medium text-ivory-100 sm:text-5xl">Couple Gallery</h2>
      </div>
      <GoldDivider className="my-7" />
      <div className="mx-auto grid max-w-4xl grid-cols-1 items-center gap-8 md:grid-cols-12">
        <div className="mx-auto flex w-full max-w-[330px] flex-col items-center md:col-span-6">
          <button
            type="button"
            onClick={() => setLightbox(true)}
            className="aspect-[3/4] w-full cursor-pointer overflow-hidden rounded-3xl border border-gold-400/40 bg-[#1a070e] shadow-[0_24px_54px_rgba(0,0,0,0.62)]"
          >
            <img src={current.imageUrl} alt={current.imageAlt} className="h-full w-full object-cover" />
          </button>
          <div className="mt-5 flex items-center gap-4">
            <button type="button" onClick={prev} aria-label="Previous photo" className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-gold-400/40 bg-[#1a070e] text-gold-200"><ChevronLeft className="h-4 w-4" /></button>
            <div className="flex gap-2">
              {photos.map((p, i) => (
                <button key={p.id} type="button" onClick={() => setIdx(i)} aria-label={p.title} className={`h-2 rounded-full transition-all ${i === idx ? 'w-7 bg-gold-300' : 'w-2 bg-gold-400/35'}`} />
              ))}
            </div>
            <button type="button" onClick={next} aria-label="Next photo" className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-gold-400/40 bg-[#1a070e] text-gold-200"><ChevronRight className="h-4 w-4" /></button>
          </div>
        </div>
        <div className="text-center md:col-span-6 md:text-left">
          <p className="text-xs tracking-[0.2em] text-gold-300 tabular-nums">Portrait {idx + 1} / {total}</p>
          <h3 className="mt-2 font-serif text-3xl font-medium text-ivory-100">{current.title}</h3>
          <p className="mt-1 text-xs text-gold-200">{current.location}</p>
          <p className="mt-4 text-sm leading-relaxed text-ivory-300">{current.caption}</p>
          <div className="mt-6 grid grid-cols-4 gap-2.5">
            {photos.map((p, i) => (
              <button key={p.id} type="button" onClick={() => setIdx(i)} className={`aspect-[3/4] cursor-pointer overflow-hidden rounded-xl border ${i === idx ? 'border-gold-300 ring-2 ring-gold-300/35' : 'border-gold-400/25 opacity-60 hover:opacity-100'}`}>
                <img src={p.imageUrl} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      </div>
      {lightbox && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4" role="dialog" aria-modal="true">
          <button type="button" onClick={() => setLightbox(false)} aria-label="Close" className="absolute top-4 right-4 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-gold-400/40 text-gold-200"><X className="h-5 w-5" /></button>
          <img src={current.imageUrl} alt={current.imageAlt} className="max-h-[82dvh] w-auto rounded-2xl border border-gold-400/35 object-contain" />
        </div>
      )}
    </section>
  );
};
