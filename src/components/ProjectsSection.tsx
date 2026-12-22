import { useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Dumbbell,
  FolderGit2,
  Globe,
  Layers,
  Monitor,
  Smartphone,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import {
  projectsList,
  repoHighlights,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolio';

const categories: ProjectCategory[] = ['All', 'Mobile & Offline', 'Full-Stack'];

function ProjectVisual({ project }: { project: ProjectItem }) {
  if (project.desktopSnapshot && project.mobileSnapshot) {
    const displayHost = project.liveUrl
      ? project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
      : project.title.toLowerCase();

    return (
      <div className="relative flex h-48 w-full items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] bg-gradient-to-br from-slate-900 via-[#0d1b3e] to-blue-950 p-3">
        {/* Desktop browser frame */}
        <div className="relative mr-6 h-full w-[82%] overflow-hidden rounded-xl border border-white/15 bg-slate-950 shadow-2xl">
          <div className="flex items-center gap-1 border-b border-white/10 bg-slate-900/90 px-2.5 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-400/80" />
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400/80" />
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
            <span className="ml-2 truncate font-mono-tech text-[9px] text-slate-400">
              {displayHost}
            </span>
          </div>
          <img
            src={project.desktopSnapshot}
            alt={`${project.title} desktop view`}
            loading="lazy"
            className="h-[calc(100%-22px)] w-full object-cover object-top"
          />
        </div>

        {/* Overlapping Mobile frame */}
        <div className="absolute right-3 bottom-2.5 h-[78%] w-[26%] overflow-hidden rounded-xl border-2 border-slate-700 bg-slate-950 shadow-[0_10px_30px_rgba(0,0,0,0.65)] ring-1 ring-white/15">
          <div className="mx-auto my-1 h-1 w-6 rounded-full bg-slate-700" />
          <img
            src={project.mobileSnapshot}
            alt={`${project.title} mobile responsive view`}
            loading="lazy"
            className="h-[calc(100%-12px)] w-full object-cover object-top"
          />
        </div>
      </div>
    );
  }

  if (project.mobileSnapshot && !project.desktopSnapshot) {
    return (
      <div className="relative flex h-48 w-full items-center justify-center gap-4 overflow-hidden rounded-2xl border border-[var(--border)] bg-gradient-to-br from-slate-900 via-[#181612] to-amber-950/80 px-4 py-3">
        {/* Left feature callouts */}
        <div className="hidden flex-col gap-1.5 sm:flex">
          {['Offline SQLite', 'PDF • EPUB • TXT', 'Highlights & Notes', 'Reading Habit'].map(
            (badge) => (
              <span
                key={badge}
                className="rounded-lg border border-amber-300/20 bg-slate-950/75 px-2.5 py-1 font-mono-tech text-[10px] text-amber-200/90 backdrop-blur-sm"
              >
                {badge}
              </span>
            ),
          )}
        </div>

        {/* Sleek mobile app frame */}
        <div className="relative h-full w-24 shrink-0 overflow-hidden rounded-2xl border-2 border-amber-200/30 bg-slate-950 shadow-[0_12px_32px_rgba(0,0,0,0.65)] ring-1 ring-white/10">
          <div className="mx-auto my-1 h-1 w-7 rounded-full bg-slate-700" />
          <img
            src={project.mobileSnapshot}
            alt={`${project.title} mobile app screen`}
            loading="lazy"
            className="h-[calc(100%-12px)] w-full object-cover object-top"
          />
        </div>
      </div>
    );
  }

  if (project.visualType === 'ereader') {
    return (
      <div className="relative flex h-48 w-full items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] bg-gradient-to-br from-slate-900 via-[#0d1b3e] to-sky-950 p-4">
        <div className="flex w-full max-w-[260px] items-center gap-3 rounded-xl border border-sky-400/25 bg-slate-950/85 p-3 shadow-xl">
          <div className="flex h-28 w-20 shrink-0 flex-col justify-between rounded-lg bg-gradient-to-b from-sky-500/30 to-blue-600/20 p-2.5 ring-1 ring-sky-400/30">
            <BookOpen className="h-4 w-4 text-sky-300" />
            <div>
              <div className="h-1.5 w-10 rounded bg-sky-300/80" />
              <div className="mt-1 h-1 w-7 rounded bg-slate-400/50" />
            </div>
          </div>
          <div className="flex-1 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-[10px] text-sky-300">SQLITE • OFFLINE</span>
              <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 font-mono-tech text-[9px] text-emerald-300">
                78%
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
              <div className="h-full w-[78%] rounded-full bg-sky-400" />
            </div>
            <div className="flex flex-wrap gap-1 pt-1">
              {['PDF', 'EPUB', 'TXT'].map((fmt) => (
                <span
                  key={fmt}
                  className="rounded border border-slate-700 bg-slate-900 px-1.5 py-0.5 font-mono-tech text-[9px] text-slate-300"
                >
                  {fmt}
                </span>
              ))}
            </div>
            <p className="font-mono-tech text-[9px] text-slate-400">EAS APK • Bookmarks</p>
          </div>
        </div>
      </div>
    );
  }

  if (project.visualType === 'gymtrack') {
    return (
      <div className="relative flex h-48 w-full items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] bg-gradient-to-br from-slate-900 via-[#0f172a] to-cyan-950 p-4">
        <div className="w-full max-w-[270px] rounded-xl border border-cyan-400/25 bg-slate-950/85 p-3 shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <div className="flex items-center gap-1.5">
              <Dumbbell className="h-3.5 w-3.5 text-cyan-400" />
              <span className="font-mono-tech text-[10px] font-semibold text-slate-200">
                GYMATION • SAAS
              </span>
            </div>
            <span className="rounded bg-cyan-500/20 px-1.5 py-0.5 font-mono-tech text-[9px] text-cyan-300">
              Next.js
            </span>
          </div>
          <div className="mt-2.5 grid grid-cols-3 gap-1.5">
            {[
              { k: 'Members', v: '248' },
              { k: 'Check-in', v: '92%' },
              { k: 'Plans', v: 'Active' },
            ].map((stat) => (
              <div key={stat.k} className="rounded-lg bg-slate-900/90 p-2 text-center">
                <p className="font-display text-xs font-bold text-white">{stat.v}</p>
                <p className="font-mono-tech text-[9px] text-slate-400">{stat.k}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-48 w-full items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] bg-gradient-to-br from-slate-900 via-[#101936] to-indigo-950 p-4">
      <div className="w-full max-w-[270px] rounded-xl border border-indigo-400/25 bg-slate-950/85 p-3 shadow-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <UtensilsCrossed className="h-3.5 w-3.5 text-amber-300" />
            <span className="font-mono-tech text-[10px] font-semibold text-slate-200">
              TIFFINWALA • MERN
            </span>
          </div>
          <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 font-mono-tech text-[9px] text-emerald-300">
            LIVE ORDERS
          </span>
        </div>
        <div className="mt-2.5 space-y-1.5">
          {[
            { meal: 'Home Thali Subscription', tag: 'Nearby Kitchen' },
            { meal: 'Express Lunch Box', tag: 'Order Tracked' },
          ].map((row) => (
            <div
              key={row.meal}
              className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-900/90 px-2.5 py-2"
            >
              <span className="text-[11px] font-medium text-slate-200">{row.meal}</span>
              <span className="font-mono-tech text-[9px] text-amber-300">{row.tag}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

type SnapshotMode = 'split' | 'desktop' | 'mobile';

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [snapshotMode, setSnapshotMode] = useState<SnapshotMode>('split');

  const filtered =
    activeCategory === 'All'
      ? projectsList
      : projectsList.filter((item) => item.category === activeCategory);

  const openProjectModal = (project: ProjectItem) => {
    setSelectedProject(project);
    setSnapshotMode('split');
  };

  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-mono-tech text-xs tracking-[0.22em] text-[var(--accent)] uppercase">
              03 / Selected Work
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              Featured Projects
            </h2>
          </div>

          {/* Filter pills */}
          <div className="flex flex-wrap gap-2 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                  activeCategory === cat
                    ? 'bg-[var(--accent)] text-slate-950 shadow-sm'
                    : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Project Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <article
              key={project.id}
              onClick={() => openProjectModal(project)}
              className="glass-panel group flex cursor-pointer flex-col rounded-3xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--border-strong)]"
            >
              <ProjectVisual project={project} />

              <div className="mt-5 flex items-center justify-between gap-2">
                <span className="rounded-lg border border-[var(--border)] bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono-tech text-[11px] font-medium text-[var(--accent)]">
                  {project.category}
                </span>
                <span className="font-mono-tech text-xs text-[var(--text-subtle)]">
                  {project.year} • {project.mode}
                </span>
              </div>

              <h3 className="font-display mt-3 text-xl font-bold transition-colors group-hover:text-[var(--accent)]">
                {project.title}
              </h3>
              <p className="text-xs font-medium text-[var(--text-subtle)]">{project.subtitle}</p>
              <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-[var(--text-muted)]">
                {project.summary}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.stack.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono-tech text-[11px] text-[var(--text-muted)]"
                  >
                    {tech}
                  </span>
                ))}
                {project.stack.length > 4 && (
                  <span className="rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono-tech text-[11px] text-[var(--text-subtle)]">
                    +{project.stack.length - 4}
                  </span>
                )}
              </div>

              <div className="mt-5 flex items-center justify-between gap-2 border-t border-[var(--border)] pt-4">
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-medium text-[var(--accent)]">
                  <Layers className="h-3.5 w-3.5" />
                  Case Study
                </span>
                <div className="flex items-center gap-1.5">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-strong)] bg-[var(--accent-soft)] px-2.5 py-1 font-mono-tech text-xs text-[var(--accent)] transition hover:bg-[var(--accent)] hover:text-slate-950"
                    >
                      Live <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono-tech text-xs text-[var(--text-muted)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      Code <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Additional Open Source Shelf */}
        <div className="mt-12 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <FolderGit2 className="h-4 w-4 text-[var(--accent)]" />
              <h3 className="font-display text-base font-bold">More Public Builds on GitHub</h3>
            </div>
            <a
              href="https://github.com/NitinCodes2408?tab=repositories"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-mono-tech text-xs text-[var(--accent)] hover:underline"
            >
              View all 24 repositories <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {repoHighlights.map((repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noreferrer"
                className="group rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4 transition hover:border-[var(--border-strong)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-sm font-bold group-hover:text-[var(--accent)]">
                    {repo.name}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-subtle)] transition group-hover:text-[var(--accent)]" />
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                  {repo.description}
                </p>
                <p className="mt-3 font-mono-tech text-[11px] text-[var(--accent)]">
                  {repo.language}
                </p>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Case Study Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-md"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="glass-panel relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close case study"
              className="sticky top-0 float-right flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-muted)] hover:text-[var(--text)]"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="font-mono-tech text-xs text-[var(--accent)] uppercase">
              {selectedProject.year} • {selectedProject.mode} • {selectedProject.category}
            </span>
            <h3 id="case-study-title" className="font-display mt-2 text-2xl font-bold sm:text-3xl">
              {selectedProject.title}
            </h3>
            <p className="text-sm font-medium text-[var(--text-muted)]">
              {selectedProject.subtitle}
            </p>

            {/* Desktop + Mobile Responsive Snapshots Viewer when available */}
            {selectedProject.desktopSnapshot && selectedProject.mobileSnapshot ? (
              <div className="mt-5">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-tech text-xs font-semibold text-[var(--accent)] uppercase">
                    Responsive Live Snapshots
                  </span>
                  <div className="inline-flex gap-1 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-1">
                    <button
                      type="button"
                      onClick={() => setSnapshotMode('split')}
                      className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                        snapshotMode === 'split'
                          ? 'bg-[var(--accent)] text-slate-950'
                          : 'text-[var(--text-muted)]'
                      }`}
                    >
                      Desktop + Mobile
                    </button>
                    <button
                      type="button"
                      onClick={() => setSnapshotMode('desktop')}
                      className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                        snapshotMode === 'desktop'
                          ? 'bg-[var(--accent)] text-slate-950'
                          : 'text-[var(--text-muted)]'
                      }`}
                    >
                      <Monitor className="h-3.5 w-3.5" />
                      Desktop
                    </button>
                    <button
                      type="button"
                      onClick={() => setSnapshotMode('mobile')}
                      className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                        snapshotMode === 'mobile'
                          ? 'bg-[var(--accent)] text-slate-950'
                          : 'text-[var(--text-muted)]'
                      }`}
                    >
                      <Smartphone className="h-3.5 w-3.5" />
                      Mobile
                    </button>
                  </div>
                </div>

                <div className="rounded-2xl border border-[var(--border)] bg-slate-950/75 p-4">
                  {snapshotMode === 'split' && (
                    <div className="grid items-center gap-4 sm:grid-cols-12">
                      <div className="overflow-hidden rounded-xl border border-white/15 bg-slate-950 shadow-xl sm:col-span-8">
                        <div className="flex items-center gap-1.5 border-b border-white/10 bg-slate-900 px-3 py-2">
                          <span className="h-2 w-2 rounded-full bg-rose-400" />
                          <span className="h-2 w-2 rounded-full bg-amber-400" />
                          <span className="h-2 w-2 rounded-full bg-emerald-400" />
                          <span className="ml-2 font-mono-tech text-[10px] text-slate-400">
                            Desktop • 1440×900
                          </span>
                        </div>
                        <img
                          src={selectedProject.desktopSnapshot}
                          alt={`${selectedProject.title} desktop snapshot`}
                          className="w-full object-cover"
                        />
                      </div>
                      <div className="mx-auto w-44 overflow-hidden rounded-2xl border-2 border-slate-700 bg-slate-950 shadow-2xl sm:col-span-4 sm:w-full">
                        <div className="flex items-center justify-between border-b border-white/10 bg-slate-900 px-3 py-1.5">
                          <span className="font-mono-tech text-[9px] text-slate-400">
                            Mobile • 390px
                          </span>
                          <span className="h-1.5 w-6 rounded-full bg-slate-700" />
                        </div>
                        <img
                          src={selectedProject.mobileSnapshot}
                          alt={`${selectedProject.title} mobile snapshot`}
                          className="w-full object-cover"
                        />
                      </div>
                    </div>
                  )}

                  {snapshotMode === 'desktop' && (
                    <div className="overflow-hidden rounded-xl border border-white/15 bg-slate-950 shadow-xl">
                      <div className="flex items-center gap-1.5 border-b border-white/10 bg-slate-900 px-3 py-2">
                        <span className="h-2 w-2 rounded-full bg-rose-400" />
                        <span className="h-2 w-2 rounded-full bg-amber-400" />
                        <span className="h-2 w-2 rounded-full bg-emerald-400" />
                        <span className="ml-2 font-mono-tech text-[10px] text-slate-400">
                          Desktop View (1440×900) — {selectedProject.liveUrl}
                        </span>
                      </div>
                      <img
                        src={selectedProject.desktopSnapshot}
                        alt={`${selectedProject.title} desktop snapshot`}
                        className="w-full object-contain"
                      />
                    </div>
                  )}

                  {snapshotMode === 'mobile' && (
                    <div className="mx-auto max-w-[280px] overflow-hidden rounded-[1.5rem] border-4 border-slate-700 bg-slate-950 shadow-2xl">
                      <div className="flex items-center justify-center border-b border-white/10 bg-slate-900 py-2">
                        <span className="h-1.5 w-14 rounded-full bg-slate-700" />
                      </div>
                      <img
                        src={selectedProject.mobileSnapshot}
                        alt={`${selectedProject.title} mobile snapshot`}
                        className="w-full object-contain"
                      />
                    </div>
                  )}
                </div>
              </div>
            ) : selectedProject.mobileSnapshot ? (
              <div className="mt-5">
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono-tech text-xs font-semibold text-[var(--accent)] uppercase">
                    Mobile App Snapshot
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono-tech text-[11px] text-[var(--text-muted)]">
                    <Smartphone className="h-3.5 w-3.5 text-[var(--accent)]" />
                    React Native • Expo
                  </span>
                </div>
                <div className="rounded-2xl border border-[var(--border)] bg-slate-950/75 p-4">
                  <div className="mx-auto max-w-[270px] overflow-hidden rounded-[1.75rem] border-4 border-slate-700 bg-slate-950 shadow-2xl">
                    <div className="flex items-center justify-center border-b border-white/10 bg-slate-900 py-2">
                      <span className="h-1.5 w-14 rounded-full bg-slate-700" />
                    </div>
                    <img
                      src={selectedProject.mobileSnapshot}
                      alt={`${selectedProject.title} mobile screenshot`}
                      className="w-full object-contain"
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-5">
                <ProjectVisual project={selectedProject} />
              </div>
            )}

            <div className="mt-5 grid grid-cols-3 gap-3">
              {selectedProject.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3 text-center"
                >
                  <p className="font-display text-sm font-bold text-[var(--text)] sm:text-base">
                    {metric.value}
                  </p>
                  <p className="font-mono-tech text-[10px] text-[var(--text-subtle)] uppercase">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 space-y-4">
              <div>
                <h4 className="font-mono-tech text-xs font-semibold text-[var(--accent)] uppercase">
                  Architecture Overview
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-muted)]">
                  {selectedProject.architecture}
                </p>
              </div>

              <div>
                <h4 className="font-mono-tech text-xs font-semibold text-[var(--accent)] uppercase">
                  Key Deliverables
                </h4>
                <ul className="mt-2 space-y-2">
                  {selectedProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3 text-sm text-[var(--text-muted)]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono-tech text-xs font-semibold text-[var(--accent)] uppercase">
                  Tech Stack
                </h4>
                <div className="mt-2 flex flex-wrap gap-2">
                  {selectedProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[var(--border)] bg-[var(--surface-strong)] px-3 py-1 font-mono-tech text-xs text-[var(--text)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {(selectedProject.liveUrl || selectedProject.githubUrl) && (
              <div className="mt-6 flex flex-wrap justify-end gap-3 border-t border-[var(--border)] pt-5">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--accent-soft)] px-5 py-2.5 text-sm font-semibold text-[var(--accent)] transition hover:bg-[var(--accent)] hover:text-slate-950"
                  >
                    <Globe className="h-4 w-4" />
                    <span>Open Live Deployment</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:brightness-110"
                  >
                    <span>Open Repository on GitHub</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
