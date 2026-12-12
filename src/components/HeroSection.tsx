import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BrainCircuit,
  Code2,
  Cpu,
  Download,
  Github,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

function useTypingEffect(words: string[], typingSpeed = 68, deletingSpeed = 38, pauseMs = 1700) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex % words.length];

    const timer = window.setTimeout(
      () => {
        if (!isDeleting) {
          const next = currentWord.slice(0, text.length + 1);
          setText(next);
          if (next === currentWord) {
            window.setTimeout(() => setIsDeleting(true), pauseMs);
          }
        } else {
          const next = currentWord.slice(0, text.length - 1);
          setText(next);
          if (next === '') {
            setIsDeleting(false);
            setWordIndex((prev) => (prev + 1) % words.length);
          }
        }
      },
      isDeleting ? deletingSpeed : typingSpeed
    );

    return () => window.clearTimeout(timer);
  }, [text, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, pauseMs]);

  return text;
}

export function HeroSection() {
  const typedRole = useTypingEffect(personalInfo.typingRoles);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-24"
    >
      {/* Subtle Background Grid & Ambient Lighting */}
      <div className="tech-grid-bg pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-blue-600/15 blur-[130px]" />
      <div className="pointer-events-none absolute right-1/5 bottom-12 h-80 w-80 rounded-full bg-violet-600/15 blur-[130px]" />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column: Identity & CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <div className="mb-5 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-blue-500/25 bg-slate-900/70 px-4 py-1.5 text-xs font-medium text-slate-300 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>{personalInfo.careerStatus}</span>
            <span className="text-slate-600">•</span>
            <span className="inline-flex items-center gap-1 text-blue-300">
              <MapPin className="h-3.5 w-3.5" />
              Hyderabad, India
            </span>
          </div>

          <h1 className="font-display text-4xl font-bold tracking-tight leading-[1.06] sm:text-5xl md:text-6xl xl:text-[4.1rem]">
            <span className="block text-white drop-shadow-[0_2px_18px_rgba(255,255,255,0.08)]">
              NIMMA
            </span>
            <span className="mt-1 block bg-gradient-to-r from-sky-300 via-blue-400 to-violet-400 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(59,130,246,0.28)]">
              SAI KRISHNA REDDY
            </span>
          </h1>

          <div className="mt-4 h-1 w-28 rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-violet-500 shadow-[0_0_16px_rgba(59,130,246,0.55)]" />

          <p className="mt-5 font-display text-xl font-semibold tracking-tight text-slate-100 sm:text-2xl lg:text-[1.7rem]">
            &ldquo;Turning Ideas into{' '}
            <span className="gradient-text">Intelligent Solutions.</span>&rdquo;
          </p>

          <p className="mt-3 text-sm font-medium text-slate-300 sm:text-base">
            {personalInfo.heroSubtitle}
          </p>

          {/* Animated Typing Bar */}
          <div className="mt-4 inline-flex items-center gap-2.5 rounded-xl border border-white/[0.08] bg-slate-900/75 px-4 py-2 font-mono text-sm text-slate-200 shadow-inner">
            <Sparkles className="h-4 w-4 text-violet-400" />
            <span className="text-slate-400">Role Focus:</span>
            <span className="font-semibold text-blue-300">
              {typedRole}
              <span className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-blue-400 align-middle" />
            </span>
          </div>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-[1.0625rem]">
            {personalInfo.heroIntro}
          </p>

          {/* Primary Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <span>Explore My Projects</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>

            <a
              href={personalInfo.resumePath}
              download={personalInfo.resumeDownloadName}
              className="inline-flex items-center gap-2 rounded-xl border border-blue-400/30 bg-blue-500/10 px-5 py-3.5 text-sm font-semibold text-blue-200 backdrop-blur-md transition hover:border-blue-400/60 hover:bg-blue-500/20 hover:text-white"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume</span>
            </a>

            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-slate-900/70 px-5 py-3.5 text-sm font-semibold text-slate-200 transition hover:border-violet-400/40 hover:bg-slate-800/90 hover:text-white"
            >
              <Mail className="h-4 w-4" />
              <span>Contact Me</span>
            </button>
          </div>

          {/* Social Links */}
          <div className="mt-7 flex items-center gap-3">
            <span className="text-xs font-medium tracking-wide text-slate-500 uppercase">
              Connect
            </span>
            <div className="h-px w-8 bg-slate-800" />
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-slate-900/80 text-slate-300 transition hover:border-blue-400/50 hover:bg-blue-500/15 hover:text-blue-300"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-slate-900/80 text-slate-300 transition hover:border-violet-400/50 hover:bg-violet-500/15 hover:text-violet-300"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              aria-label="Email Nimma Sai Krishna Reddy"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-slate-900/80 text-slate-300 transition hover:border-cyan-400/50 hover:bg-cyan-500/15 hover:text-cyan-300"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </motion.div>

        {/* Right Column: AI-Inspired Neural Engineering Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="relative mx-auto max-w-md">
            {/* Ambient halo behind card */}
            <div className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-blue-600/20 via-violet-600/15 to-cyan-500/15 blur-2xl" />

            <div className="glass-panel relative overflow-hidden rounded-3xl p-6 sm:p-7">
              {/* Top Tech Header */}
              <div className="mb-6 flex items-center justify-between border-b border-white/[0.07] pb-4">
                <div className="flex items-center gap-2">
                  <BrainCircuit className="h-4 w-4 text-blue-400" />
                  <span className="font-mono text-xs font-medium text-slate-300">
                    AI_ENGINEERING.CORE
                  </span>
                </div>
                <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-300">
                  OPEN TO ROLES
                </span>
              </div>

              {/* AI Neural Core Emblem */}
              <div className="relative mx-auto mb-6 flex h-48 w-48 items-center justify-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                  className="pointer-events-none absolute inset-0 rounded-full border border-dashed border-blue-400/30"
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
                  className="pointer-events-none absolute inset-3 rounded-full border border-violet-400/25"
                />
                <div className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-br from-blue-500/15 to-violet-600/20 blur-xl" />

                <div className="relative flex h-32 w-32 flex-col items-center justify-center rounded-full border border-blue-400/35 bg-gradient-to-br from-slate-900 via-[#0d1630] to-slate-950 shadow-2xl">
                  <BrainCircuit className="h-9 w-9 text-blue-300" />
                  <span className="mt-1.5 font-display text-sm font-bold tracking-[0.2em] text-white">
                    {personalInfo.initials}
                  </span>
                  <span className="font-mono text-[10px] text-violet-300">
                    AI &amp; SWE
                  </span>
                </div>
              </div>

              {/* Core Engineering Stack Highlights */}
              <div className="mb-3 grid grid-cols-2 gap-2.5">
                <div className="flex items-center gap-2.5 rounded-xl border border-white/[0.06] bg-slate-950/55 px-3 py-2.5">
                  <Code2 className="h-4 w-4 shrink-0 text-blue-400" />
                  <span className="text-xs font-medium text-slate-200">
                    Python &amp; Java
                  </span>
                </div>
                <div className="flex items-center gap-2.5 rounded-xl border border-white/[0.06] bg-slate-950/55 px-3 py-2.5">
                  <Layers className="h-4 w-4 shrink-0 text-violet-400" />
                  <span className="text-xs font-medium text-slate-200">
                    ML &amp; Geospatial AI
                  </span>
                </div>
              </div>

              {/* Interactive AI/Tech Telemetry Badges */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/[0.07] bg-slate-950/60 p-3">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                    <Cpu className="h-3.5 w-3.5 text-blue-400" />
                    <span>Specialization</span>
                  </div>
                  <p className="mt-1 font-display text-sm font-semibold text-white">
                    CSE (AI &amp; ML)
                  </p>
                </div>

                <div className="rounded-2xl border border-white/[0.07] bg-slate-950/60 p-3">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                    <Sparkles className="h-3.5 w-3.5 text-violet-400" />
                    <span>Academic CGPA</span>
                  </div>
                  <p className="mt-1 font-display text-sm font-semibold text-white">
                    8.29 / 10.0
                  </p>
                </div>
              </div>

              <div className="mt-3 rounded-2xl border border-blue-500/20 bg-gradient-to-r from-blue-500/10 to-violet-500/10 px-4 py-3">
                <p className="font-mono text-[11px] text-blue-200">
                  iSES 2026 Accepted Paper • Google Earth Engine • LightGBM • Java OOP
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
