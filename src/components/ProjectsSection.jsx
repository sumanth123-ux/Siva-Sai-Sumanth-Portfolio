import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { PROJECTS } from '../data/portfolio';
import { AirlinePreview, VehicleVisionPreview } from './ProjectPreviews';

const FILTERS = [
  { value: 'all', label: 'All Projects' },
  { value: 'full-stack', label: 'Full-Stack' },
  { value: 'computer-vision', label: 'Computer Vision' },
];

const EASE_OUT = [0.16, 1, 0.3, 1];

export function ProjectsSection({ onSelectProject }) {
  const [filter, setFilter] = useState('all');

  const visibleProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((project) => project.category === filter);

  return (
    <section id="projects" className="py-24 sm:py-28">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs text-[#60A5FA]">01. Selected Work</p>
            <h2 className="mt-2.5 font-display text-3xl font-semibold tracking-[-0.03em] text-[#F3F5F8] sm:text-4xl">
              Featured Projects
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="inline-flex self-start items-center gap-1 rounded-xl border border-white/[0.08] bg-[#0F1117] p-1 sm:self-auto"
          >
            {FILTERS.map((option) => {
              const active = filter === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setFilter(option.value)}
                  aria-pressed={active}
                  className={`relative min-h-[38px] rounded-lg px-3.5 py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                    active ? 'text-[#07080B]' : 'text-[#A9B2C2] hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-lg bg-[#F3F5F8]"
                    />
                  )}
                  <span className="relative z-10">{option.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 space-y-6">
          {visibleProjects.map((project, index) => {
            const mediaFirst = index % 2 === 1;
            const hasRepoUrl = project.caseStudy.repoUrl.trim().length > 0;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, ease: EASE_OUT }}
                className="overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0F1117] transition-colors duration-200 hover:border-white/[0.16]"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-stretch">
                  <div
                    className={`flex flex-col justify-between p-7 sm:p-10 lg:col-span-6 ${
                      mediaFirst ? 'lg:order-2' : ''
                    }`}
                  >
                    <div>
                      <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-[#8D98AA]">
                        <span className="tabular-nums text-[#60A5FA]">{project.number}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{project.period}</span>
                      </p>

                      <h3 className="mt-3.5 font-display text-2xl font-semibold leading-tight tracking-[-0.025em] text-[#F3F5F8] sm:text-[1.9rem]">
                        {project.title}
                      </h3>

                      <p className="mt-4 text-[15px] leading-[1.72] text-[#A9B2C2]">
                        {project.summary}
                      </p>

                      <ul className="mt-6 space-y-2.5 text-[14.5px] leading-[1.65] text-[#C4CCD9]">
                        {project.highlights.map((point) => (
                          <li key={point} className="flex gap-3">
                            <span
                              aria-hidden="true"
                              className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[#60A5FA]"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 border-t border-white/[0.08] pt-6">
                      <p className="font-mono text-xs leading-relaxed text-[#8D98AA]">
                        {project.stack.join(' / ')}
                      </p>

                      <div className="mt-6 flex flex-wrap items-center gap-5">
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="inline-flex min-h-[42px] items-center justify-center rounded-xl bg-[#F3F5F8] px-5 py-2.5 text-sm font-semibold text-[#07080B] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-white cursor-pointer"
                        >
                          Read Case Study
                        </button>

                        {hasRepoUrl ? (
                          <a
                            href={project.caseStudy.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex min-h-[42px] items-center gap-1.5 text-sm font-medium text-[#E5E9F0] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#60A5FA]"
                          >
                            <span>GitHub Repository</span>
                            <ArrowUpRight className="h-4 w-4 text-[#7C8799]" aria-hidden="true" />
                          </a>
                        ) : (
                          <span className="inline-flex min-h-[42px] items-center text-sm text-[#7C8799] whitespace-nowrap">
                            GitHub link · Coming soon
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div
                    className={`border-t border-white/[0.08] lg:col-span-6 lg:border-t-0 ${
                      mediaFirst ? 'lg:order-1 lg:border-r' : 'lg:border-l'
                    }`}
                  >
                    {project.id === 'airline-reservation' ? (
                      <AirlinePreview />
                    ) : (
                      <VehicleVisionPreview />
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
