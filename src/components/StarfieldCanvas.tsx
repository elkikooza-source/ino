import { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  radius: number;
  baseAlpha: number;
  twinkleSpeed: number;
  twinklePhase: number;
  tint: string;
  depth: number;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  length: number;
}

const STAR_TINTS = [
  '250, 243, 235', // warm ivory
  '227, 192, 136', // champagne gold
  '242, 217, 173', // pale champagne
  '229, 169, 180', // soft blush
];

export function StarfieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = 0;
    let scrollY = window.scrollY;
    let stars: Star[] = [];
    const shooters: ShootingStar[] = [];
    let nextShooterAt = performance.now() + 4500;

    const seedStars = () => {
      const area = width * height;
      const count = Math.min(180, Math.max(70, Math.floor(area / 9200)));
      stars = Array.from({ length: count }, (_, idx) => {
        const rand = (Math.sin(idx * 91.73) * 10000) % 1;
        const positive = rand < 0 ? rand + 1 : rand;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          radius: Math.random() < 0.14 ? 1.55 + Math.random() * 0.7 : 0.6 + Math.random() * 0.9,
          baseAlpha: 0.22 + positive * 0.58,
          twinkleSpeed: 0.0007 + Math.random() * 0.0018,
          twinklePhase: Math.random() * Math.PI * 2,
          tint: STAR_TINTS[Math.floor(Math.random() * STAR_TINTS.length)],
          depth: 0.04 + Math.random() * 0.14,
        };
      });
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedStars();
    };

    const handleScroll = () => {
      scrollY = window.scrollY;
    };

    const renderFrame = (now: number) => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];
        const parallaxOffset = prefersReduced ? 0 : (scrollY * star.depth) % height;
        let py = star.y - parallaxOffset;
        if (py < 0) py += height;

        const twinkle = prefersReduced
          ? 1
          : 0.55 + 0.45 * Math.sin(now * star.twinkleSpeed + star.twinklePhase);
        const alpha = star.baseAlpha * twinkle;

        ctx.beginPath();
        ctx.arc(star.x, py, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${star.tint}, ${alpha.toFixed(3)})`;
        ctx.fill();

        if (star.radius > 1.5) {
          ctx.beginPath();
          ctx.arc(star.x, py, star.radius * 3.1, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${star.tint}, ${(alpha * 0.14).toFixed(3)})`;
          ctx.fill();
        }
      }

      if (!prefersReduced && !document.hidden) {
        if (now >= nextShooterAt && shooters.length < 1) {
          shooters.push({
            x: width * (0.15 + Math.random() * 0.65),
            y: height * (0.04 + Math.random() * 0.25),
            vx: 5.4 + Math.random() * 2.4,
            vy: 2.2 + Math.random() * 1.4,
            life: 0,
            maxLife: 48 + Math.random() * 24,
            length: 75 + Math.random() * 55,
          });
          nextShooterAt = now + 7000 + Math.random() * 9000;
        }

        for (let i = shooters.length - 1; i >= 0; i--) {
          const s = shooters[i];
          s.x += s.vx;
          s.y += s.vy;
          s.life += 1;

          const progress = s.life / s.maxLife;
          const opacity = Math.sin(progress * Math.PI) * 0.65;

          const norm = Math.hypot(s.vx, s.vy);
          const tailX = s.x - (s.vx / norm) * s.length;
          const tailY = s.y - (s.vy / norm) * s.length;

          const grad = ctx.createLinearGradient(s.x, s.y, tailX, tailY);
          grad.addColorStop(0, `rgba(250, 232, 196, ${opacity.toFixed(3)})`);
          grad.addColorStop(0.5, `rgba(227, 192, 136, ${(opacity * 0.35).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(227, 192, 136, 0)');

          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.25;
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(tailX, tailY);
          ctx.stroke();

          if (s.life >= s.maxLife) {
            shooters.splice(i, 1);
          }
        }
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    resize();
    renderFrame(performance.now());

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      data-testid="starfield-canvas"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-90"
    />
  );
}
