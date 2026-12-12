import { motion } from 'framer-motion';
import { Award, BookOpenCheck, Calendar, CheckCircle2, Sparkles } from 'lucide-react';
import { researchAchievement } from '../data/portfolioData';
import { SectionHeading } from './ui/SectionHeading';

export function ResearchSection() {
  return (
    <section id="research" className="relative py-20 sm:py-28">
      <div className="pointer-events-none absolute right-1/4 bottom-12 h-80 w-80 rounded-full bg-violet-600/15 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Academic Research"
          title="Research &"
          highlight="Achievements"
          description="Peer-reviewed research contribution bridging satellite earth observation and machine learning."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-5xl"
        >
          <div className="relative overflow-hidden rounded-3xl border border-violet-400/25 bg-gradient-to-br from-[#0f172a]/90 via-[#0b1120]/95 to-[#11102a]/90 p-7 shadow-2xl backdrop-blur-xl sm:p-10">
            <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-gradient-to-br from-blue-500/20 to-violet-500/20 blur-3xl" />

            <div className="relative flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-4 py-1.5 text-xs font-semibold text-emerald-300">
                <CheckCircle2 className="h-4 w-4" />
                <span>{researchAchievement.status}</span>
              </div>

              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-slate-900/80 px-3.5 py-1.5 font-mono text-xs text-slate-200">
                  <Calendar className="h-3.5 w-3.5 text-blue-400" />
                  Year: {researchAchievement.year}
                </span>
              </div>
            </div>

            <div className="relative mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-violet-300 uppercase">
                  <Sparkles className="h-4 w-4" />
                  <span>{researchAchievement.category}</span>
                </div>

                <h3 className="font-display text-2xl font-bold leading-snug text-white sm:text-3xl">
                  &ldquo;{researchAchievement.paperTitle}&rdquo;
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {researchAchievement.summary}
                </p>

                <div className="mt-6 rounded-2xl border border-blue-400/20 bg-slate-950/65 p-4 sm:p-5">
                  <p className="font-mono text-[11px] font-semibold tracking-wider text-blue-300 uppercase">
                    Symposium / Conference Venue
                  </p>
                  <p className="mt-1 font-display text-base font-semibold text-white sm:text-lg">
                    {researchAchievement.conferenceName}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-4">
                <div className="rounded-2xl border border-white/10 bg-slate-950/75 p-6 text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-violet-400/35 bg-gradient-to-br from-blue-500/20 to-violet-500/25 text-violet-300 shadow-lg shadow-violet-500/15">
                    <BookOpenCheck className="h-8 w-8" />
                  </div>
                  <p className="font-display text-lg font-bold text-white">
                    iSES 2026
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-400">
                    Research Paper Accepted &amp; Registered
                  </p>

                  <div className="mt-5 flex items-center justify-center gap-2 rounded-xl border border-white/[0.07] bg-slate-900/70 px-3 py-2 text-xs text-slate-300">
                    <Award className="h-4 w-4 text-blue-400" />
                    <span>Satellite AI &amp; GEE</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
