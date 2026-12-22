import { useState } from 'react';
import { Award, ExternalLink, Image as ImageIcon, Linkedin, Plus, Sparkles, X } from 'lucide-react';
import { certificatesList, type CertificateItem } from '../data/portfolio';

type CertFilter = 'All' | CertificateItem['category'];
const certFilters: CertFilter[] = ['All', 'Internship', 'Training', 'Workshop', 'Hackathon'];

export function CertificationsSection() {
  const [certs, setCerts] = useState<CertificateItem[]>(certificatesList);
  const [activeFilter, setActiveFilter] = useState<CertFilter>('All');
  const [previewCert, setPreviewCert] = useState<CertificateItem | null>(null);
  const [modalView, setModalView] = useState<'certificate' | 'linkedin'>('certificate');
  const [addModalOpen, setAddModalOpen] = useState(false);

  const [newTitle, setNewTitle] = useState('');
  const [newIssuer, setNewIssuer] = useState('');
  const [newCategory, setNewCategory] = useState<CertificateItem['category']>('Certification');
  const [newLinkedinUrl, setNewLinkedinUrl] = useState('');
  const [newDescription, setNewDescription] = useState('');

  const filteredCerts =
    activeFilter === 'All' ? certs : certs.filter((item) => item.category === activeFilter);

  const openPreview = (cert: CertificateItem) => {
    setPreviewCert(cert);
    setModalView(cert.imageUrl ? 'certificate' : 'linkedin');
  };

  const handleAddCertificate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newIssuer.trim()) return;

    const cleanUrl = newLinkedinUrl.trim();
    const embedMatch = cleanUrl.match(/urn:li:(?:activity|share|ugcPost):\d+/);
    const derivedEmbed = embedMatch
      ? `https://www.linkedin.com/embed/feed/update/${embedMatch[0]}`
      : undefined;

    const item: CertificateItem = {
      id: `cert-${Date.now()}`,
      title: newTitle.trim(),
      issuer: newIssuer.trim(),
      category: newCategory,
      date: 'Verified Credential',
      description:
        newDescription.trim() ||
        'Verified achievement & credential post shared on LinkedIn.',
      skills: ['Verified', 'LinkedIn Post'],
      linkedinPostUrl: cleanUrl || undefined,
      linkedinEmbedUrl: derivedEmbed,
    };

    setCerts((prev) => [item, ...prev]);
    setNewTitle('');
    setNewIssuer('');
    setNewLinkedinUrl('');
    setNewDescription('');
    setAddModalOpen(false);
  };

  return (
    <section id="certifications" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono-tech text-xs tracking-[0.22em] text-[var(--accent)] uppercase">
              05 / Credentials &amp; LinkedIn Posts
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              Internships, Trainings &amp; Certificates
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[var(--text-muted)]">
              Verified certificates from internships, industrial trainings, workshops, and
              hackathons — linked directly to the original LinkedIn posts.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setAddModalOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--accent-soft)] px-4 py-2.5 text-xs font-semibold text-[var(--accent)] transition hover:bg-[var(--accent)] hover:text-slate-950"
          >
            <Plus className="h-4 w-4" />
            <span>Add LinkedIn Certificate</span>
          </button>
        </div>

        {/* Category Filter Pills */}
        <div className="mb-8 flex flex-wrap gap-2 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-1.5 sm:w-fit">
          {certFilters.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveFilter(cat)}
              className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                activeFilter === cat
                  ? 'bg-[var(--accent)] text-slate-950 shadow-sm'
                  : 'text-[var(--text-muted)] hover:text-[var(--text)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredCerts.map((cert) => (
            <article
              key={cert.id}
              onClick={() => openPreview(cert)}
              className="glass-panel group flex cursor-pointer flex-col justify-between overflow-hidden rounded-3xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--border-strong)]"
            >
              <div>
                {/* Real certificate preview image */}
                {cert.imageUrl ? (
                  <div className="relative mb-4 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-slate-950">
                    <img
                      src={cert.imageUrl}
                      alt={`${cert.title} certificate`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    {cert.credentialId && (
                      <span className="absolute right-2.5 bottom-2.5 rounded-md border border-white/15 bg-slate-950/80 px-2 py-0.5 font-mono-tech text-[10px] text-sky-300 backdrop-blur-md">
                        ID: {cert.credentialId}
                      </span>
                    )}
                  </div>
                ) : (
                  <div className="mb-4 flex aspect-[16/10] w-full flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-elevated)] p-4 text-center">
                    <Award className="h-7 w-7 text-[var(--accent)]" />
                    <p className="mt-2 font-mono-tech text-[11px] text-[var(--text-subtle)]">
                      {cert.category} Credential
                    </p>
                  </div>
                )}

                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--accent-soft)] px-2.5 py-1 font-mono-tech text-[11px] font-medium text-[var(--accent)]">
                    <Award className="h-3.5 w-3.5" />
                    {cert.category}
                  </span>
                  <span className="font-mono-tech text-[11px] text-[var(--text-subtle)]">
                    {cert.date}
                  </span>
                </div>

                <h3 className="font-display mt-3.5 text-lg leading-snug font-bold transition-colors group-hover:text-[var(--accent)]">
                  {cert.title}
                </h3>
                <p className="mt-1 text-xs font-semibold text-[var(--text-subtle)]">
                  {cert.issuer}
                </p>

                <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[var(--text-muted)]">
                  {cert.description}
                </p>
              </div>

              <div className="mt-4">
                <div className="flex flex-wrap gap-1.5">
                  {cert.skills.slice(0, 4).map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono-tech text-[11px] text-[var(--text-muted)]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[var(--border)] pt-3.5">
                  {cert.linkedinPostUrl ? (
                    <a
                      href={cert.linkedinPostUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-medium text-[var(--accent)] hover:underline"
                    >
                      <Linkedin className="h-3.5 w-3.5" />
                      LinkedIn Post
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-[var(--text-subtle)]">
                      <Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" />
                      {cert.imageUrl ? 'Verified Certificate' : 'From Resume'}
                    </span>
                  )}
                  <span className="font-mono-tech text-xs text-[var(--text-subtle)] group-hover:text-[var(--accent)]">
                    Zoom / Inspect →
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Certificate Detail / LinkedIn Embed Preview Modal */}
      {previewCert && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-md"
          onClick={() => setPreviewCert(null)}
        >
          <div
            className="glass-panel relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPreviewCert(null)}
              aria-label="Close certificate preview"
              className="sticky top-0 float-right flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-muted)] hover:text-[var(--text)]"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="font-mono-tech text-xs text-[var(--accent)] uppercase">
              {previewCert.category} • {previewCert.date}
              {previewCert.credentialId ? ` • ID ${previewCert.credentialId}` : ''}
            </span>
            <h3 className="font-display mt-2 text-2xl font-bold">{previewCert.title}</h3>
            <p className="text-sm font-medium text-[var(--text-muted)]">{previewCert.issuer}</p>

            {/* Toggle between Certificate Image & Live LinkedIn Post Embed */}
            {previewCert.imageUrl && previewCert.linkedinEmbedUrl && (
              <div className="mt-4 inline-flex gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-1">
                <button
                  type="button"
                  onClick={() => setModalView('certificate')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    modalView === 'certificate'
                      ? 'bg-[var(--accent)] text-slate-950'
                      : 'text-[var(--text-muted)]'
                  }`}
                >
                  <ImageIcon className="h-3.5 w-3.5" />
                  Certificate Image
                </button>
                <button
                  type="button"
                  onClick={() => setModalView('linkedin')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    modalView === 'linkedin'
                      ? 'bg-[var(--accent)] text-slate-950'
                      : 'text-[var(--text-muted)]'
                  }`}
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  LinkedIn Post Embed
                </button>
              </div>
            )}

            {modalView === 'certificate' && previewCert.imageUrl && (
              <div className="mt-4 overflow-hidden rounded-2xl border border-[var(--border)] bg-slate-950">
                <img
                  src={previewCert.imageUrl}
                  alt={`${previewCert.title} full certificate`}
                  className="w-full object-contain"
                />
              </div>
            )}

            {modalView === 'linkedin' && previewCert.linkedinEmbedUrl && (
              <div className="mt-4 overflow-hidden rounded-2xl border border-[var(--border)] bg-white">
                <iframe
                  src={previewCert.linkedinEmbedUrl}
                  title={previewCert.title}
                  className="h-[460px] w-full border-0"
                  allowFullScreen
                />
              </div>
            )}

            <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)]">
              {previewCert.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {previewCert.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-[var(--border)] bg-[var(--surface-strong)] px-3 py-1 font-mono-tech text-xs text-[var(--text)]"
                >
                  {skill}
                </span>
              ))}
            </div>

            {previewCert.linkedinPostUrl && (
              <div className="mt-6 flex justify-end border-t border-[var(--border)] pt-4">
                <a
                  href={previewCert.linkedinPostUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 text-xs font-semibold text-slate-950 transition hover:brightness-110"
                >
                  <Linkedin className="h-4 w-4" />
                  Open Original LinkedIn Post
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Add LinkedIn Certificate Live Modal */}
      {addModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-md"
          onClick={() => setAddModalOpen(false)}
        >
          <form
            onSubmit={handleAddCertificate}
            className="glass-panel relative w-full max-w-lg rounded-3xl p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setAddModalOpen(false)}
              aria-label="Close modal"
              className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-muted)]"
            >
              <X className="h-4 w-4" />
            </button>

            <h3 className="font-display text-xl font-bold">Add LinkedIn Certificate Post</h3>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              Preview how an additional LinkedIn certificate post appears in your grid.
            </p>

            <div className="mt-5 space-y-3.5">
              <div>
                <label className="font-mono-tech text-xs text-[var(--text-muted)]">
                  Certificate Title *
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. AWS Cloud Foundations / GenAI Workshop"
                  className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text)] outline-none focus:border-[var(--accent)]"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="font-mono-tech text-xs text-[var(--text-muted)]">
                    Issuer / Organization *
                  </label>
                  <input
                    type="text"
                    required
                    value={newIssuer}
                    onChange={(e) => setNewIssuer(e.target.value)}
                    placeholder="e.g. Microsoft / Coursera"
                    className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text)] outline-none focus:border-[var(--accent)]"
                  />
                </div>
                <div>
                  <label className="font-mono-tech text-xs text-[var(--text-muted)]">
                    Category
                  </label>
                  <select
                    value={newCategory}
                    onChange={(e) =>
                      setNewCategory(e.target.value as CertificateItem['category'])
                    }
                    className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text)] outline-none focus:border-[var(--accent)]"
                  >
                    <option value="Certification">Certification</option>
                    <option value="Internship">Internship</option>
                    <option value="Training">Training</option>
                    <option value="Hackathon">Hackathon</option>
                    <option value="Workshop">Workshop</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="font-mono-tech text-xs text-[var(--text-muted)]">
                  LinkedIn Post URL
                </label>
                <input
                  type="url"
                  value={newLinkedinUrl}
                  onChange={(e) => setNewLinkedinUrl(e.target.value)}
                  placeholder="https://www.linkedin.com/posts/..."
                  className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text)] outline-none focus:border-[var(--accent)]"
                />
              </div>

              <div>
                <label className="font-mono-tech text-xs text-[var(--text-muted)]">
                  Short Highlight
                </label>
                <textarea
                  rows={2}
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  placeholder="What did you learn or build?"
                  className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text)] outline-none focus:border-[var(--accent)]"
                />
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setAddModalOpen(false)}
                className="rounded-xl border border-[var(--border)] px-4 py-2 text-xs font-semibold text-[var(--text-muted)]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-[var(--accent)] px-5 py-2 text-xs font-semibold text-slate-950"
              >
                Add to Preview
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}
