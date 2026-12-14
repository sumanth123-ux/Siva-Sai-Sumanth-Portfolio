import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { EDUCATION, EXPERIENCES } from '../data/portfolio';

const EXP_FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'Internship', label: 'Internships' },
  { value: 'Training', label: 'Training' },
];

const EASE_OUT = [0.16, 1, 0.3, 1];

export function ExperienceSection({ onOpenCertificateById }) {
  const [filter, setFilter] = useState('all');

  const visibleItems =
    filter === 'all' ? EXPERIENCES : EXPERIENCES.filter((item) => item.kind === filter);

  return (
    <section id="experience" className="py-24 sm:py-28">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="font-mono text-xs text-[#60A5FA]">03. Background</p>
            <h2 className="mt-2.5 font-display text-3xl font-semibold tracking-[-0.03em] text-[#F3F5F8] sm:text-4xl">
              Experience &amp; Education
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#9CA6B8]">
              Software internships and full-stack training, each paired directly with its verified certificate.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter experience type"
            className="inline-flex self-start items-center gap-1 rounded-xl border border-white/[0.08] bg-[#0F1117] p-1 sm:self-auto"
          >
            {EXP_FILTERS.map((option) => {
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
                      layoutId="exp-filter-pill"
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

        <div className="mt-10 space-y-4">
          {visibleItems.map((item) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, ease: EASE_OUT }}
              className="grid grid-cols-1 gap-6 rounded-3xl border border-white/[0.08] bg-[#0F1117] p-7 transition-colors duration-200 hover:border-white/[0.16] sm:p-9 lg:grid-cols-12 lg:gap-8"
            >
              <div className="lg:col-span-4">
                <p className="font-mono text-xs font-medium text-[#60A5FA] tabular-nums">
                  {item.period}
                </p>
                <p className="mt-2 font-display text-lg font-semibold text-[#F3F5F8]">
                  {item.organization}
                </p>
                <p className="mt-1 text-sm text-[#8D98AA]">{item.location}</p>
                <p className="mt-3 font-mono text-xs text-[#7C8799]">
                  {item.kind} <span aria-hidden="true">·</span> {item.credentialRef}
                </p>
              </div>

              <div className="lg:col-span-8">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-[#F3F5F8] sm:text-2xl">
                    {item.role}
                  </h3>

                  <button
                    type="button"
                    onClick={() => onOpenCertificateById(item.certificateId)}
                    className="inline-flex min-h-[38px] self-start items-center gap-1.5 text-sm font-medium text-[#E5E9F0] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#60A5FA] cursor-pointer sm:self-auto"
                  >
                    <span>View certificate</span>
                    <ArrowUpRight className="h-4 w-4 text-[#7C8799]" aria-hidden="true" />
                  </button>
                </div>

                <ul className="mt-4 space-y-2.5 text-[14.5px] leading-[1.7] text-[#B6BFCF]">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[#60A5FA]"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-6 border-t border-white/[0.07] pt-4 font-mono text-xs leading-relaxed text-[#8D98AA]">
                  {item.stack.join(' / ')}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.08] md:grid-cols-3">
          {EDUCATION.map((edu) => (
            <div key={edu.degree} className="flex flex-col justify-between bg-[#0E1016] p-7">
              <div>
                <p className="flex items-center justify-between font-mono text-xs tabular-nums">
                  <span className="text-[#8D98AA]">{edu.period}</span>
                  <span className="font-medium text-[#60A5FA]">{edu.scoreLabel}</span>
                </p>
                <h3 className="mt-3.5 font-display text-lg font-semibold leading-snug text-[#F3F5F8]">
                  {edu.degree}
                </h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#9CA6B8]">
                {edu.institution} <span aria-hidden="true">·</span> {edu.location}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
