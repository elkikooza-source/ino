import { useEffect, useRef } from 'react';

interface FireworkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  size: number;
  color: string;
  trail: Array<{ x: number; y: number }>;
}

interface FireworkRocket {
  x: number;
  y: number;
  vy: number;
  targetY: number;
  color: string;
}

const FIREWORK_PALETTE = [
  '242, 217, 173', // warm champagne
  '227, 192, 136', // champagne gold
  '250, 243, 235', // soft ivory
  '229, 169, 180', // muted rose blush
  '214, 164, 102', // antique gold
];

interface FireworksCanvasProps {
  active: boolean;
}

export function FireworksCanvas({ active }: FireworksCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = canvas.parentElement?.clientWidth || window.innerWidth;
    let height = canvas.parentElement?.clientHeight || window.innerHeight;
    let rafId = 0;

    const particles: FireworkParticle[] = [];
    const rockets: FireworkRocket[] = [];
    let lastLaunch = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.parentElement?.clientWidth || window.innerWidth;
      height = canvas.parentElement?.clientHeight || window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const explode = (x: number, y: number, color: string) => {
      const count = width < 640 ? 44 : 68;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.16;
        const speed = 1.4 + Math.random() * 3.6;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.009 + Math.random() * 0.011,
          size: 1.1 + Math.random() * 1.9,
          color: Math.random() < 0.72 ? color : FIREWORK_PALETTE[Math.floor(Math.random() * FIREWORK_PALETTE.length)],
          trail: [],
        });
      }
    };

    const launchRocket = (xRatio?: number, yRatio?: number) => {
      const x = width * (xRatio ?? 0.16 + Math.random() * 0.68);
      const targetY = height * (yRatio ?? 0.16 + Math.random() * 0.36);
      const color = FIREWORK_PALETTE[Math.floor(Math.random() * FIREWORK_PALETTE.length)];
      rockets.push({
        x,
        y: height + 10,
        vy: -(6.8 + Math.random() * 2.8),
        targetY,
        color,
      });
    };

    resize();

    if (prefersReduced) {
      // Static golden celebration sparkles for reduced motion users
      for (let b = 0; b < 4; b++) {
        explode(width * (0.2 + b * 0.2), height * (0.24 + (b % 2) * 0.14), FIREWORK_PALETTE[b % FIREWORK_PALETTE.length]);
      }
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        ctx.beginPath();
        ctx.arc(p.x + p.vx * 18, p.y + p.vy * 18, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, 0.65)`;
        ctx.fill();
      }
      return;
    }

    // Immediate opening salvo framing 2027 cleanly
    explode(width * 0.2, height * 0.28, FIREWORK_PALETTE[3]);
    explode(width * 0.8, height * 0.26, FIREWORK_PALETTE[0]);
    explode(width * 0.14, height * 0.56, FIREWORK_PALETTE[1]);
    explode(width * 0.86, height * 0.54, FIREWORK_PALETTE[2]);

    const tick = (now: number) => {
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'lighter';

      if (now - lastLaunch > 950 + Math.random() * 850 && rockets.length < 4) {
        launchRocket();
        lastLaunch = now;
      }

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.y += r.vy;
        r.vy *= 0.988;

        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r.color}, 0.95)`;
        ctx.fill();

        if (r.y <= r.targetY || r.vy > -1.4) {
          explode(r.x, r.y, r.color);
          rockets.splice(i, 1);
        }
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.trail.push({ x: p.x, y: p.y });
        if (p.trail.length > 9) p.trail.shift();

        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.978;
        p.vy = p.vy * 0.978 + 0.028;
        p.alpha -= p.decay;

        if (p.alpha <= 0.02) {
          particles.splice(i, 1);
          continue;
        }

        if (p.trail.length > 1) {
          const grad = ctx.createLinearGradient(
            p.trail[0].x,
            p.trail[0].y,
            p.x,
            p.y
          );
          grad.addColorStop(0, `rgba(${p.color}, 0)`);
          grad.addColorStop(1, `rgba(${p.color}, ${(p.alpha * 0.58).toFixed(3)})`);
          ctx.beginPath();
          ctx.moveTo(p.trail[0].x, p.trail[0].y);
          ctx.lineTo(p.x, p.y);
          ctx.strokeStyle = grad;
          ctx.lineWidth = p.size * 0.95;
          ctx.lineCap = 'round';
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 2.2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${(p.alpha * 0.22).toFixed(3)})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${p.alpha.toFixed(3)})`;
        ctx.fill();
      }

      ctx.globalCompositeOperation = 'source-over';
      rafId = window.requestAnimationFrame(tick);
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (event.target instanceof Element && event.target.closest('button, a')) {
        return;
      }
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      if (x >= 0 && y >= 0 && x <= rect.width && y <= rect.height) {
        const color = FIREWORK_PALETTE[Math.floor(Math.random() * FIREWORK_PALETTE.length)];
        explode(x, y, color);
      }
    };

    const parent = canvas.parentElement;
    rafId = window.requestAnimationFrame(tick);
    window.addEventListener('resize', resize, { passive: true });
    parent?.addEventListener('pointerdown', handlePointerDown);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      parent?.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [active]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      data-testid="fireworks-canvas"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 h-full w-full"
    />
  );
}
