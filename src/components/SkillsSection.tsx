import { motion } from 'framer-motion';
import {
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  Globe,
  Layers,
  Terminal,
} from 'lucide-react';
import { skillCategories, SkillCategory } from '../data/portfolioData';
import { SectionHeading } from './ui/SectionHeading';

const categoryIconMap: Record<SkillCategory['iconKey'], typeof Code2> = {
  code: Code2,
  globe: Globe,
  brain: BrainCircuit,
  layers: Layers,
  database: Database,
  cpu: Cpu,
  terminal: Terminal,
};

const accentStyles: Record<
  SkillCategory['accent'],
  { badge: string; borderHover: string; chipHover: string }
> = {
  blue: {
    badge: 'border-blue-500/30 bg-blue-500/15 text-blue-300',
    borderHover: 'hover:border-blue-400/35',
    chipHover: 'hover:border-blue-400/45 hover:bg-blue-500/15 hover:text-blue-100',
  },
  violet: {
    badge: 'border-violet-500/30 bg-violet-500/15 text-violet-300',
    borderHover: 'hover:border-violet-400/35',
    chipHover:
      'hover:border-violet-400/45 hover:bg-violet-500/15 hover:text-violet-100',
  },
  cyan: {
    badge: 'border-cyan-500/30 bg-cyan-500/15 text-cyan-300',
    borderHover: 'hover:border-cyan-400/35',
    chipHover: 'hover:border-cyan-400/45 hover:bg-cyan-500/15 hover:text-cyan-100',
  },
};

export function SkillsSection() {
  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="pointer-events-none absolute top-1/2 left-0 h-80 w-80 -translate-y-1/2 rounded-full bg-blue-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Stack"
          title="Technical"
          highlight="Skills"
          description="A practical toolkit spanning AI/ML frameworks, core computer science, backend databases, and cloud development environments."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, idx) => {
            const Icon = categoryIconMap[category.iconKey];
            const styles = accentStyles[category.accent];

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className={`glass-panel glass-panel-hover rounded-3xl p-6 ${styles.borderHover} ${
                  idx === skillCategories.length - 1 ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div className="mb-5 flex items-center gap-3.5">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-2xl border ${styles.badge}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {category.title}
                    </h3>
                    <p className="font-mono text-[11px] text-slate-400">
                      {category.skills.length}{' '}
                      {category.skills.length === 1 ? 'technology' : 'technologies'}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`rounded-xl border border-white/[0.08] bg-slate-900/80 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors sm:text-sm ${styles.chipHover}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
