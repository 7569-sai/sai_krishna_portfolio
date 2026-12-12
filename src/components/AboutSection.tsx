import { motion } from 'framer-motion';
import {
  Award,
  Brain,
  Code2,
  FlaskConical,
  GraduationCap,
  MapPin,
} from 'lucide-react';
import { aboutContent } from '../data/portfolioData';
import { SectionHeading } from './ui/SectionHeading';

const iconMap = {
  graduation: GraduationCap,
  award: Award,
  code: Code2,
  brain: Brain,
  flask: FlaskConical,
  mapPin: MapPin,
};

export function AboutSection() {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Profile & Background"
          title="About"
          highlight="Me"
          description="Building strong foundations in computer science, intelligent systems, and practical full-stack software engineering."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Narrative Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="glass-panel rounded-3xl p-6 sm:p-9 lg:col-span-7"
          >
            <div className="mb-6 flex items-center gap-3">
              <div className="h-2.5 w-2.5 rounded-full bg-gradient-to-r from-blue-400 to-violet-400" />
              <span className="font-mono text-xs font-semibold tracking-wider text-blue-300 uppercase">
                Engineering Mindset
              </span>
            </div>

            <div className="space-y-5 text-base leading-relaxed text-slate-300 sm:text-[1.05rem]">
              {aboutContent.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          {/* Highlight Cards Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
            {aboutContent.highlights.map((item, idx) => {
              const Icon = iconMap[item.icon];
              return (
                <motion.div
                  key={item.value}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="glass-panel glass-panel-hover rounded-2xl p-5"
                >
                  <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/25 bg-gradient-to-br from-blue-500/15 to-violet-500/15 text-blue-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="text-xs font-medium tracking-wide text-slate-400 uppercase">
                    {item.label}
                  </p>
                  <p className="mt-1 font-display text-lg font-semibold text-white">
                    {item.value}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
