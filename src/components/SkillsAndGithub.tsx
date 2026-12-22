import { useEffect, useState } from 'react';
import { ArrowUpRight, Cpu, GitBranch, Github, Sparkles, Terminal } from 'lucide-react';
import { profile, skillGroups } from '../data/portfolio';

interface GitHubStats {
  publicRepos: number;
  followers: number;
  bio: string;
}

export function SkillsAndGithub() {
  const [activeGroup, setActiveGroup] = useState<string>('all');
  const [ghStats, setGhStats] = useState<GitHubStats>({
    publicRepos: 24,
    followers: 1,
    bio: 'An Aspiring Software Developer',
  });

  useEffect(() => {
    let active = true;
    fetch(`https://api.github.com/users/${profile.githubUsername}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        setGhStats({
          publicRepos: typeof data.public_repos === 'number' ? data.public_repos : 24,
          followers: typeof data.followers === 'number' ? data.followers : 1,
          bio: typeof data.bio === 'string' && data.bio.trim() ? data.bio.trim() : 'An Aspiring Software Developer',
        });
      })
      .catch(() => {
        // Keep clean fallback when offline
      });
    return () => {
      active = false;
    };
  }, []);

  const visibleGroups =
    activeGroup === 'all' ? skillGroups : skillGroups.filter((g) => g.id === activeGroup);

  return (
    <section id="skills" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono-tech text-xs tracking-[0.22em] text-[var(--accent)] uppercase">
              04 / Technical Arsenal
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              Skills, Frameworks &amp; AI Tooling
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-1.5">
            <button
              type="button"
              onClick={() => setActiveGroup('all')}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                activeGroup === 'all'
                  ? 'bg-[var(--accent)] text-slate-950'
                  : 'text-[var(--text-muted)] hover:text-[var(--text)]'
              }`}
            >
              All Layers
            </button>
            {skillGroups.map((group) => (
              <button
                key={group.id}
                type="button"
                onClick={() => setActiveGroup(group.id)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                  activeGroup === group.id
                    ? 'bg-[var(--accent)] text-slate-950'
                    : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                }`}
              >
                {group.title.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {visibleGroups.map((group) => (
            <div
              key={group.id}
              className="glass-panel rounded-3xl p-6 transition hover:border-[var(--border-strong)]"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-xs text-[var(--accent)]">{group.code}</span>
                {group.id === 'ai' ? (
                  <Sparkles className="h-4 w-4 text-[var(--accent)]" />
                ) : group.id === 'backend' ? (
                  <Cpu className="h-4 w-4 text-[var(--accent)]" />
                ) : (
                  <Terminal className="h-4 w-4 text-[var(--accent)]" />
                )}
              </div>
              <h3 className="font-display mt-2 text-xl font-bold">{group.title}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-medium text-[var(--text)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* GitHub Live Pulse Card */}
        <div
          id="github"
          className="glass-panel mt-10 flex flex-col justify-between gap-6 rounded-3xl p-6 sm:flex-row sm:items-center sm:p-8"
        >
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[var(--border-strong)] bg-[var(--accent-soft)] text-[var(--accent)]">
              <Github className="h-6 w-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display text-xl font-bold">@{profile.githubUsername}</h3>
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono-tech text-[11px] text-emerald-400">
                  <GitBranch className="h-3 w-3" />
                  Active Builder
                </span>
              </div>
              <p className="mt-1 text-sm text-[var(--text-muted)]">{ghStats.bio}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-2.5 text-center">
              <p className="font-display text-xl font-bold text-[var(--accent)]">
                {ghStats.publicRepos}
              </p>
              <p className="font-mono-tech text-[10px] text-[var(--text-subtle)] uppercase">
                Public Repos
              </p>
            </div>
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-2.5 text-center">
              <p className="font-display text-xl font-bold text-[var(--text)]">
                TS / JS / Py
              </p>
              <p className="font-mono-tech text-[10px] text-[var(--text-subtle)] uppercase">
                Top Stack
              </p>
            </div>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-3 text-xs font-semibold text-slate-950 transition hover:brightness-110"
            >
              <span>Visit GitHub</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

