import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Eye,
  EyeOff,
  Github,
  Layers,
  Target,
} from 'lucide-react';
import { ProjectItem, projectsData } from '../data/portfolioData';
import { ProjectModal } from './ProjectModal';
import { SectionHeading } from './ui/SectionHeading';

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [showAdditionalProject, setShowAdditionalProject] = useState<boolean>(true);

  const visibleProjects = projectsData.filter((project) => {
    if (!project.visible) return false;
    if (!project.isFeatured && !showAdditionalProject) return false;
    return true;
  });

  const hasAdditionalProjectConfigured = projectsData.some(
    (project) => !project.isFeatured && project.visible
  );

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="pointer-events-none absolute top-24 right-0 h-96 w-96 rounded-full bg-violet-600/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <SectionHeading
              align="left"
              eyebrow="Engineering Showcase"
              title="Featured"
              highlight="Projects"
              description="Applied machine learning, geospatial intelligence, and software systems engineered to solve real-world challenges."
            />
          </div>

          {hasAdditionalProjectConfigured ? (
            <div className="mb-12 flex items-center md:mb-16">
              <button
                type="button"
                onClick={() => setShowAdditionalProject((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-slate-900/75 px-4 py-2.5 text-xs font-medium text-slate-300 transition hover:border-blue-400/40 hover:text-white"
              >
                {showAdditionalProject ? (
                  <>
                    <EyeOff className="h-3.5 w-3.5 text-violet-400" />
                    <span>Hide Additional Academic Project</span>
                  </>
                ) : (
                  <>
                    <Eye className="h-3.5 w-3.5 text-blue-400" />
                    <span>Show Additional Academic Project</span>
                  </>
                )}
              </button>
            </div>
          ) : null}
        </div>

        <div className="space-y-8">
          {visibleProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-70px' }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="glass-panel glass-panel-hover overflow-hidden rounded-3xl"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Thumbnail Preview */}
                <div className="relative overflow-hidden border-b border-white/[0.07] bg-slate-950 lg:col-span-5 lg:border-r lg:border-b-0">
                  <img
                    src={project.thumbnail}
                    alt={`${project.title} preview`}
                    loading="lazy"
                    className="h-full min-h-[240px] w-full object-cover transition duration-500 hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060913]/85 via-transparent to-transparent" />

                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="rounded-lg border border-blue-400/35 bg-[#060913]/80 px-2.5 py-1 font-mono text-xs font-semibold text-blue-300 backdrop-blur-md">
                      PROJECT {project.number}
                    </span>
                    {!project.isFeatured ? (
                      <span className="rounded-lg border border-violet-400/35 bg-[#060913]/80 px-2.5 py-1 font-mono text-[11px] font-medium text-violet-300 backdrop-blur-md">
                        Additional Academic
                      </span>
                    ) : null}
                  </div>

                  {project.timeline ? (
                    <div className="absolute bottom-4 left-4 rounded-lg border border-white/10 bg-[#060913]/80 px-3 py-1 font-mono text-xs text-slate-300 backdrop-blur-md">
                      {project.timeline}
                    </div>
                  ) : null}
                </div>

                {/* Project Body */}
                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                  <div>
                    <p className="font-mono text-xs font-medium tracking-wide text-violet-300">
                      {project.category}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-[1.65rem]">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                      {project.description}
                    </p>

                    {/* Problem & Solution Snapshot */}
                    <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div className="rounded-2xl border border-white/[0.06] bg-slate-950/55 p-3.5">
                        <div className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-blue-300 uppercase">
                          <Target className="h-3.5 w-3.5" />
                          <span>Problem</span>
                        </div>
                        <p className="line-clamp-3 text-xs leading-relaxed text-slate-400">
                          {project.problemStatement}
                        </p>
                      </div>

                      <div className="rounded-2xl border border-white/[0.06] bg-slate-950/55 p-3.5">
                        <div className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-violet-300 uppercase">
                          <Layers className="h-3.5 w-3.5" />
                          <span>Solution</span>
                        </div>
                        <p className="line-clamp-3 text-xs leading-relaxed text-slate-400">
                          {project.solutionSummary}
                        </p>
                      </div>
                    </div>

                    {/* Key Contributions / Features */}
                    <div className="mt-5">
                      <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                        {project.highlightsLabel}
                      </p>
                      <ul className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                        {project.highlights.slice(0, 4).map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs leading-relaxed text-slate-300"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-400" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technologies */}
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-white/[0.08] bg-slate-900/90 px-2.5 py-1 font-mono text-xs text-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-5">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-blue-600/20 transition hover:brightness-110 sm:text-sm"
                    >
                      <span>View Project Details</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-slate-900/80 px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-blue-400/50 hover:text-white sm:text-sm"
                      >
                        <Github className="h-4 w-4" />
                        <span>GitHub</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        title="Repository URL is editable in src/data/portfolioData.ts"
                        className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-slate-900/60 px-4 py-2.5 text-xs font-medium text-slate-400 transition hover:border-white/20 hover:text-slate-200 sm:text-sm"
                      >
                        <Github className="h-4 w-4" />
                        <span>GitHub (Link Pending)</span>
                      </button>
                    )}

                    {project.liveDemoUrl ? (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-blue-400/35 bg-blue-500/10 px-4 py-2.5 text-xs font-semibold text-blue-200 transition hover:bg-blue-500/20 sm:text-sm"
                      >
                        <ExternalLink className="h-4 w-4" />
                        <span>Live Demo</span>
                      </a>
                    ) : null}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
