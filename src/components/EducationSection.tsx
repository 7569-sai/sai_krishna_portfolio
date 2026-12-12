import { motion } from 'framer-motion';
import { Award, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { educationTimeline } from '../data/portfolioData';
import { SectionHeading } from './ui/SectionHeading';

export function EducationSection() {
  return (
    <section id="education" className="relative py-20 sm:py-28">
      <div className="pointer-events-none absolute top-1/3 left-1/4 h-72 w-72 rounded-full bg-blue-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Academic Foundation"
          title="Education"
          highlight="Timeline"
          description="Consistent academic excellence across computer science, mathematics, and engineering coursework."
        />

        <div className="relative mx-auto max-w-4xl">
          {/* Vertical Gradient Rail */}
          <div className="absolute top-4 bottom-4 left-5 w-px bg-gradient-to-b from-blue-500/70 via-violet-500/50 to-slate-800 sm:left-8" />

          <div className="space-y-8">
            {educationTimeline.map((edu, idx) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="relative pl-14 sm:pl-20"
              >
                {/* Timeline Node */}
                <div className="absolute top-6 left-1.5 flex h-8 w-8 items-center justify-center rounded-full border border-blue-400/50 bg-[#060913] text-blue-300 shadow-[0_0_20px_rgba(59,130,246,0.35)] sm:left-4">
                  <GraduationCap className="h-4 w-4" />
                </div>

                <div className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-7">
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div>
                      <span className="font-mono text-xs font-semibold tracking-wider text-blue-300 uppercase">
                        {edu.level}
                      </span>
                      <h3 className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
                        {edu.institution}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-slate-200 sm:text-base">
                        {edu.degree}
                      </p>
                      <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                        {edu.boardOrUniversity}
                      </p>
                    </div>

                    <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end">
                      <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-slate-900/80 px-3 py-1 font-mono text-xs text-slate-300">
                        <Calendar className="h-3.5 w-3.5 text-violet-400" />
                        {edu.duration}
                      </span>

                      <span className="inline-flex items-center gap-1.5 rounded-xl border border-blue-400/30 bg-blue-500/15 px-3.5 py-1.5 font-mono text-xs font-semibold text-blue-200">
                        <Award className="h-3.5 w-3.5 text-blue-300" />
                        {edu.scoreLabel}: {edu.scoreValue}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-1.5 text-xs text-slate-400">
                    <MapPin className="h-3.5 w-3.5 text-slate-500" />
                    <span>{edu.location}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
