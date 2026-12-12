import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  BadgeCheck,
  Calendar,
  Download,
  ExternalLink,
  Eye,
  FileCheck2,
  Hash,
  X,
} from 'lucide-react';
import {
  CertificationItem,
  certificationsData,
} from '../data/portfolioData';
import { SectionHeading } from './ui/SectionHeading';

function CertificatePlaceholderGraphic({ cert }: { cert: CertificationItem }) {
  return (
    <div className="relative flex h-48 w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-br from-[#0b1328] via-[#090f20] to-[#111530] p-4">
      <div className="pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full bg-blue-500/15 blur-2xl" />
      <div className="pointer-events-none absolute -bottom-10 -left-10 h-28 w-28 rounded-full bg-violet-500/15 blur-2xl" />

      <div className="flex items-center justify-between">
        <span className="rounded-md border border-blue-400/30 bg-blue-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-blue-300 uppercase">
          {cert.issuer}
        </span>
        <span className="font-mono text-[11px] text-slate-400">
          {cert.year}
        </span>
      </div>

      <div className="my-auto flex flex-col items-center text-center">
        <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-xl border border-violet-400/30 bg-gradient-to-br from-blue-500/20 to-violet-500/20 text-blue-300">
          <BadgeCheck className="h-6 w-6" />
        </div>
        <p className="line-clamp-2 font-display text-xs font-semibold text-slate-200">
          {cert.name}
        </p>
      </div>

      <div className="flex items-center justify-between border-t border-white/[0.06] pt-2">
        <span className="font-mono text-[10px] text-slate-500">
          Certificate Preview
        </span>
        <Award className="h-3.5 w-3.5 text-violet-400/80" />
      </div>
    </div>
  );
}

export function CertificationsSection() {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);

  useEffect(() => {
    if (!selectedCert) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedCert(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedCert]);

  return (
    <section id="certifications" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Verified Credentials"
          title="Certifications &"
          highlight="Training"
          description="Official industry certifications and technical programs spanning databases, AI agents, Python, networking, and enterprise workflows."
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certificationsData.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="glass-panel glass-panel-hover flex flex-col justify-between rounded-3xl p-5"
            >
              <div>
                {cert.imageUrl ? (
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    aria-label={`Preview ${cert.name} certificate`}
                    className="group relative block h-48 w-full overflow-hidden rounded-2xl border border-white/10 bg-slate-950 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    <img
                      src={cert.imageUrl}
                      alt={`${cert.name} certificate`}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060913]/75 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#060913]/85 px-2.5 py-1 font-mono text-[11px] font-medium text-white opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
                      <Eye className="h-3.5 w-3.5 text-blue-400" />
                      Preview
                    </span>
                  </button>
                ) : (
                  <CertificatePlaceholderGraphic cert={cert} />
                )}

                <div className="mt-4 flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-medium text-violet-300">
                    {cert.category}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-xs text-slate-400">
                    <Calendar className="h-3 w-3 text-blue-400" />
                    {cert.issuedDate || cert.year}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-lg font-bold text-white">
                  {cert.name}
                </h3>
                <p className="mt-1 text-sm text-slate-400">{cert.issuer}</p>

                {cert.credentialId ? (
                  <p className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-white/[0.06] bg-slate-950/60 px-2.5 py-1 font-mono text-[11px] text-slate-300">
                    <Hash className="h-3 w-3 text-blue-400" />
                    <span className="truncate">ID: {cert.credentialId}</span>
                  </p>
                ) : null}
              </div>

              <div className="mt-5 flex items-center gap-2.5 border-t border-white/[0.08] pt-4">
                {cert.certificateUrl ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-slate-900/80 px-3 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-blue-400/45 hover:text-white"
                    >
                      <Eye className="h-3.5 w-3.5 text-blue-400" />
                      <span>Preview</span>
                    </button>
                    <a
                      href={cert.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600/90 to-violet-600/90 px-3 py-2.5 text-xs font-semibold text-white transition hover:brightness-110"
                    >
                      <span>View Certificate</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-slate-900/80 px-4 py-2.5 text-xs font-medium text-slate-300 transition hover:border-blue-400/40 hover:text-white"
                  >
                    <FileCheck2 className="h-3.5 w-3.5 text-blue-400" />
                    <span>View Certificate (URL Editable)</span>
                  </button>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* High-resolution Certificate Lightbox Modal */}
      <AnimatePresence>
        {selectedCert ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 14 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/15 bg-[#090f20] p-5 sm:p-7"
            >
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate preview"
                className="absolute top-4 right-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-slate-900/90 text-slate-300 hover:border-blue-400/40 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              {selectedCert.imageUrl ? (
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-950">
                  <img
                    src={selectedCert.imageUrl}
                    alt={`${selectedCert.name} certificate`}
                    className="max-h-[65vh] w-full object-contain bg-white"
                  />
                </div>
              ) : (
                <CertificatePlaceholderGraphic cert={selectedCert} />
              )}

              <div className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <span className="font-mono text-xs font-medium text-violet-300">
                    {selectedCert.category}
                  </span>
                  <h4
                    id="cert-modal-title"
                    className="mt-1 font-display text-xl font-bold text-white sm:text-2xl"
                  >
                    {selectedCert.name}
                  </h4>
                  <p className="mt-1 text-sm text-slate-300">
                    Issued by{' '}
                    <span className="font-semibold text-blue-300">
                      {selectedCert.issuer}
                    </span>{' '}
                    • {selectedCert.issuedDate || selectedCert.year}
                  </p>
                  {selectedCert.credentialId ? (
                    <p className="mt-1.5 font-mono text-xs text-slate-400">
                      Credential ID: {selectedCert.credentialId}
                    </p>
                  ) : null}
                </div>

                {selectedCert.certificateUrl ? (
                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={selectedCert.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:brightness-110"
                    >
                      <span>Open Official PDF</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={selectedCert.certificateUrl}
                      download
                      className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-slate-900 px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-blue-400/45 hover:text-white"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Download</span>
                    </a>
                  </div>
                ) : null}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
