import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X, ZoomIn, ZoomOut } from 'lucide-react';
import type { GalleryPhoto } from '../types';
import { BotanicalWreath, BrassDivider, OliveCornerSprig } from './BotanicalOrnaments';

interface CoupleGalleryProps {
  photos: GalleryPhoto[];
  monogram: string;
}

const PlaceholderCard: React.FC<{ title: string; monogram: string }> = ({ title, monogram }) => (
  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-sage-soft via-parchment to-linen p-6 text-center">
    <div className="relative flex h-24 w-24 items-center justify-center">
      <BotanicalWreath size={96} className="absolute text-sage-deep/50" />
      <span className="font-serif text-2xl font-semibold text-ink">{monogram}</span>
    </div>
    <p className="mt-4 font-serif text-xl italic text-ink">{title}</p>
    <p className="mt-1 text-xs text-ink-muted">Portrait frame ready</p>
  </div>
);

export const CoupleGallery: React.FC<CoupleGalleryProps> = ({ photos, monogram }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  const startXRef = useRef(0);
  const movedRef = useRef(false);
  const total = photos.length;

  const goPrev = useCallback(() => {
    setActiveIndex((i) => (i - 1 + total) % total);
    setZoomed(false);
  }, [total]);

  const goNext = useCallback(() => {
    setActiveIndex((i) => (i + 1) % total);
    setZoomed(false);
  }, [total]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [goNext, goPrev, lightboxOpen]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    startXRef.current = e.clientX;
    movedRef.current = false;
    setDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    const dx = e.clientX - startXRef.current;
    if (Math.abs(dx) > 8) movedRef.current = true;
    setDragX(dx);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    setDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    if (Math.abs(dragX) > 60) {
      if (dragX < 0) goNext();
      else goPrev();
    } else if (!movedRef.current) {
      setLightboxOpen(true);
    }
    setDragX(0);
  };

  const isMissing = (photo: GalleryPhoto) => !photo.imageUrl || Boolean(failedIds[photo.id]);
  const current = photos[activeIndex];
  if (!total) return null;

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="mx-auto w-full max-w-6xl scroll-mt-6 px-5 py-16 sm:px-8 sm:py-22"
    >
      <div className="text-center">
        <p className="font-script text-3xl text-sage-deep sm:text-4xl">Captured Moments</p>
        <h2
          id="gallery-heading"
          className="mt-1 font-serif text-3xl font-semibold text-ink sm:text-4xl"
        >
          Portrait Gallery
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-muted">
          Swipe left or right through our portraits. Tap any frame to view full screen.
        </p>
      </div>

      <BrassDivider className="my-8" />

      <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-10 md:grid-cols-12">
        {/* Stacked 3:4 Portrait Carousel */}
        <div className="relative mx-auto flex w-full max-w-[330px] flex-col items-center md:col-span-6 lg:max-w-[360px]">
          <div className="relative aspect-[3/4] w-full">
            {photos.map((photo, idx) => {
              const offset = (idx - activeIndex + total) % total;
              const isFront = offset === 0;
              const isNext = offset === 1;
              const isPrev = offset === total - 1;
              if (!isFront && !isNext && !isPrev && offset !== 2) return null;

              let transform = 'translate3d(0, 14px, 0) scale(0.9)';
              let opacity = 0.45;
              let zIndex = 10;

              if (isFront) {
                transform = `translate3d(${dragX}px, ${Math.abs(dragX) * -0.04}px, 0) rotate(${dragX * 0.035}deg) scale(1)`;
                opacity = 1;
                zIndex = 30;
              } else if (isNext) {
                transform = 'translate3d(18px, 10px, 0) rotate(3.5deg) scale(0.95)';
                opacity = 0.78;
                zIndex = 20;
              } else if (isPrev) {
                transform = 'translate3d(-18px, 10px, 0) rotate(-3.5deg) scale(0.95)';
                opacity = 0.78;
                zIndex = 15;
              }

              return (
                <div
                  key={photo.id}
                  role={isFront ? 'button' : undefined}
                  tabIndex={isFront ? 0 : -1}
                  aria-label={isFront ? `Open ${photo.title} in lightbox` : undefined}
                  onPointerDown={isFront ? handlePointerDown : undefined}
                  onPointerMove={isFront ? handlePointerMove : undefined}
                  onPointerUp={isFront ? handlePointerUp : undefined}
                  onPointerCancel={isFront ? handlePointerUp : undefined}
                  onKeyDown={
                    isFront
                      ? (e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setLightboxOpen(true);
                          }
                        }
                      : undefined
                  }
                  style={{
                    transform,
                    opacity,
                    zIndex,
                    transition:
                      isFront && dragging
                        ? 'none'
                        : 'transform 520ms cubic-bezier(0.16, 1, 0.3, 1), opacity 400ms ease',
                  }}
                  className={`absolute inset-0 overflow-hidden rounded-[26px] border border-brass/40 bg-parchment p-2 shadow-[0_22px_48px_rgba(35,38,35,0.16)] ${
                    isFront
                      ? 'cursor-grab touch-pan-y select-none active:cursor-grabbing focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage'
                      : 'pointer-events-none'
                  }`}
                >
                  <div className="relative h-full w-full overflow-hidden rounded-[18px] bg-linen">
                    {!isMissing(photo) ? (
                      <img
                        src={photo.imageUrl}
                        alt={photo.imageAlt}
                        draggable={false}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedIds((prev) => ({ ...prev, [photo.id]: true }))
                        }
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <PlaceholderCard title={photo.title} monogram={monogram} />
                    )}

                    {isFront && (
                      <div className="pointer-events-none absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-parchment/88 text-ink shadow-sm backdrop-blur-sm">
                        <Maximize2 className="h-3.5 w-3.5" />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Controls */}
          <div className="mt-7 flex items-center gap-4">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous portrait"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-brass/45 bg-parchment text-ink transition-colors hover:bg-sage-soft hover:text-sage-deep"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2">
              {photos.map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View portrait ${idx + 1}: ${photo.title}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    activeIndex === idx ? 'w-7 bg-sage-deep' : 'w-2 bg-sage/35'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next portrait"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-brass/45 bg-parchment text-ink transition-colors hover:bg-sage-soft hover:text-sage-deep"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Caption & Thumbnail Picker */}
        <div className="relative flex flex-col items-center text-center md:col-span-6 md:items-start md:text-left">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-sage-deep tabular-nums">
            {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            <span aria-hidden="true" className="mx-2 text-brass">·</span>
            {current.meta}
          </p>
          <h3 className="mt-2 font-serif text-3xl font-semibold italic text-ink sm:text-4xl">
            {current.title}
          </h3>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-muted sm:text-base">
            {current.caption}
          </p>

          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            className="mt-6 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-sage-deep/40 bg-sage-soft px-5 text-xs font-medium text-sage-deep transition-colors hover:bg-sage hover:text-[#FBF7F0]"
          >
            <Maximize2 className="h-3.5 w-3.5" />
            Open Full Screen
          </button>

          <div className="mt-7 grid w-full max-w-md grid-cols-4 gap-3">
            {photos.map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Select ${photo.title}`}
                className={`aspect-[3/4] cursor-pointer overflow-hidden rounded-xl border p-1 transition-all ${
                  idx === activeIndex
                    ? 'border-sage-deep bg-parchment ring-2 ring-sage/30'
                    : 'border-brass/30 bg-parchment/70 opacity-65 hover:opacity-100'
                }`}
              >
                {!isMissing(photo) ? (
                  <img
                    src={photo.imageUrl}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="h-full w-full rounded-lg object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center rounded-lg bg-sage-soft font-serif text-xs text-sage-deep">
                    {monogram}
                  </div>
                )}
              </button>
            ))}
          </div>

          <OliveCornerSprig
            flipX
            flipY
            className="pointer-events-none mt-4 hidden h-12 w-12 opacity-40 md:block md:self-end"
          />
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#1E1F1D]/92 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
        >
          <div className="absolute top-4 right-4 left-4 z-10 flex items-center justify-between">
            <span className="text-xs font-medium tracking-wide text-[#F5EFE4] tabular-nums">
              {activeIndex + 1} / {total} · {current.meta}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#F5EFE4]/30 bg-black/30 text-[#F5EFE4] hover:bg-white/15"
              >
                {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={() => {
                  setLightboxOpen(false);
                  setZoomed(false);
                }}
                aria-label="Close gallery"
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#F5EFE4]/30 bg-black/30 text-[#F5EFE4] hover:bg-white/15"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="relative flex max-h-[76dvh] w-full max-w-3xl items-center justify-center overflow-auto">
            {!isMissing(current) ? (
              <img
                src={current.imageUrl}
                alt={current.imageAlt}
                referrerPolicy="no-referrer"
                onClick={() => setZoomed((z) => !z)}
                className={`max-h-[74dvh] w-auto rounded-2xl border border-brass/35 bg-parchment p-1.5 object-contain shadow-2xl transition-transform duration-300 ${
                  zoomed ? 'scale-150 cursor-zoom-out' : 'scale-100 cursor-zoom-in'
                }`}
              />
            ) : (
              <div className="aspect-[3/4] h-[60dvh] overflow-hidden rounded-2xl">
                <PlaceholderCard title={current.title} monogram={monogram} />
              </div>
            )}
          </div>

          <div className="mt-4 flex w-full max-w-xl items-center justify-between gap-4">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous portrait"
              className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#F5EFE4]/30 text-[#F5EFE4] hover:bg-white/15"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="text-center">
              <p className="font-serif text-xl italic text-[#FBF7F0]">{current.title}</p>
              <p className="text-xs text-[#D5CFC2]">{current.caption}</p>
            </div>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next portrait"
              className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#F5EFE4]/30 text-[#F5EFE4] hover:bg-white/15"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
