import { useState } from 'react';
import { Briefcase, Calendar, CheckCircle2, GraduationCap, MapPin, X } from 'lucide-react';
import { educationList, experienceList, profile, type ExperienceItem } from '../data/portfolio';

export function AboutAndEducation() {
  const [selectedExp, setSelectedExp] = useState<ExperienceItem | null>(null);

  return (
    <>
      {/* About & Education */}
      <section id="about" className="relative py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* About story */}
            <div className="lg:col-span-5">
              <p className="font-mono-tech text-xs tracking-[0.22em] text-[var(--accent)] uppercase">
                01 / Profile &amp; Foundation
              </p>
              <h2 className="font-display mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                Turning foundational CS &amp; AI into{' '}
                <span className="font-serif-accent font-normal text-[var(--accent)] italic">
                  shipped products.
                </span>
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                {profile.summary}
              </p>

              <div className="mt-7 space-y-3">
                {[
                  'Intermediate across Java, Python, JavaScript/TypeScript, SQL, React, and Node.js.',
                  'Hands-on with offline-first mobile apps (React Native + SQLite) & full-stack REST APIs.',
                  'Working knowledge of Pandas, NumPy, Scikit-learn, LLM APIs, and semantic embeddings.',
                ].map((point) => (
                  <div
                    key={point}
                    className="flex items-start gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3.5"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                    <p className="text-sm text-[var(--text-muted)]">{point}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Education Timeline */}
            <div id="education" className="lg:col-span-7">
              <div className="glass-panel rounded-3xl p-6 sm:p-8">
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                      <GraduationCap className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold">Education Timeline</h3>
                      <p className="font-mono-tech text-xs text-[var(--text-subtle)]">
                        Academic Progression (2020 — 2027)
                      </p>
                    </div>
                  </div>
                </div>

                <div className="relative space-y-5 before:absolute before:top-3 before:bottom-3 before:left-[15px] before:w-px before:bg-[var(--border-strong)]">
                  {educationList.map((edu) => (
                    <div key={edu.id} className="relative pl-10">
                      <span
                        className={`absolute top-2.5 left-2.5 h-3 w-3 rounded-full border-2 ${
                          edu.current
                            ? 'border-[var(--accent)] bg-[var(--accent)] shadow-[0_0_12px_var(--accent)]'
                            : 'border-[var(--border-strong)] bg-[var(--bg-elevated)]'
                        }`}
                      />
                      <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4 transition hover:border-[var(--border-strong)]">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div>
                            <h4 className="font-display text-base font-bold">{edu.degree}</h4>
                            <p className="text-xs font-medium text-[var(--accent)]">{edu.stream}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="rounded-lg border border-[var(--border)] bg-[var(--surface-strong)] px-2.5 py-1 font-mono-tech text-xs font-semibold text-[var(--text)]">
                              {edu.scoreLabel}: {edu.scoreValue}
                            </span>
                            <span className="font-mono-tech text-xs text-[var(--text-subtle)]">
                              {edu.year}
                            </span>
                          </div>
                        </div>
                        <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-[var(--text-muted)]">
                          <span>{edu.institution}</span>
                          <span className="inline-flex items-center gap-1 text-[var(--text-subtle)]">
                            <MapPin className="h-3 w-3" />
                            {edu.location}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="relative py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono-tech text-xs tracking-[0.22em] text-[var(--accent)] uppercase">
                02 / Experience
              </p>
              <h2 className="font-display mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                Industry Experience
              </h2>
            </div>
          </div>

          <div className="grid gap-6">
            {experienceList.map((exp) => (
              <article
                key={exp.id}
                onClick={() => setSelectedExp(exp)}
                className="glass-panel group cursor-pointer rounded-3xl p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--border-strong)] sm:p-8"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[var(--border-strong)] bg-[var(--accent-soft)] text-[var(--accent)]">
                      <Briefcase className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-xl font-bold">{exp.role}</h3>
                        <span className="rounded-full border border-[var(--border)] bg-[var(--surface-strong)] px-2.5 py-0.5 font-mono-tech text-[11px] text-[var(--accent)]">
                          {exp.type}
                        </span>
                      </div>
                      <p className="mt-1 text-sm font-semibold text-[var(--text-muted)]">
                        {exp.company}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1.5 font-mono-tech text-xs text-[var(--text-muted)]">
                      <Calendar className="h-3.5 w-3.5 text-[var(--accent)]" />
                      {exp.period}
                    </span>
                    <span className="font-mono-tech text-xs text-[var(--accent)] opacity-0 transition group-hover:opacity-100">
                      Details →
                    </span>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                  {exp.summary}
                </p>

                <ul className="mt-4 grid gap-2 sm:grid-cols-3">
                  {exp.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3 text-xs leading-relaxed text-[var(--text-muted)]"
                    >
                      {bullet}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[var(--border)] bg-[var(--surface-strong)] px-2.5 py-1 font-mono-tech text-xs text-[var(--text-muted)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Detail Modal */}
      {selectedExp && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="experience-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-md"
          onClick={() => setSelectedExp(null)}
        >
          <div
            className="glass-panel relative w-full max-w-xl rounded-3xl p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedExp(null)}
              aria-label="Close modal"
              className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-muted)] hover:text-[var(--text)]"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="font-mono-tech text-xs text-[var(--accent)] uppercase">
              {selectedExp.period} • {selectedExp.type}
            </span>
            <h3 id="experience-modal-title" className="font-display mt-2 text-2xl font-bold">
              {selectedExp.role}
            </h3>
            <p className="text-sm font-medium text-[var(--text-muted)]">{selectedExp.company}</p>

            <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)]">
              {selectedExp.summary}
            </p>

            <div className="mt-5 space-y-2.5">
              {selectedExp.bullets.map((bullet) => (
                <div
                  key={bullet}
                  className="flex items-start gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3 text-sm text-[var(--text-muted)]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <span>{bullet}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

