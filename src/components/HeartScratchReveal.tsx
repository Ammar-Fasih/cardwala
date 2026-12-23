import React, { useCallback, useEffect, useRef, useState } from 'react';
import { CalendarHeart, RotateCcw, Sparkles } from 'lucide-react';
import { BrassDivider, OliveCornerSprig } from './BotanicalOrnaments';

interface HeartScratchRevealProps {
  dateDisplay: string;
  weekday: string;
  heading: string;
  message: string;
  onRevealed: () => void;
}

const CANVAS_W = 320;
const CANVAS_H = 292;

function drawHeartPath(ctx: CanvasRenderingContext2D, cx: number, cy: number, size: number) {
  ctx.beginPath();
  const topCurveHeight = size * 0.3;
  ctx.moveTo(cx, cy + topCurveHeight);
  // Left top curve
  ctx.bezierCurveTo(
    cx,
    cy,
    cx - size / 2,
    cy,
    cx - size / 2,
    cy + topCurveHeight,
  );
  // Left bottom curve
  ctx.bezierCurveTo(
    cx - size / 2,
    cy + (size + topCurveHeight) / 2,
    cx,
    cy + (size + topCurveHeight) / 1.48,
    cx,
    cy + size,
  );
  // Right bottom curve
  ctx.bezierCurveTo(
    cx,
    cy + (size + topCurveHeight) / 1.48,
    cx + size / 2,
    cy + (size + topCurveHeight) / 2,
    cx + size / 2,
    cy + topCurveHeight,
  );
  // Right top curve
  ctx.bezierCurveTo(cx + size / 2, cy, cx, cy, cx, cy + topCurveHeight);
  ctx.closePath();
}

