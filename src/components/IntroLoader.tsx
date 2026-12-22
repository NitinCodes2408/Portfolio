import { useEffect, useState } from 'react';
import { profile } from '../data/portfolio';

interface IntroLoaderProps {
  onComplete: () => void;
}

const CELLS = Array.from({ length: 24 }, (_, idx) => idx);

export function IntroLoader({ onComplete }: IntroLoaderProps) {
  const [phase, setPhase] = useState<'enter' | 'trimming' | 'done'>('enter');

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onComplete();
      return;
    }

    const trimTimer = window.setTimeout(() => setPhase('trimming'), 680);
    const doneTimer = window.setTimeout(() => {
      setPhase('done');
      onComplete();
    }, 1220);

    return () => {
      window.clearTimeout(trimTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  if (phase === 'done') return null;

  return (
    <div
      onClick={() => {
        setPhase('done');
        onComplete();
      }}
      role="status"
      aria-label="Loading portfolio"
      className={`site-loader cursor-pointer ${phase === 'trimming' ? 'trimming exit-curtain' : ''}`}
    >
      <div className="site-loader-grid" aria-hidden="true">
        {CELLS.map((idx) => (
          <div
            key={idx}
            className="site-loader-cell"
            style={{
              animationDelay: phase === 'trimming' ? `${(idx % 6) * 45}ms` : `${(idx % 5) * 90}ms`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center gap-4 px-6 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-sky-400/30 bg-sky-500/10 shadow-[0_0_40px_rgba(56,189,248,0.22)]">
          <span className="font-display text-xl font-bold tracking-tight text-sky-300">
            {profile.initials}
          </span>
        </div>
        <div className="overflow-hidden">
          <p className="font-display text-3xl font-semibold tracking-tight text-slate-100 sm:text-5xl">
            {profile.name}
          </p>
        </div>
        <p className="font-mono-tech text-xs tracking-[0.26em] text-sky-300/80 uppercase">
          AI Engineer • Full-Stack Developer
        </p>
      </div>
    </div>
  );
}

