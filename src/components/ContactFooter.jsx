import { ArrowUpRight, Check, Copy, Download, Mail } from 'lucide-react';
import { useState } from 'react';
import { PROFILE } from '../data/portfolio';

export function ContactFooter({ onOpenResume }) {
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [role, setRole] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState(null);
  const [statusNote, setStatusNote] = useState(null);
  const [copiedField, setCopiedField] = useState(null);

  const copyValue = async (text, field) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2400);
      return true;
    } catch {
      return false;
    }
  };

  const buildDraftBody = () => {
    return [
      'Hi Siva Sai Sumanth,',
      '',
      message.trim(),
      '',
      '—',
      `From: ${name.trim()}`,
      `Email: ${senderEmail.trim()}`,
      role.trim() ? `Role / Company: ${role.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const validateForm = () => {
    if (!name.trim()) {
      setError('Please enter your name.');
      return false;
    }
    if (!senderEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail.trim())) {
      setError('Please enter a valid email address.');
      return false;
    }
    if (message.trim().length < 10) {
      setError('Please add a brief message (at least 10 characters).');
      return false;
    }
    setError(null);
    return true;
  };

  const handleOpenMailClient = (event) => {
    event.preventDefault();
    if (!validateForm()) return;

    const subject = role.trim()
      ? `Opportunity: ${role.trim()} — ${name.trim()}`
      : `Portfolio Inquiry from ${name.trim()}`;
    const body = buildDraftBody();
    window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatusNote('Email draft prepared in your default mail client.');
  };

  const handleCopyDraft = async () => {
    if (!validateForm()) return;
    const ok = await copyValue(buildDraftBody(), 'draft');
    setStatusNote(
      ok
        ? `Message copied. Send it directly to ${PROFILE.email}.`
        : `Clipboard unavailable — please email ${PROFILE.email} directly.`
    );
  };

  return (
    <>
      <section id="contact" className="pt-20 pb-24 sm:pt-24 sm:pb-28">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="flex flex-col justify-between rounded-3xl border border-white/[0.08] bg-[#0F1117] bento-grid-bg p-7 sm:p-11 lg:col-span-6">
              <div>
                <p className="font-mono text-xs text-[#60A5FA]">05. Contact</p>
                <h2 className="mt-2.5 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#F3F5F8] sm:text-4xl">
                  Let’s build something reliable together.
                </h2>
                <p className="mt-4 max-w-[44ch] text-[15px] leading-[1.72] text-[#A9B2C2]">
                  Available for entry-level {PROFILE.targetRoles.join(', ')} positions. Reach out for interviews or project walkthroughs.
                </p>

                <dl className="mt-9 divide-y divide-white/[0.08] border-y border-white/[0.08] text-sm">
                  <div className="flex items-center justify-between gap-4 py-4">
                    <div className="min-w-0">
                      <dt className="text-xs text-[#7C8799]">Email</dt>
                      <dd className="mt-0.5 truncate font-medium text-[#F3F5F8]">
                        <a href={`mailto:${PROFILE.email}`} className="hover:text-[#60A5FA]">
                          {PROFILE.email}
                        </a>
                      </dd>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyValue(PROFILE.email, 'email')}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/[0.12] bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-[#F3F5F8] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-white/30 hover:bg-white/[0.07] cursor-pointer"
                    >
                      {copiedField === 'email' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-[#8D98AA]" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-4 py-4">
                    <div className="min-w-0">
                      <dt className="text-xs text-[#7C8799]">Phone</dt>
                      <dd className="mt-0.5 font-mono font-medium text-[#F3F5F8] tabular-nums">
                        <a href={PROFILE.phoneHref} className="hover:text-[#60A5FA]">
                          {PROFILE.phoneDisplay}
                        </a>
                      </dd>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyValue(PROFILE.phoneDisplay, 'phone')}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/[0.12] bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-[#F3F5F8] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-white/30 hover:bg-white/[0.07] cursor-pointer"
                    >
                      {copiedField === 'phone' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-[#8D98AA]" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="py-4">
                    <dt className="text-xs text-[#7C8799]">Location</dt>
                    <dd className="mt-0.5 font-medium text-[#F3F5F8]">{PROFILE.location}, India</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <a
                  href={PROFILE.resumePdfSrc}
                  download={PROFILE.resumeDownloadName}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#3B82F6]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1 text-sm font-medium text-[#E5E9F0] whitespace-nowrap shrink-0 hover:text-[#60A5FA]"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-4 w-4 text-[#7C8799]" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1 text-sm font-medium text-[#E5E9F0] whitespace-nowrap shrink-0 hover:text-[#60A5FA]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-4 w-4 text-[#7C8799]" aria-hidden="true" />
                </a>
              </div>
            </div>

            <form
              onSubmit={handleOpenMailClient}
              noValidate
              className="flex flex-col justify-between rounded-3xl border border-white/[0.08] bg-[#0F1117] p-7 sm:p-11 lg:col-span-6"
            >
              <div>
                <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#F3F5F8]">
                  Send a Message
                </h3>
                <p className="mt-1.5 text-sm text-[#8D98AA]">
                  Draft a note directly into your email app or copy it to your clipboard.
                </p>

                <div className="mt-7 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-medium text-[#A9B2C2]">
                        Your name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Recruiter or hiring manager"
                        className="mt-1.5 h-11 w-full rounded-xl border border-white/[0.1] bg-[#090B0F] px-3.5 text-sm text-[#F3F5F8] placeholder:text-[#636E80] transition-colors focus:border-[#3B82F6] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-medium text-[#A9B2C2]">
                        Work email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="mt-1.5 h-11 w-full rounded-xl border border-white/[0.1] bg-[#090B0F] px-3.5 text-sm text-[#F3F5F8] placeholder:text-[#636E80] transition-colors focus:border-[#3B82F6] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-role" className="block text-xs font-medium text-[#A9B2C2]">
                      Role or company (optional)
                    </label>
                    <input
                      id="contact-role"
                      type="text"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      placeholder="Junior Java Developer · Company name"
                      className="mt-1.5 h-11 w-full rounded-xl border border-white/[0.1] bg-[#090B0F] px-3.5 text-sm text-[#F3F5F8] placeholder:text-[#636E80] transition-colors focus:border-[#3B82F6] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-medium text-[#A9B2C2]">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share role details, interview availability, or questions about a project."
                      className="mt-1.5 w-full resize-none rounded-xl border border-white/[0.1] bg-[#090B0F] px-3.5 py-2.5 text-sm leading-relaxed text-[#F3F5F8] placeholder:text-[#636E80] transition-colors focus:border-[#3B82F6] focus:outline-none"
                    />
                  </div>
                </div>

                {error && (
                  <p role="alert" className="mt-3 text-xs font-medium text-[#FCA5A5]">
                    {error}
                  </p>
                )}

                {statusNote && !error && (
                  <p role="status" className="mt-3 text-xs font-medium text-[#93C5FD]">
                    {statusNote}
                  </p>
                )}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#F3F5F8] px-5 py-2.5 text-sm font-semibold text-[#07080B] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-white cursor-pointer"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Compose Email</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyDraft}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-white/[0.14] px-4 py-2.5 text-sm font-medium text-[#F3F5F8] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-white/30 hover:bg-white/[0.06] cursor-pointer"
                >
                  {copiedField === 'draft' ? (
                    <>
                      <Check className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                      <span>Message Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[#8D98AA]" aria-hidden="true" />
                      <span>Copy Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/[0.08] py-8">
        <div className="mx-auto flex max-w-[1220px] flex-col items-start justify-between gap-4 px-5 text-[13px] text-[#7C8799] sm:flex-row sm:items-center sm:px-8 lg:px-10">
          <p>© 2026 {PROFILE.fullName}</p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a href="#about" className="transition-colors hover:text-[#F3F5F8] whitespace-nowrap">
              About
            </a>
            <a href="#projects" className="transition-colors hover:text-[#F3F5F8] whitespace-nowrap">
              Projects
            </a>
            <a href="#skills" className="transition-colors hover:text-[#F3F5F8] whitespace-nowrap">
              Skills
            </a>
            <a href="#experience" className="transition-colors hover:text-[#F3F5F8] whitespace-nowrap">
              Experience
            </a>
            <a href="#credentials" className="transition-colors hover:text-[#F3F5F8] whitespace-nowrap">
              Certificates
            </a>
            <button
              type="button"
              onClick={onOpenResume}
              className="transition-colors hover:text-[#F3F5F8] whitespace-nowrap cursor-pointer"
            >
              Resume
            </button>
            <a href="#top" className="font-medium text-[#F3F5F8] hover:text-[#60A5FA] whitespace-nowrap">
              Back to top
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
