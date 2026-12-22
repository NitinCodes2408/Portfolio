import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Copy,
  Github,
  Linkedin,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { profile } from '../data/portfolio';

interface CommandPaletteProps {
  open: boolean;
  theme: 'dark' | 'light';
  onClose: () => void;
  onToggleTheme: () => void;
}

interface CommandAction {
  id: string;
  label: string;
  hint: string;
  run: () => void;
}

export function CommandPalette({
  open,
  theme,
  onClose,
  onToggleTheme,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (open) onClose();
        else {
          setQuery('');
          // Handled by parent toggle via custom dispatch if needed; parent attaches listener too
        }
      } else if (e.key === 'Escape' && open) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const jumpTo = (hash: string) => {
    onClose();
    const target = document.querySelector(hash);
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  const actions: CommandAction[] = [
    { id: 'about', label: 'Go to About & Education', hint: '#about', run: () => jumpTo('#about') },
    { id: 'exp', label: 'Go to Experience', hint: '#experience', run: () => jumpTo('#experience') },
    { id: 'proj', label: 'Go to Featured Projects', hint: '#projects', run: () => jumpTo('#projects') },
    { id: 'skills', label: 'Go to Skills & GitHub', hint: '#skills', run: () => jumpTo('#skills') },
    {
      id: 'certs',
      label: 'Go to Certificates & LinkedIn Posts',
      hint: '#certifications',
      run: () => jumpTo('#certifications'),
    },
    { id: 'contact', label: 'Go to Contact', hint: '#contact', run: () => jumpTo('#contact') },
    {
      id: 'theme',
      label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`,
      hint: 'Theme',
      run: () => {
        onToggleTheme();
        onClose();
      },
    },
    {
      id: 'copy-email',
      label: `Copy Email (${profile.email})`,
      hint: 'Clipboard',
      run: () => {
        navigator.clipboard?.writeText(profile.email).catch(() => {});
        onClose();
      },
    },
    {
      id: 'github',
      label: 'Open GitHub Profile (@NitinCodes2408)',
      hint: 'External',
      run: () => {
        window.open(profile.githubUrl, '_blank', 'noopener,noreferrer');
        onClose();
      },
    },
    {
      id: 'linkedin',
      label: 'Open LinkedIn Profile (Nitin Bhandare)',
      hint: 'External',
      run: () => {
        window.open(profile.linkedinUrl, '_blank', 'noopener,noreferrer');
        onClose();
      },
    },
  ];

  const filtered = actions.filter(
    (action) =>
      action.label.toLowerCase().includes(query.toLowerCase()) ||
      action.hint.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/70 px-4 pt-24 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="glass-panel w-full max-w-lg overflow-hidden rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3.5">
          <Search className="h-4 w-4 text-[var(--accent)]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to section, copy email, or switch theme..."
            className="flex-1 bg-transparent text-sm text-[var(--text)] outline-none placeholder:text-[var(--text-subtle)]"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="rounded-lg p-1 text-[var(--text-subtle)] hover:text-[var(--text)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="py-8 text-center font-mono-tech text-xs text-[var(--text-subtle)]">
              No matching commands
            </p>
          ) : (
            filtered.map((action) => (
              <button
                key={action.id}
                type="button"
                onClick={action.run}
                className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm transition hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
              >
                <span className="flex items-center gap-2.5">
                  {action.id === 'theme' ? (
                    theme === 'dark' ? (
                      <Sun className="h-4 w-4" />
                    ) : (
                      <Moon className="h-4 w-4" />
                    )
                  ) : action.id === 'copy-email' ? (
                    <Copy className="h-4 w-4" />
                  ) : action.id === 'github' ? (
                    <Github className="h-4 w-4" />
                  ) : action.id === 'linkedin' ? (
                    <Linkedin className="h-4 w-4" />
                  ) : (
                    <ArrowRight className="h-4 w-4" />
                  )}
                  <span>{action.label}</span>
                </span>
                <span className="font-mono-tech text-[11px] text-[var(--text-subtle)]">
                  {action.hint}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

