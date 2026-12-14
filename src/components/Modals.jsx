import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Download,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  CERTIFICATES,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolio';

function useModalEffects(isOpen, onClose) {
  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);
}

export function CertificateLightbox({ certificate, onClose, onChange }) {
  const [zoomed, setZoomed] = useState(false);

  useModalEffects(Boolean(certificate), onClose);

  useEffect(() => {
    setZoomed(false);
  }, [certificate?.id]);

  useEffect(() => {
    if (!certificate) return;
    const currentIndex = CERTIFICATES.findIndex((item) => item.id === certificate.id);
    const onKeyDown = (event) => {
      if (event.key === 'ArrowRight') {
        onChange(CERTIFICATES[(currentIndex + 1) % CERTIFICATES.length]);
      } else if (event.key === 'ArrowLeft') {
        onChange(
          CERTIFICATES[(currentIndex - 1 + CERTIFICATES.length) % CERTIFICATES.length]
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [certificate, onChange]);

  if (!certificate) return null;

  const currentIndex = CERTIFICATES.findIndex((item) => item.id === certificate.id);
  const goPrev = () =>
    onChange(CERTIFICATES[(currentIndex - 1 + CERTIFICATES.length) % CERTIFICATES.length]);
  const goNext = () =>
    onChange(CERTIFICATES[(currentIndex + 1) % CERTIFICATES.length]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/86 p-4 backdrop-blur-md sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-white/[0.12] bg-[#0F1117] shadow-2xl"
      >
        <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <p className="font-mono text-xs text-[#8D98AA] tabular-nums">
              {currentIndex + 1} / {CERTIFICATES.length} · {certificate.credentialId}
            </p>
            <h2
              id="certificate-modal-title"
              className="truncate font-display text-lg font-semibold text-[#F3F5F8]"
            >
              {certificate.title}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              aria-label={zoomed ? 'Fit certificate to view' : 'Zoom in on certificate'}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-white/[0.12] px-3 text-xs font-medium text-[#F3F5F8] whitespace-nowrap hover:bg-white/[0.06] cursor-pointer"
            >
              {zoomed ? (
                <>
                  <ZoomOut className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden sm:inline">Fit</span>
                </>
              ) : (
                <>
                  <ZoomIn className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden sm:inline">Zoom</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous certificate"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.12] text-[#F3F5F8] hover:bg-white/[0.06] cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next certificate"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.12] text-[#F3F5F8] hover:bg-white/[0.06] cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close certificate viewer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F3F5F8] text-[#07080B] hover:bg-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto bg-[#07080B] p-4 sm:p-6">
          <div className="mx-auto flex min-h-full items-center justify-center">
            <img
              src={certificate.imageSrc}
              alt={`${certificate.title} issued by ${certificate.issuer}`}
              referrerPolicy="no-referrer"
              className={`rounded-xl bg-white transition-transform duration-200 ${
                zoomed
                  ? 'w-[145%] max-w-none cursor-zoom-out'
                  : 'max-h-[58vh] w-auto max-w-full object-contain cursor-zoom-in'
              }`}
              onClick={() => setZoomed((z) => !z)}
            />
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 border-t border-white/[0.08] px-5 py-4 sm:flex-row sm:items-center sm:px-6">
          <div className="text-xs leading-relaxed text-[#A9B2C2]">
            <p className="font-medium text-[#F3F5F8]">
              {certificate.issuer} · {certificate.dateLabel}
              {certificate.grade ? ` · Grade ${certificate.grade}` : ''}
            </p>
            <p className="mt-0.5 text-[#8D98AA]">
              Signed by {certificate.signatory} · {certificate.topics.join(', ')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={certificate.driveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-white/[0.14] px-3.5 py-2 text-xs font-medium text-[#F3F5F8] whitespace-nowrap hover:border-white/30 hover:bg-white/[0.06]"
            >
              <span>Drive Copy</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href={certificate.imageSrc}
              download={certificate.downloadName}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap hover:bg-[#3B82F6]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectCaseStudyModal({ project, onClose, onChange }) {
  useModalEffects(Boolean(project), onClose);

  if (!project) return null;

  const otherProject = PROJECTS.find((item) => item.id !== project.id) ?? null;
  const hasRepoUrl = project.caseStudy.repoUrl.trim().length > 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 backdrop-blur-md sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-white/[0.12] bg-[#0F1117] shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] px-6 py-5 sm:px-8">
          <div>
            <p className="font-mono text-xs text-[#8D98AA]">
              <span className="tabular-nums text-[#60A5FA]">{project.number}</span>
              {' · '}
              {project.categoryLabel}
              {' · '}
              <span className="tabular-nums">{project.period}</span>
            </p>
            <h2
              id="case-study-title"
              className="mt-1.5 font-display text-2xl font-semibold tracking-[-0.025em] text-[#F3F5F8]"
            >
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.12] text-[#F3F5F8] hover:bg-white/[0.06] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-8 overflow-y-auto px-6 py-7 sm:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <h3 className="font-display text-sm font-semibold text-[#F3F5F8]">Overview</h3>
              <p className="mt-2 text-sm leading-[1.72] text-[#A9B2C2]">
                {project.caseStudy.overview}
              </p>
            </div>
            <div>
              <h3 className="font-display text-sm font-semibold text-[#F3F5F8]">Core Challenge</h3>
              <p className="mt-2 text-sm leading-[1.72] text-[#A9B2C2]">
                {project.caseStudy.challenge}
              </p>
            </div>
          </div>

          <div className="border-t border-white/[0.08] pt-7">
            <h3 className="font-display text-base font-semibold text-[#F3F5F8]">
              Implementation Architecture
            </h3>
            <ol className="mt-4 divide-y divide-white/[0.06]">
              {project.caseStudy.implementation.map((stage) => (
                <li
                  key={stage.step}
                  className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-[3rem_1fr]"
                >
                  <span className="pt-0.5 font-mono text-xs font-medium text-[#60A5FA] tabular-nums">
                    {stage.step}
                  </span>
                  <div>
                    <h4 className="font-display text-sm font-semibold text-[#F3F5F8]">
                      {stage.title}
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-[#A9B2C2]">{stage.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="border-t border-white/[0.08] pt-7">
            <h3 className="font-display text-base font-semibold text-[#F3F5F8]">
              {project.caseStudy.componentsTitle}
            </h3>
            <dl className="mt-4 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2">
              {project.caseStudy.components.map((component) => (
                <div key={component.name} className="bg-[#131620] p-4">
                  <dt className="font-display text-sm font-semibold text-[#F3F5F8]">
                    {component.name}
                  </dt>
                  <dd className="mt-1 text-xs leading-relaxed text-[#A9B2C2]">
                    {component.description}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="border-t border-white/[0.08] pt-5">
            <p className="font-mono text-xs text-[#8D98AA]">
              Technologies: {project.stack.join(' / ')}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] px-6 py-4 sm:px-8">
          {otherProject ? (
            <button
              type="button"
              onClick={() => onChange(otherProject)}
              className="text-sm font-medium text-[#A9B2C2] transition-colors hover:text-[#F3F5F8] cursor-pointer"
            >
              Next: {otherProject.title}
            </button>
          ) : (
            <span />
          )}

          {hasRepoUrl ? (
            <a
              href={project.caseStudy.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#F3F5F8] px-4 py-2 text-sm font-semibold text-[#07080B] whitespace-nowrap hover:bg-white"
            >
              <span>GitHub Repository</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : (
            <span className="text-sm text-[#7C8799] whitespace-nowrap">
              GitHub link · Coming soon
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export function ResumeModal({ isOpen, onClose }) {
  const [view, setView] = useState('pdf');

  useModalEffects(isOpen, onClose);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/84 p-4 backdrop-blur-md sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/[0.12] bg-[#0F1117] shadow-2xl"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <h2
              id="resume-modal-title"
              className="truncate font-display text-lg font-semibold text-[#F3F5F8]"
            >
              {PROFILE.fullName} — Resume
            </h2>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <div
              role="tablist"
              aria-label="Resume view format"
              className="inline-flex rounded-xl border border-white/[0.08] bg-[#090B0F] p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={view === 'pdf'}
                onClick={() => setView('pdf')}
                className={`min-h-[32px] rounded-lg px-3 py-1 text-xs font-medium whitespace-nowrap cursor-pointer ${
                  view === 'pdf'
                    ? 'bg-[#F3F5F8] text-[#07080B]'
                    : 'text-[#A9B2C2] hover:text-white'
                }`}
              >
                PDF File
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={view === 'summary'}
                onClick={() => setView('summary')}
                className={`min-h-[32px] rounded-lg px-3 py-1 text-xs font-medium whitespace-nowrap cursor-pointer ${
                  view === 'summary'
                    ? 'bg-[#F3F5F8] text-[#07080B]'
                    : 'text-[#A9B2C2] hover:text-white'
                }`}
              >
                Text View
              </button>
            </div>

            <a
              href={PROFILE.resumePdfSrc}
              download={PROFILE.resumeDownloadName}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap hover:bg-[#3B82F6]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume viewer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.12] text-[#F3F5F8] hover:bg-white/[0.06] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {view === 'pdf' ? (
          <div className="flex flex-1 flex-col bg-[#07080B]">
            <iframe
              src={PROFILE.resumePdfSrc}
              title="Pentakota Siva Sai Sumanth Resume PDF"
              className="h-full w-full flex-1 border-0 bg-white"
            />
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] bg-[#0F1117] px-5 py-2.5 text-xs text-[#8D98AA]">
              <span>If the embedded PDF does not display on your device, switch to Text View or download directly.</span>
              <button
                type="button"
                onClick={() => setView('summary')}
                className="font-medium text-[#60A5FA] hover:text-[#93C5FD] whitespace-nowrap cursor-pointer"
              >
                Open Text View
              </button>
            </div>
          </div>
        ) : (
          <div className="flex-1 space-y-7 overflow-y-auto px-6 py-7 text-sm text-[#B6BFCF] sm:px-10">
            <div className="border-b border-white/[0.08] pb-5">
              <h3 className="font-display text-2xl font-semibold text-[#F3F5F8]">
                {PROFILE.fullName}
              </h3>
              <p className="mt-1.5 text-xs text-[#8D98AA]">
                {PROFILE.email} · {PROFILE.phoneDisplay} · {PROFILE.location}
              </p>
              <p className="mt-4 leading-[1.72]">{PROFILE.summary}</p>
            </div>

            <div>
              <h4 className="font-display text-base font-semibold text-[#F3F5F8]">
                Technical Skills
              </h4>
              <dl className="mt-3 space-y-2">
                {SKILL_GROUPS.map((group) => (
                  <div key={group.id} className="leading-relaxed">
                    <dt className="inline font-semibold text-[#F3F5F8]">{group.category}: </dt>
                    <dd className="inline">{group.items.join(', ')}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <h4 className="font-display text-base font-semibold text-[#F3F5F8]">
                Internships &amp; Training
              </h4>
              <div className="mt-3 space-y-4">
                {EXPERIENCES.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-semibold text-[#F3F5F8]">
                        {exp.role} — {exp.organization}
                      </p>
                      <span className="font-mono text-xs text-[#8D98AA] tabular-nums">
                        {exp.period}
                      </span>
                    </div>
                    <ul className="mt-1.5 list-disc space-y-1 pl-5">
                      {exp.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-display text-base font-semibold text-[#F3F5F8]">Projects</h4>
              <div className="mt-3 space-y-4">
                {PROJECTS.map((proj) => (
                  <div key={proj.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-semibold text-[#F3F5F8]">{proj.title}</p>
                      <span className="font-mono text-xs text-[#8D98AA] tabular-nums">
                        {proj.period}
                      </span>
                    </div>
                    <p className="mt-0.5 font-mono text-xs text-[#8D98AA]">
                      {proj.stack.join(' / ')}
                    </p>
                    <ul className="mt-1.5 list-disc space-y-1 pl-5">
                      {proj.highlights.map((hl) => (
                        <li key={hl}>{hl}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-display text-base font-semibold text-[#F3F5F8]">Education</h4>
              <div className="mt-3 space-y-2.5">
                {EDUCATION.map((edu) => (
                  <div
                    key={edu.degree}
                    className="flex flex-wrap items-baseline justify-between gap-2"
                  >
                    <p>
                      <span className="font-semibold text-[#F3F5F8]">{edu.institution}</span> —{' '}
                      {edu.degree} ({edu.scoreLabel})
                    </p>
                    <span className="font-mono text-xs text-[#8D98AA] tabular-nums">
                      {edu.period}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
