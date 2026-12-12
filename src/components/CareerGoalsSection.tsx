import { motion } from 'framer-motion';
import { Briefcase, CheckCircle2, Compass, Rocket } from 'lucide-react';
import { careerObjective } from '../data/portfolioData';
import { SectionHeading } from './ui/SectionHeading';

export function CareerGoalsSection() {
  return (
    <section id="career-goals" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Next Chapter"
          title="My Career"
          highlight="Goals"
          description="Ready to contribute to impactful engineering teams across software development, backend APIs, and applied AI/ML."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="glass-panel rounded-3xl p-6 sm:p-10"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Statement & Highlights */}
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-blue-300 uppercase">
                <Compass className="h-4 w-4" />
                <span>Career Objective</span>
              </div>

              <p className="text-base leading-relaxed text-slate-200 sm:text-lg">
                {careerObjective.statement}
              </p>

              <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {careerObjective.highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 rounded-2xl border border-white/[0.07] bg-slate-950/60 px-4 py-3 text-sm text-slate-300"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-violet-400" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Target Roles */}
            <div className="rounded-2xl border border-blue-500/20 bg-gradient-to-br from-slate-950/85 to-[#0d1630]/80 p-6 lg:col-span-5">
              <div className="mb-4 flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/30 bg-blue-500/15 text-blue-300">
                  <Rocket className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-white">
                    Interested Roles
                  </h3>
                  <p className="text-xs text-slate-400">
                    Full-Time &amp; Entry-Level Opportunities
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                {careerObjective.interestedRoles.map((role) => (
                  <div
                    key={role}
                    className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-slate-900/75 px-4 py-3 text-sm font-medium text-slate-100 transition hover:border-blue-400/35"
                  >
                    <Briefcase className="h-4 w-4 shrink-0 text-blue-400" />
                    <span>{role}</span>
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
