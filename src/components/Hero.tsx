import {
  ArrowRight,
  Award,
  Code2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { profile } from '../data/portfolio';

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24"
    >
      {/* Ambient top glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full blur-[120px]"
        style={{ background: 'radial-gradient(ellipse, var(--glow) 0%, transparent 70%)' }}
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="animate-reveal max-w-4xl">
          <div className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--accent-soft)] px-3.5 py-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="font-mono-tech text-xs font-medium text-[var(--accent)]">
              {profile.availability}
            </span>
          </div>

          <h1 className="font-display text-4xl leading-[1.06] font-bold tracking-tight sm:text-6xl lg:text-[4.25rem]">
            {profile.headlinePrefix}{' '}
            <span className="font-serif-accent font-normal text-[var(--accent)] italic">
              {profile.headlineAccent}
            </span>{' '}
            {profile.headlineSuffix}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
            {profile.summary}
          </p>

          {/* Quick metadata pills */}
          <div className="mt-6 flex flex-wrap items-center gap-3 font-mono-tech text-xs text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1.5">
              <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" />
              {profile.location}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1.5">
              <Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" />
              {profile.relocation}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1.5">
              <Code2 className="h-3.5 w-3.5 text-[var(--accent)]" />
              B.Tech AI &apos;27 • CGPA 8.12
            </span>
          </div>

          {/* Action buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-slate-950 shadow-[0_10px_30px_-10px_var(--accent)] transition hover:brightness-110"
            >
              <span>Explore Projects</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>

            <a
              href="#certifications"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-3 text-sm font-semibold text-[var(--text)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <Award className="h-4 w-4 text-[var(--accent)]" />
              <span>Certificates</span>
            </a>

            <div className="flex items-center gap-2 sm:ml-2">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Profile"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-muted)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-muted)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Send Email"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-muted)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Marquee strip */}
      <div className="mt-16 border-y border-[var(--border)] bg-[var(--surface)] py-3.5">
        <div className="animate-marquee items-center gap-8">
          {[...profile.marqueeSkills, ...profile.marqueeSkills].map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center gap-8">
              <span className="font-mono-tech text-xs font-medium tracking-[0.2em] text-[var(--text-muted)] uppercase">
                {item}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

