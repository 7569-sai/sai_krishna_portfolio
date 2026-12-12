import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.08] bg-[#050811] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-blue-400/30 bg-gradient-to-br from-blue-600/25 to-violet-600/25 font-display text-xs font-bold tracking-wider text-white">
                {personalInfo.initials}
              </div>
              <span className="font-display text-lg font-bold text-white">
                {personalInfo.fullName}
              </span>
            </div>
            <p className="mt-2.5 text-sm text-slate-400">
              &ldquo;Building intelligent solutions through technology and innovation.&rdquo;
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-slate-900/80 px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:border-blue-400/45 hover:text-white"
            >
              <Linkedin className="h-4 w-4 text-blue-400" />
              <span>LinkedIn</span>
            </a>

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-slate-900/80 px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:border-violet-400/45 hover:text-white"
            >
              <Github className="h-4 w-4 text-violet-400" />
              <span>GitHub</span>
            </a>

            <a
              href={`mailto:${personalInfo.email}`}
              aria-label="Email"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-slate-900/80 px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:border-cyan-400/45 hover:text-white"
            >
              <Mail className="h-4 w-4 text-cyan-400" />
              <span>Email</span>
            </a>

            <a
              href="#home"
              aria-label="Back to top"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-slate-900/80 text-slate-300 transition hover:border-blue-400/45 hover:text-white"
            >
              <ArrowUp className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-white/[0.06] pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {personalInfo.fullName}. All rights reserved.
          </p>
          <p>{personalInfo.location}</p>
        </div>
      </div>
    </footer>
  );
}