export const HeartScratchReveal: React.FC<HeartScratchRevealProps> = ({
  dateDisplay,
  weekday,
  heading,
  message,
  onRevealed,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const strokeCountRef = useRef(0);

  const [revealed, setRevealed] = useState(false);
  const [hasScratched, setHasScratched] = useState(false);

  const paintFoil = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = CANVAS_W * dpr;
    canvas.height = CANVAS_H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);

    ctx.save();
    drawHeartPath(ctx, CANVAS_W / 2, 22, 248);
    ctx.clip();

    // Brushed sage-green & muted olive metallic foil gradient
    const grad = ctx.createLinearGradient(0, 0, CANVAS_W, CANVAS_H);
    grad.addColorStop(0, '#8FA18D');
    grad.addColorStop(0.28, '#738571');
    grad.addColorStop(0.54, '#92A590');
    grad.addColorStop(0.8, '#5F715E');
    grad.addColorStop(1, '#7D8F7B');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

    // Subtle brass sparkle grain across foil
    for (let i = 0; i < 420; i += 1) {
      const x = Math.random() * CANVAS_W;
      const y = Math.random() * CANVAS_H;
      const r = Math.random() * 1.3;
      ctx.fillStyle =
        Math.random() > 0.5 ? 'rgba(251, 247, 240, 0.16)' : 'rgba(184, 155, 94, 0.2)';
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Diagonal light sheen band
    const sheen = ctx.createLinearGradient(60, 0, 260, CANVAS_H);
    sheen.addColorStop(0, 'rgba(255,255,255,0)');
    sheen.addColorStop(0.45, 'rgba(251, 247, 240, 0.22)');
    sheen.addColorStop(0.6, 'rgba(255,255,255,0)');
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

    // Inscribed prompt text directly on the foil
    ctx.fillStyle = 'rgba(251, 247, 240, 0.94)';
    ctx.font = 'italic 500 28px "Cormorant Garamond", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('Scratch Here', CANVAS_W / 2, 134);

    ctx.fillStyle = 'rgba(245, 239, 228, 0.8)';
    ctx.font = '500 11px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('TO REVEAL THE DATE', CANVAS_W / 2, 158);
    ctx.restore();

    // Fine cream-brass heart outline stroke
    drawHeartPath(ctx, CANVAS_W / 2, 22, 248);
    ctx.strokeStyle = 'rgba(184, 155, 94, 0.65)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    strokeCountRef.current = 0;
  }, []);

  useEffect(() => {
    paintFoil();
  }, [paintFoil]);

  const checkScratchPercent = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { width, height } = canvas;
    const pixels = ctx.getImageData(0, 0, width, height).data;
    let totalOpaqueExpected = 0;
    let cleared = 0;

    // Sample every 16th pixel for fast mobile execution
    for (let i = 3; i < pixels.length; i += 64) {
      totalOpaqueExpected += 1;
      if (pixels[i] < 120) cleared += 1;
    }

    // Whole bounding box includes corners outside heart (~40% already alpha=0),
    // so >= 62% transparent across full canvas corresponds to ~40%+ of heart scratched
    if (cleared / Math.max(1, totalOpaqueExpected) > 0.62) {
      setRevealed(true);
      onRevealed();
    }
  }, [onRevealed, revealed]);

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * CANVAS_W;
    const y = ((clientY - rect.top) / rect.height) * CANVAS_H;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 36;

    if (lastPointRef.current) {
      ctx.beginPath();
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(x, y, 20, 0, Math.PI * 2);
      ctx.fill();
    }

    lastPointRef.current = { x, y };
    strokeCountRef.current += 1;
    if (!hasScratched) setHasScratched(true);

    if (strokeCountRef.current % 8 === 0) {
      checkScratchPercent();
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (revealed) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    lastPointRef.current = null;
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current || revealed) return;
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    drawingRef.current = false;
    lastPointRef.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    checkScratchPercent();
  };

  const handleInstantReveal = () => {
    if (revealed) return;
    setRevealed(true);
    setHasScratched(true);
    onRevealed();
  };

  const handleReplay = () => {
    setRevealed(false);
    setHasScratched(false);
    window.requestAnimationFrame(() => paintFoil());
  };

  return (
    <section
      id="reveal"
      aria-labelledby="scratch-heading"
      className="relative mx-auto w-full max-w-3xl scroll-mt-6 px-5 py-16 sm:px-8 sm:py-22"
    >
      <div className="text-center">
        <p className="font-script text-3xl text-sage-deep sm:text-4xl">Save the Date</p>
        <h2
          id="scratch-heading"
          className="mt-1 font-serif text-3xl font-semibold text-ink sm:text-4xl"
        >
          Scratch to Uncover Our Day
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-muted">
          Gently rub your finger across the sage foil heart below — or tap reveal to uncover our keepsake date.
        </p>
      </div>

      <BrassDivider className="my-7" />

      {/* Warm Cream & Blush Stationery Keepsake Card */}
      <div className="paper-grain relative mx-auto max-w-lg overflow-hidden rounded-[28px] border border-brass/35 bg-gradient-to-b from-parchment via-[#FBF7F0] to-blush p-6 text-center shadow-[0_20px_48px_rgba(35,38,35,0.08)] sm:p-10">
        <OliveCornerSprig className="pointer-events-none absolute top-2 left-2 h-14 w-14 opacity-55" />
        <OliveCornerSprig flipX className="pointer-events-none absolute top-2 right-2 h-14 w-14 opacity-55" />

        {/* Interactive Heart Stack */}
        <div className="relative mx-auto flex h-[292px] w-full max-w-[320px] items-center justify-center">
          {/* Revealed Blush/Cream Keepsake Content Underneath */}
          <div
            className={`absolute inset-0 flex flex-col items-center justify-center px-6 text-center ${
              revealed ? 'keepsake-reveal' : ''
            }`}
          >
            <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-brass/45 bg-parchment px-4 py-1.5 text-xs font-medium tracking-[0.14em] text-sage-deep uppercase">
              <CalendarHeart className="h-3.5 w-3.5 shrink-0 text-brass-deep" />
              {weekday}
            </div>
            <p className="font-serif text-4xl font-semibold leading-tight text-ink sm:text-5xl">
              {dateDisplay}
            </p>
            <p className="mt-2 font-script text-2xl text-brass-deep">{heading}</p>
            <p className="mt-1.5 max-w-[230px] text-xs leading-relaxed text-ink-muted">
              {message}
            </p>
          </div>

          {/* Scratchable Sage-Green Canvas Foil Layer */}
          <canvas
            ref={canvasRef}
            width={CANVAS_W}
            height={CANVAS_H}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            aria-label="Scratchable sage green heart covering the wedding date"
            className={`relative z-10 h-[292px] w-[320px] max-w-full cursor-pointer touch-none select-none transition-opacity duration-700 ${
              revealed ? 'pointer-events-none opacity-0' : 'opacity-100'
            }`}
          />
        </div>

        {/* Accessible Controls */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
          {!revealed ? (
            <button
              type="button"
              onClick={handleInstantReveal}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-sage-deep/40 bg-sage-soft px-6 text-xs font-medium tracking-wide text-sage-deep transition-colors hover:bg-sage hover:text-[#FBF7F0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage"
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0" />
              {hasScratched ? 'Finish Revealing' : 'Reveal Date'}
            </button>
          ) : (
            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-brass/45 bg-parchment px-5 text-xs font-medium text-ink-muted transition-colors hover:border-sage hover:text-sage-deep"
            >
              <RotateCcw className="h-3.5 w-3.5 shrink-0" />
              Scratch Again
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
