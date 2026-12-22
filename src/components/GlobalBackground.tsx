import { useEffect, useRef } from 'react';

interface GlobalBackgroundProps {
  theme: 'dark' | 'light';
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
}

export function GlobalBackground({ theme }: GlobalBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const spotlightRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const spotlight = spotlightRef.current;
    if (!spotlight) return;

    const handleMouseMove = (e: MouseEvent) => {
      spotlight.style.transform = `translate3d(${e.clientX - 280}px, ${e.clientY - 280}px, 0)`;
      spotlight.style.opacity = '1';
    };

    const handleMouseLeave = () => {
      spotlight.style.opacity = '0';
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const count = Math.min(72, Math.max(32, Math.floor((width * height) / 26000)));
    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      radius: Math.random() * 1.5 + 0.6,
      alpha: Math.random() * 0.45 + 0.15,
    }));

    const pointer = { x: -9999, y: -9999 };
    const onPointerMove = (e: MouseEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };
    const onPointerLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('mousemove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const dotRgb = theme === 'dark' ? '125, 211, 252' : '37, 99, 235';
    const lineRgb = theme === 'dark' ? '56, 189, 248' : '37, 99, 235';

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReduced) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${dotRgb}, ${p.alpha})`;
        ctx.fill();

        // Subtle constellation links between nearby particles
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 16900) {
            const opacity = (1 - Math.sqrt(distSq) / 130) * (theme === 'dark' ? 0.14 : 0.08);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${lineRgb}, ${opacity})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        // Subtle cursor link
        const mdx = p.x - pointer.x;
        const mdy = p.y - pointer.y;
        const mDistSq = mdx * mdx + mdy * mdy;
        if (mDistSq < 25600) {
          const mOpacity = (1 - Math.sqrt(mDistSq) / 160) * (theme === 'dark' ? 0.28 : 0.16);
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.strokeStyle = `rgba(${lineRgb}, ${mOpacity})`;
          ctx.lineWidth = 0.9;
          ctx.stroke();
        }
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
      window.removeEventListener('resize', onResize);
    };
  }, [theme]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Architectural Blueprint Grid across entire viewport */}
      <div className="bg-blueprint-grid absolute inset-0" />

      {/* Multi-zone ambient aurora glows */}
      <div
        className="animate-aurora-slow absolute -top-48 -left-32 h-[540px] w-[540px] rounded-full blur-[130px]"
        style={{
          background:
            theme === 'dark'
              ? 'radial-gradient(circle, rgba(56, 189, 248, 0.17) 0%, transparent 70%)'
              : 'radial-gradient(circle, rgba(37, 99, 235, 0.12) 0%, transparent 70%)',
        }}
      />
      <div
        className="animate-aurora-reverse absolute top-[35%] -right-40 h-[600px] w-[600px] rounded-full blur-[140px]"
        style={{
          background:
            theme === 'dark'
              ? 'radial-gradient(circle, rgba(59, 130, 246, 0.15) 0%, transparent 70%)'
              : 'radial-gradient(circle, rgba(14, 165, 233, 0.11) 0%, transparent 70%)',
        }}
      />
      <div
        className="animate-aurora-slow absolute -bottom-48 left-[18%] h-[560px] w-[620px] rounded-full blur-[140px]"
        style={{
          background:
            theme === 'dark'
              ? 'radial-gradient(circle, rgba(14, 165, 233, 0.14) 0%, transparent 70%)'
              : 'radial-gradient(circle, rgba(59, 130, 246, 0.10) 0%, transparent 70%)',
        }}
      />

      {/* Interactive constellation canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Global cursor-reactive soft glow */}
      <div
        ref={spotlightRef}
        className="absolute top-0 left-0 h-[560px] w-[560px] rounded-full opacity-0 blur-[110px] transition-opacity duration-500"
        style={{
          background: 'radial-gradient(circle, var(--glow) 0%, transparent 68%)',
        }}
      />

      {/* Subtle radial vignette for edge depth */}
      <div
        className="absolute inset-0"
        style={{
          background:
            theme === 'dark'
              ? 'radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(3, 7, 18, 0.65) 100%)'
              : 'radial-gradient(ellipse at 50% 45%, transparent 65%, rgba(226, 232, 240, 0.45) 100%)',
        }}
      />
    </div>
  );
}

