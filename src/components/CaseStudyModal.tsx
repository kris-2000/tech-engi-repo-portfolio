import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  ExternalLink,
  Maximize2,
  Sparkles,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { Project } from '../data/portfolioData';
import { SmartExtractExplorer, Soc2Explorer, Web3Explorer } from './InteractiveExplorers';

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
  onAskAbout: (prompt: string) => void;
}

export function CaseStudyModal({ project, onClose, onAskAbout }: CaseStudyModalProps) {
  const [shotIdx, setShotIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setShotIdx(0);
    setLightboxOpen(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxOpen) setLightboxOpen(false);
        else onClose();
      } else if (project.screenshots && e.key === 'ArrowRight') {
        setShotIdx((i) => (i + 1) % project.screenshots!.length);
      } else if (project.screenshots && e.key === 'ArrowLeft') {
        setShotIdx((i) => (i - 1 + project.screenshots!.length) % project.screenshots!.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, lightboxOpen, onClose]);

  const activeShot = project?.screenshots?.[shotIdx];

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 bg-black/50 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 14 }}
            transition={{ type: 'spring', stiffness: 320, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl max-h-[92vh] rounded-[28px] bg-white dark:bg-apple-darkSurface hairline shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 px-5 sm:px-8 py-5 border-b border-black/[0.06] dark:border-white/[0.08] glass-surface shrink-0">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  {project.categories.map((cat) => (
                    <span
                      key={cat}
                      className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-black/[0.05] dark:bg-white/[0.08] text-apple-muted dark:text-apple-darkMuted"
                    >
                      {cat}
                    </span>
                  ))}
                  <span className="text-[11px] font-mono text-apple-muted dark:text-apple-darkMuted">
                    {project.year}
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-semibold tracking-tight leading-tight">
                  {project.title}
                </h2>
                <p className="text-sm text-apple-muted dark:text-apple-darkMuted">
                  {project.subtitle}
                </p>
              </div>
              <button
                onClick={onClose}
                aria-label="Close project details"
                className="w-9 h-9 rounded-full flex items-center justify-center bg-black/[0.05] dark:bg-white/[0.08] hover:bg-black/10 dark:hover:bg-white/15 transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 sm:px-8 py-6 space-y-7">
              {/* Metrics Row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {project.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="p-4 rounded-2xl bg-apple-bg dark:bg-white/[0.04] hairline"
                  >
                    <p className="text-xl sm:text-2xl font-semibold tracking-tight tabular-nums">
                      {m.value}
                    </p>
                    <p className="text-xs text-apple-muted dark:text-apple-darkMuted mt-0.5">
                      {m.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Screenshot Gallery (for Projects 1 & 3) */}
              {project.screenshots && activeShot && (
                <section className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-apple-muted dark:text-apple-darkMuted">
                      Verified Runtime Captures · Cropped & PII-Audited
                    </h3>
                    <span className="text-xs font-mono text-apple-muted tabular-nums">
                      {shotIdx + 1} / {project.screenshots.length}
                    </span>
                  </div>

                  <div className="relative rounded-2xl overflow-hidden hairline bg-[#F4F6F9] dark:bg-[#0E1014] group">
                    <img
                      src={activeShot.src}
                      alt={activeShot.label}
                      className="w-full max-h-[420px] object-contain mx-auto cursor-zoom-in"
                      onClick={() => setLightboxOpen(true)}
                    />
                    <button
                      onClick={() => setLightboxOpen(true)}
                      aria-label="Zoom screenshot"
                      className="absolute top-3 right-3 p-2 rounded-full bg-black/55 text-white hover:bg-black/75 transition-colors backdrop-blur-md"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>
                    {project.screenshots.length > 1 && (
                      <>
                        <button
                          onClick={() =>
                            setShotIdx(
                              (i) =>
                                (i - 1 + project.screenshots!.length) % project.screenshots!.length
                            )
                          }
                          aria-label="Previous screenshot"
                          className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/50 text-white hover:bg-black/75 flex items-center justify-center backdrop-blur-md transition-colors"
                        >
                          <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() =>
                            setShotIdx((i) => (i + 1) % project.screenshots!.length)
                          }
                          aria-label="Next screenshot"
                          className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/50 text-white hover:bg-black/75 flex items-center justify-center backdrop-blur-md transition-colors"
                        >
                          <ChevronRight className="w-5 h-5" />
                        </button>
                      </>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1">
                    <p className="text-xs text-apple-muted dark:text-apple-darkMuted leading-relaxed">
                      <strong className="text-apple-ink dark:text-white">{activeShot.label}:</strong>{' '}
                      {activeShot.caption}
                    </p>
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-black/[0.05] dark:bg-white/[0.08] shrink-0 self-start">
                      {activeShot.tag}
                    </span>
                  </div>

                  {/* Thumbnails */}
                  <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
                    {project.screenshots.map((shot, i) => (
                      <button
                        key={shot.src}
                        onClick={() => setShotIdx(i)}
                        className={`shrink-0 w-28 sm:w-32 rounded-xl overflow-hidden border-2 transition-all ${
                          i === shotIdx
                            ? 'border-apple-blue shadow-sm'
                            : 'border-transparent opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={shot.src}
                          alt={shot.label}
                          className="w-full h-16 object-cover object-top bg-[#F4F6F9] dark:bg-[#0E1014]"
                        />
                        <p className="text-[10px] font-medium truncate px-1.5 py-1 bg-apple-bg dark:bg-white/[0.05]">
                          {shot.label}
                        </p>
                      </button>
                    ))}
                  </div>
                </section>
              )}

              {/* Interactive Labs (for Projects 2, 4, 5) */}
              {project.explorerType === 'soc2' && (
                <section className="space-y-3">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-apple-muted dark:text-apple-darkMuted">
                    Interactive Architecture, Compliance & Pipeline Explorer
                  </h3>
                  <Soc2Explorer />
                </section>
              )}
              {project.explorerType === 'smartextract' && (
                <section className="space-y-3">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-apple-muted dark:text-apple-darkMuted">
                    Interactive OCR Pipeline & Live Levenshtein Accuracy Lab
                  </h3>
                  <SmartExtractExplorer />
                </section>
              )}
              {project.explorerType === 'web3' && (
                <section className="space-y-3">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-apple-muted dark:text-apple-darkMuted">
                    Interactive Escrow & SIWE Auth State Machine
                  </h3>
                  <Web3Explorer />
                </section>
              )}

              {/* Explicit Nashedi AI Required 4-Part Narrative */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-apple-bg/80 dark:bg-white/[0.03] hairline space-y-2">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-apple-blue font-semibold">
                    01 · The Problem
                  </span>
                  <p className="text-sm leading-relaxed text-apple-ink/90 dark:text-white/90">
                    {project.problem}
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-apple-bg/80 dark:bg-white/[0.03] hairline space-y-2">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-600 dark:text-emerald-400 font-semibold">
                    03 · Tech Stack
                  </span>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-full text-xs font-medium bg-white dark:bg-white/[0.08] hairline"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-apple-bg/80 dark:bg-white/[0.03] hairline space-y-3">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-indigo-600 dark:text-indigo-400 font-semibold">
                    02 · What I Built
                  </span>
                  <ul className="space-y-2.5">
                    {project.built.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-apple-muted dark:text-apple-darkMuted"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-5 rounded-2xl bg-apple-bg/80 dark:bg-white/[0.03] hairline space-y-3">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-600 dark:text-emerald-400 font-semibold">
                    04 · The Result
                  </span>
                  <ul className="space-y-2.5">
                    {project.result.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-apple-muted dark:text-apple-darkMuted"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-1 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Footer Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-8 py-4 border-t border-black/[0.06] dark:border-white/[0.08] glass-surface shrink-0">
              <div className="flex flex-wrap items-center gap-2">
                {project.repos.map((repo) => (
                  <a
                    key={repo.url}
                    href={repo.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium bg-apple-bg dark:bg-white/[0.08] hairline hover:bg-black/[0.06] dark:hover:bg-white/[0.14] transition-colors"
                  >
                    <span>{repo.label}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ))}
              </div>
              <button
                onClick={() => {
                  onClose();
                  onAskAbout(`Tell me about the architecture and results of ${project.title}`);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium bg-apple-ink text-white dark:bg-white dark:text-apple-ink hover:opacity-90 transition-opacity"
              >
                <Sparkles className="w-3.5 h-3.5 text-emerald-400 dark:text-emerald-600" />
                Ask AI about this project
              </button>
            </div>
          </motion.div>

          {/* Zoom Lightbox */}
          <AnimatePresence>
            {lightboxOpen && activeShot && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxOpen(false);
                }}
                className="fixed inset-0 z-[60] bg-black/90 backdrop-blur-lg flex items-center justify-center p-4"
              >
                <button
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close zoom"
                  className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center"
                >
                  <X className="w-5 h-5" />
                </button>
                <img
                  src={activeShot.src}
                  alt={activeShot.label}
                  className="max-w-full max-h-[88vh] rounded-xl shadow-2xl object-contain"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
