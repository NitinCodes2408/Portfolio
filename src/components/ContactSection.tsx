import { useState } from 'react';
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { profile } from '../data/portfolio';

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const copyValue = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !senderEmail.trim() || !message.trim()) return;
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${senderEmail.trim()}\n\n${message.trim()}`,
    );
    window.open(`mailto:${profile.email}?subject=${subject}&body=${body}`, '_blank');
    setSent(true);
    window.setTimeout(() => setSent(false), 3500);
  };

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="glass-panel overflow-hidden rounded-[2rem] p-6 sm:p-10">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Contact details */}
            <div className="lg:col-span-5">
              <p className="font-mono-tech text-xs tracking-[0.22em] text-[var(--accent)] uppercase">
                06 / Let&apos;s Connect
              </p>
              <h2 className="font-display mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                Ready to build something{' '}
                <span className="font-serif-accent font-normal text-[var(--accent)] italic">
                  impactful.
                </span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)]">
                Looking for Software Development, Full-Stack, or AI Engineering internships and
                collaborations. Based in Nagpur and open to relocation.
              </p>

              <div className="mt-6 space-y-3">
                <button
                  type="button"
                  onClick={() => copyValue(profile.email, 'email')}
                  className="flex w-full items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3.5 text-left transition hover:border-[var(--border-strong)]"
                >
                  <span className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-[var(--accent)]" />
                    <span className="font-mono-tech text-xs sm:text-sm">{profile.email}</span>
                  </span>
                  {copiedField === 'email' ? (
                    <span className="inline-flex items-center gap-1 font-mono-tech text-xs text-emerald-400">
                      <Check className="h-3.5 w-3.5" /> Copied
                    </span>
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-[var(--text-subtle)]" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => copyValue(profile.phone, 'phone')}
                  className="flex w-full items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3.5 text-left transition hover:border-[var(--border-strong)]"
                >
                  <span className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-[var(--accent)]" />
                    <span className="font-mono-tech text-xs sm:text-sm">{profile.phone}</span>
                  </span>
                  {copiedField === 'phone' ? (
                    <span className="inline-flex items-center gap-1 font-mono-tech text-xs text-emerald-400">
                      <Check className="h-3.5 w-3.5" /> Copied
                    </span>
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-[var(--text-subtle)]" />
                  )}
                </button>

                <div className="flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3.5">
                  <MapPin className="h-4 w-4 text-[var(--accent)]" />
                  <span className="text-xs text-[var(--text-muted)] sm:text-sm">
                    {profile.location} • {profile.relocation}
                  </span>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-3">
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-2.5 text-xs font-semibold transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-2.5 text-xs font-semibold transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>
              </div>
            </div>

            {/* Interactive contact composer */}
            <form onSubmit={handleSubmit} className="space-y-4 lg:col-span-7">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="font-mono-tech text-xs text-[var(--text-muted)]">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Recruiter or Collaborator"
                    className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 text-sm text-[var(--text)] outline-none transition focus:border-[var(--accent)]"
                  />
                </div>
                <div>
                  <label className="font-mono-tech text-xs text-[var(--text-muted)]">
                    Your Email
                  </label>
                  <input
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 text-sm text-[var(--text)] outline-none transition focus:border-[var(--accent)]"
                  />
                </div>
              </div>

              <div>
                <label className="font-mono-tech text-xs text-[var(--text-muted)]">
                  Message
                </label>
                <textarea
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the role, project, or collaboration..."
                  className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 text-sm text-[var(--text)] outline-none transition focus:border-[var(--accent)]"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="font-mono-tech text-xs text-[var(--text-subtle)]">
                  {sent
                    ? 'Draft opened in your mail client!'
                    : 'Replies promptly via nitinbhandare08@gmail.com'}
                </span>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-slate-950 transition hover:brightness-110"
                >
                  <span>Send Message</span>
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </form>
          </div>
        </div>

        <footer className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-6 text-xs text-[var(--text-subtle)]">
          <p className="font-mono-tech">
            © {new Date().getFullYear()} {profile.name} • Crafted with React &amp; TypeScript
          </p>
          <p className="font-mono-tech">Nagpur, Maharashtra • Press Ctrl+K for quick navigation</p>
        </footer>
      </div>
    </section>
  );
}

