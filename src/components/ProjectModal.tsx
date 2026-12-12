import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  ExternalLink,
  Github,
  Lightbulb,
  Target,
  X,
} from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/15 bg-[#090f20] p-6 sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-slate-900/90 text-slate-300 transition hover:border-blue-400/40 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-5 overflow-hidden rounded-2xl border border-white/10 bg-slate-950">
              <img
                src={project.thumbnail}
                alt={project.title}
                className="aspect-video w-full object-cover"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full border border-blue-500/30 bg-blue-500/15 px-3 py-1 font-mono text-xs font-semibold text-blue-300">
                PROJECT {project.number}
              </span>
              <span className="text-xs font-medium text-violet-300">
                {project.category}
              </span>
              {project.timeline ? (
                <span className="font-mono text-xs text-slate-400">
                  • {project.timeline}
                </span>
              ) : null}
            </div>

            <h3
              id="project-modal-title"
              className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl"
            >
              {project.title}
            </h3>

            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              {project.description}
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/[0.07] bg-slate-900/70 p-4">
                <div className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wide text-blue-300 uppercase">
                  <Target className="h-4 w-4" />
                  <span>Problem Statement</span>
                </div>
                <p className="text-sm leading-relaxed text-slate-300">
                  {project.problemStatement}
                </p>
              </div>

              <div className="rounded-2xl border border-white/[0.07] bg-slate-900/70 p-4">
                <div className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wide text-violet-300 uppercase">
                  <Lightbulb className="h-4 w-4" />
                  <span>Solution Architecture</span>
                </div>
                <p className="text-sm leading-relaxed text-slate-300">
                  {project.solutionSummary}
                </p>
              </div>
            </div>

            <div className="mt-6">
              <h4 className="font-display text-sm font-semibold tracking-wide text-slate-200 uppercase">
                {project.highlightsLabel}
              </h4>
              <ul className="mt-3 space-y-2">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-slate-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <h4 className="font-display text-sm font-semibold tracking-wide text-slate-200 uppercase">
                Technologies Used
              </h4>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/10 bg-slate-900/90 px-3 py-1 font-mono text-xs text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
                >
                  <Github className="h-4 w-4" />
                  <span>View on GitHub</span>
                </a>
              ) : (
                <span
                  title="Editable in src/data/portfolioData.ts"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-slate-900/70 px-4 py-2.5 text-xs font-medium text-slate-400"
                >
                  <Github className="h-4 w-4 text-slate-500" />
                  <span>GitHub URL Pending (Editable in config)</span>
                </span>
              )}

              {project.liveDemoUrl ? (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-400/40 bg-blue-500/15 px-5 py-2.5 text-sm font-semibold text-blue-200 transition hover:bg-blue-500/25"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Live Demo</span>
                </a>
              ) : null}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
