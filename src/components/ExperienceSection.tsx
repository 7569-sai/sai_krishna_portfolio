import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, Globe } from 'lucide-react';
import { internshipExperience } from '../data/portfolioData';
import { SectionHeading } from './ui/SectionHeading';

export function ExperienceSection() {
  return (
    <section id="experience" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Industry Exposure"
          title="Internship"
          highlight="Experience"
          description="Hands-on software engineering experience applying object-oriented design and structured development lifecycles."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-4xl"
        >
          <div className="glass-panel glass-panel-hover relative overflow-hidden rounded-3xl p-6 sm:p-9">
            <div className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-blue-500/10 blur-3xl" />

            <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-6 sm:flex-row sm:items-center">
              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-blue-400/30 bg-gradient-to-br from-blue-500/20 to-violet-500/20 text-blue-300 shadow-inner">
                  <Briefcase className="h-6 w-6" />
                </div>
                <div>
                  <span className="font-mono text-xs font-semibold tracking-wider text-blue-300 uppercase">
                    Software Engineering Internship
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold text-white">
                    {internshipExperience.position}
                  </h3>
                  <p className="mt-0.5 text-base font-medium text-violet-300">
                    {internshipExperience.organization}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-slate-900/80 px-3.5 py-1.5 font-mono text-xs text-slate-200">
                  <Calendar className="h-3.5 w-3.5 text-blue-400" />
                  {internshipExperience.duration}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1.5 font-mono text-xs text-emerald-300">
                  <Globe className="h-3.5 w-3.5" />
                  {internshipExperience.workMode}
                </span>
              </div>
            </div>

            <p className="mt-6 text-base leading-relaxed text-slate-300">
              {internshipExperience.description}
            </p>

            <div className="mt-6">
              <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                Key Focus Areas
              </p>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {internshipExperience.highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 rounded-2xl border border-white/[0.07] bg-slate-950/60 px-4 py-3 text-sm font-medium text-slate-200"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-400" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
