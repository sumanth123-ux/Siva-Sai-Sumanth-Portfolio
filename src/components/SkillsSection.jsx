import { motion } from 'motion/react';
import { useState } from 'react';
import { SKILL_GROUPS } from '../data/portfolio';

const SKILL_FILTERS = [
  { value: 'all', label: 'All Areas' },
  { value: 'backend', label: 'Core & Backend' },
  { value: 'frontend', label: 'Frontend' },
  { value: 'data-tools', label: 'Database & Tools' },
];

export function SkillsSection() {
  const [domain, setDomain] = useState('all');

  const visibleGroups =
    domain === 'all' ? SKILL_GROUPS : SKILL_GROUPS.filter((group) => group.domain === domain);

  return (
    <section id="skills" className="py-24 sm:py-28">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="font-mono text-xs text-[#60A5FA]">02. Capabilities</p>
            <h2 className="mt-2.5 font-display text-3xl font-semibold tracking-[-0.03em] text-[#F3F5F8] sm:text-4xl">
              Technical Stack
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#9CA6B8]">
              Languages, frameworks, databases, and developer tooling applied across internships and projects.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter technical stack"
            className="inline-flex flex-wrap self-start items-center gap-1 rounded-xl border border-white/[0.08] bg-[#0F1117] p-1 sm:self-auto"
          >
            {SKILL_FILTERS.map((option) => {
              const active = domain === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setDomain(option.value)}
                  aria-pressed={active}
                  className={`relative min-h-[38px] rounded-lg px-3.5 py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                    active ? 'text-[#07080B]' : 'text-[#A9B2C2] hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skills-filter-pill"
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

        <div
          className={`mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.08] ${
            visibleGroups.length === 1
              ? ''
              : visibleGroups.length === 2 || visibleGroups.length === 4
                ? 'md:grid-cols-2'
                : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {visibleGroups.map((group, idx) => {
            const spanClasses =
              domain === 'all' && group.id === 'backend'
                ? 'md:col-span-2 lg:col-span-2'
                : domain === 'all' && group.id === 'core-java'
                  ? 'lg:col-span-2'
                  : '';
            return (
              <div
                key={group.id}
                className={`flex flex-col justify-between bg-[#0E1016] p-7 transition-colors duration-200 hover:bg-[#131620] sm:p-8 ${spanClasses}`}
              >
                <div>
                  <p className="font-mono text-xs text-[#60A5FA] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </p>
                  <h3 className="mt-3 font-display text-xl font-semibold tracking-[-0.02em] text-[#F3F5F8]">
                    {group.category}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#8D98AA]">{group.scope}</p>
                </div>

                <p className="mt-7 flex flex-wrap items-baseline gap-x-2.5 gap-y-2 border-t border-white/[0.07] pt-5 text-[14.5px] leading-[1.65] text-[#E5E9F0]">
                  {group.items.map((item, itemIdx) => (
                    <span key={item} className="inline-flex items-baseline gap-2.5">
                      <span className="font-medium">{item}</span>
                      {itemIdx < group.items.length - 1 && (
                        <span className="text-white/20" aria-hidden="true">
                          /
                        </span>
                      )}
                    </span>
                  ))}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
