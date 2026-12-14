import { ArrowDownRight, ArrowUpRight, Check, Copy, Download } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { PROFILE, STACK_RIBBON_ITEMS } from '../data/portfolio';

const EASE_OUT = [0.16, 1, 0.3, 1];

const FOCUS_PILLARS = [
  { area: 'Backend', tools: 'Spring Boot · Security · JWT' },
  { area: 'Persistence', tools: 'Hibernate ORM · MySQL · Oracle' },
  { area: 'Frontend', tools: 'ReactJS · Tailwind · Axios' },
  { area: 'APIs & QA', tools: 'RESTful Services · Postman' },
];

export function Hero({ onOpenResume }) {
  const [imageError, setImageError] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="top" className="relative overflow-x-clip pt-8 sm:pt-12 lg:pt-16">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10">
          <motion.div
            initial={{ opacity: 0.92, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
            className="flex flex-col justify-between rounded-3xl border border-white/[0.08] bg-[#0E1016] bento-grid-bg p-7 sm:p-11 lg:col-span-7 lg:p-12"
          >
            <div>
              <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-[#9CA6B8]">
                <span className="font-medium text-[#60A5FA]">{PROFILE.roleTitle}</span>
                <span aria-hidden="true">·</span>
                <span>{PROFILE.location}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">B.Tech CSE 2025</span>
              </p>

              <h1 className="mt-6 font-display text-[clamp(2.65rem,5.2vw,4.5rem)] font-semibold leading-[1.01] tracking-[-0.035em] text-[#F3F5F8]">
                {PROFILE.shortName}
              </h1>

              <p className="mt-5 max-w-[44ch] font-display text-[clamp(1.2rem,2vw,1.6rem)] font-medium leading-[1.3] tracking-[-0.015em] text-[#D7DFEC]">
                Building reliable Spring Boot APIs and clean, responsive React web applications.
              </p>

              <p className="mt-5 max-w-[54ch] text-[15px] leading-[1.72] text-[#9CA6B8]">
                Computer Science graduate with hands-on internship and training experience across Java, Spring Security, Hibernate ORM, RESTful web services, ReactJS, and MySQL.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <a
                  href="#projects"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#3B82F6]"
                >
                  <span>Explore Projects</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#contact"
                  className="inline-flex min-h-[46px] items-center justify-center rounded-xl border border-white/[0.14] bg-white/[0.03] px-6 py-3 text-sm font-medium text-[#F3F5F8] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-white/30 hover:bg-white/[0.07]"
                >
                  Contact Me
                </a>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/[0.08] pt-6 text-sm text-[#A9B2C2]">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 font-medium text-[#F3F5F8] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#60A5FA]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-4 w-4 text-[#7C8799]" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 font-medium text-[#F3F5F8] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#60A5FA]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-4 w-4 text-[#7C8799]" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[40px] items-center gap-2 text-sm text-[#A9B2C2] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                    <span className="font-medium text-[#60A5FA]">Email copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#7C8799]" aria-hidden="true" />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0.92, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06, ease: EASE_OUT }}
            className="lg:col-span-5"
          >
            <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-3xl border border-white/[0.1] bg-[#161922] lg:aspect-auto lg:h-full lg:min-h-[500px]">
              {!imageError ? (
                <>
                  <img
                    src={PROFILE.photoSrc}
                    alt={`Studio portrait of ${PROFILE.fullName}, ${PROFILE.roleTitle}`}
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover object-[50%_22%] scale-[1.09] origin-[50%_22%] contrast-[1.03] brightness-[0.94]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080B] via-[#07080B]/18 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                    <p className="font-display text-base font-semibold text-white">
                      {PROFILE.fullName}
                    </p>
                    <p className="mt-1 text-xs text-[#CBD5E1]">
                      Open to Software Engineer, Java, Backend &amp; Full-Stack roles
                    </p>
                  </div>
                </>
              ) : (
                <div className="flex h-full min-h-[380px] w-full flex-col items-center justify-center p-8 text-center">
                  <span className="font-display text-5xl font-semibold tracking-tight text-[#60A5FA]">
                    PS
                  </span>
                  <span className="mt-3 text-sm text-[#A9B2C2]">{PROFILE.fullName}</span>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        <div
          id="about"
          className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12"
        >
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: EASE_OUT }}
            className="flex flex-col justify-between rounded-3xl border border-white/[0.08] bg-[#0F1117] p-7 sm:col-span-2 lg:col-span-5"
          >
            <p className="text-xs font-medium text-[#7C8799]">About</p>
            <p className="mt-3 text-[15px] leading-[1.72] text-[#C4CCD9]">
              {PROFILE.summary}
            </p>
            <p className="mt-5 font-mono text-xs text-[#7C8799]">
              {PROFILE.targetRoles.join(' · ')}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.05, ease: EASE_OUT }}
            className="flex flex-col justify-between rounded-3xl border border-white/[0.08] bg-[#0F1117] p-7 lg:col-span-4"
          >
            <p className="text-xs font-medium text-[#7C8799]">Core Focus</p>
            <dl className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.07]">
              {FOCUS_PILLARS.map((pillar) => (
                <div key={pillar.area} className="bg-[#12151D] p-4">
                  <dt className="font-display text-sm font-semibold text-[#F3F5F8]">
                    {pillar.area}
                  </dt>
                  <dd className="mt-1.5 text-xs leading-relaxed text-[#9CA6B8]">
                    {pillar.tools}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.1, ease: EASE_OUT }}
            className="grid grid-cols-2 gap-4 lg:col-span-3 lg:grid-cols-1"
          >
            <div className="flex flex-col justify-between rounded-3xl border border-white/[0.08] bg-[#0F1117] p-6">
              <p className="text-xs font-medium text-[#7C8799]">Internships</p>
              <div className="mt-3">
                <p className="font-display text-4xl font-semibold tracking-[-0.03em] text-[#F3F5F8] tabular-nums">
                  02
                </p>
                <p className="mt-1 text-xs text-[#9CA6B8]">The Skybrisk · HMI Engineering</p>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-3xl border border-white/[0.08] bg-[#0F1117] p-6">
              <p className="text-xs font-medium text-[#7C8799]">Java Internship Grade</p>
              <div className="mt-3">
                <p className="font-display text-4xl font-semibold tracking-[-0.03em] text-[#60A5FA]">
                  A+
                </p>
                <p className="mt-1 text-xs text-[#9CA6B8]">HMI · ISO 9001:2015 Certified</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: EASE_OUT }}
            className="flex items-center justify-between gap-4 rounded-3xl border border-white/[0.08] bg-[#0F1117] px-7 py-6 lg:col-span-4"
          >
            <div>
              <p className="text-xs font-medium text-[#7C8799]">Intensive Training</p>
              <p className="mt-1 font-display text-lg font-semibold text-[#F3F5F8]">
                JSpiders, Hyderabad
              </p>
              <p className="mt-0.5 text-xs text-[#9CA6B8]">May 2025 – Jan 2026 · Ref 256225</p>
            </div>
            <span className="font-display text-2xl font-semibold text-[#F3F5F8] tabular-nums shrink-0">
              9 mo
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.05, ease: EASE_OUT }}
            className="flex items-center justify-between gap-4 rounded-3xl border border-white/[0.08] bg-[#0F1117] px-7 py-6 lg:col-span-4"
          >
            <div>
              <p className="text-xs font-medium text-[#7C8799]">Education</p>
              <p className="mt-1 font-display text-lg font-semibold text-[#F3F5F8]">
                B.Tech Computer Science
              </p>
              <p className="mt-0.5 text-xs text-[#9CA6B8]">SITAM, Visakhapatnam · 2021 – 2025</p>
            </div>
            <span className="font-display text-2xl font-semibold text-[#F3F5F8] tabular-nums shrink-0">
              70%
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.1, ease: EASE_OUT }}
            className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-white/[0.08] bg-[#131722] px-7 py-6 sm:col-span-2 lg:col-span-4"
          >
            <div>
              <p className="text-xs font-medium text-[#9CA6B8]">Curriculum Vitae</p>
              <p className="mt-1 font-display text-lg font-semibold text-white">
                One-page PDF resume
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex min-h-[40px] items-center rounded-xl border border-white/[0.16] px-3.5 py-2 text-xs font-medium text-[#F3F5F8] whitespace-nowrap transition-colors duration-150 hover:bg-white/[0.08] cursor-pointer"
              >
                Preview
              </button>
              <a
                href={PROFILE.resumePdfSrc}
                download={PROFILE.resumeDownloadName}
                aria-label="Download resume PDF"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F3F5F8] text-[#07080B] transition-colors duration-150 hover:bg-white"
              >
                <Download className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      <div
        aria-label="Core technologies"
        className="mt-16 overflow-hidden border-y border-white/[0.07] bg-[#0B0D12] py-4"
      >
        <div className="animate-stack-marquee">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              aria-hidden={dup === 1 ? 'true' : undefined}
              className="flex items-center gap-7 px-3.5 font-mono text-xs text-[#8D98AA]"
            >
              {STACK_RIBBON_ITEMS.map((item) => (
                <span key={`${dup}-${item}`} className="inline-flex items-center gap-7 whitespace-nowrap">
                  <span>{item}</span>
                  <span className="text-white/20" aria-hidden="true">
                    /
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
