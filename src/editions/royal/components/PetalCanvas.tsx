import React, { useEffect, useRef } from 'react';

interface Petal {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  swayAmp: number;
  swaySpeed: number;
  swayOffset: number;
  rotation: number;
  rotSpeed: number;
  flip: number;
  flipSpeed: number;
  opacity: number;
  kind: 'rose' | 'marigold' | 'gold' | 'bokeh';
  color: string;
}

const ROSE_COLORS = ['#8f1a33', '#b32844', '#6d1226', '#c63b56'];
const MARIGOLD_COLORS = ['#e08924', '#f0a635', '#cf6e19', '#f4bf55'];

export const PetalCanvas: React.FC<{ burstKey?: number }> = ({ burstKey = 0 }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Petal[]>([]);
  const lastBurstRef = useRef<number>(burstKey);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const makePetal = (startY?: number): Petal => {
      const roll = Math.random();
      let kind: Petal['kind'] = 'rose';
      let color = ROSE_COLORS[Math.floor(Math.random() * ROSE_COLORS.length)];
      let size = 5 + Math.random() * 6.5;
      let opacity = 0.55 + Math.random() * 0.35;

      if (roll > 0.72 && roll <= 0.9) {
        kind = 'marigold';
        color = MARIGOLD_COLORS[Math.floor(Math.random() * MARIGOLD_COLORS.length)];
        size = 4.5 + Math.random() * 5;
      } else if (roll > 0.9) {
        kind = 'bokeh';
        color = '#f6dfa4';
        size = 2 + Math.random() * 4.5;
        opacity = 0.16 + Math.random() * 0.3;
      }

      return {
        x: Math.random() * width,
        y: startY !== undefined ? startY : Math.random() * height,
        size,
        speedY: kind === 'bokeh' ? -(0.14 + Math.random() * 0.25) : 0.48 + Math.random() * 0.85,
        speedX: (Math.random() - 0.5) * 0.35,
        swayAmp: kind === 'bokeh' ? 14 + Math.random() * 20 : 18 + Math.random() * 30,
        swaySpeed: 0.008 + Math.random() * 0.012,
        swayOffset: Math.random() * Math.PI * 2,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.025,
        flip: Math.random() * Math.PI * 2,
        flipSpeed: 0.012 + Math.random() * 0.022,
        opacity,
        kind,
        color,
      };
    };

    resize();
    const baseCount = width < 768 ? 28 : 42;
    particlesRef.current = Array.from({ length: baseCount }, () => makePetal());
    let tick = 0;

    const draw = () => {
      tick += 1;
      ctx.clearRect(0, 0, width, height);
      const list = particlesRef.current;
      for (let i = list.length - 1; i >= 0; i -= 1) {
        const p = list[i];
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(tick * p.swaySpeed + p.swayOffset) * (p.swayAmp * 0.012);
        p.rotation += p.rotSpeed;
        p.flip += p.flipSpeed;

        if (p.kind === 'bokeh') {
          if (p.y < -20) { p.y = height + 20; p.x = Math.random() * width; }
          const twinkle = 0.65 + 0.35 * Math.sin(tick * 0.03 + p.swayOffset);
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2.6);
          grad.addColorStop(0, `rgba(252, 232, 178, ${p.opacity * twinkle})`);
          grad.addColorStop(1, 'rgba(252, 232, 178, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 2.6, 0, Math.PI * 2);
          ctx.fill();
          continue;
        }

        if (p.y > height + 30) {
          if (list.length > baseCount) { list.splice(i, 1); continue; }
          p.y = -24;
          p.x = Math.random() * width;
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.scale(1, 0.45 + 0.55 * Math.abs(Math.cos(p.flip)));
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;
        if (p.kind === 'rose') {
          ctx.beginPath();
          ctx.moveTo(0, -p.size);
          ctx.bezierCurveTo(p.size * 1.15, -p.size * 0.55, p.size * 0.9, p.size * 0.95, 0, p.size);
          ctx.bezierCurveTo(-p.size * 0.95, p.size * 0.85, -p.size * 1.1, -p.size * 0.5, 0, -p.size);
          ctx.fill();
        } else if (p.kind === 'marigold') {
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 0.92, p.size * 0.48, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.moveTo(0, -p.size); ctx.lineTo(p.size * 0.65, 0); ctx.lineTo(0, p.size); ctx.lineTo(-p.size * 0.65, 0); ctx.closePath(); ctx.fill();
        }
        ctx.restore();
      }
      rafId = window.requestAnimationFrame(draw);
    };

    window.addEventListener('resize', resize, { passive: true });
    rafId = window.requestAnimationFrame(draw);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  useEffect(() => {
    if (burstKey === lastBurstRef.current) return;
    lastBurstRef.current = burstKey;
    const width = window.innerWidth;
    for (let i = 0; i < 24; i += 1) {
      const roll = Math.random();
      const kind: Petal['kind'] = roll > 0.6 ? 'marigold' : roll > 0.2 ? 'rose' : 'gold';
      particlesRef.current.push({
        x: Math.random() * width,
        y: -20 - Math.random() * 140,
        size: 5 + Math.random() * 6,
        speedY: 1.1 + Math.random() * 1.4,
        speedX: (Math.random() - 0.5) * 0.8,
        swayAmp: 22 + Math.random() * 28,
        swaySpeed: 0.012 + Math.random() * 0.012,
        swayOffset: Math.random() * Math.PI * 2,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.04,
        flip: Math.random() * Math.PI * 2,
        flipSpeed: 0.02 + Math.random() * 0.02,
        opacity: 0.85,
        kind,
        color: kind === 'rose' ? ROSE_COLORS[i % 4] : kind === 'marigold' ? MARIGOLD_COLORS[i % 4] : '#f6e4b8',
      });
    }
  }, [burstKey]);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-20" />;
};
