import { FileBadge2, Maximize2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { CERTIFICATES } from '../data/portfolio';

const EASE_OUT = [0.16, 1, 0.3, 1];

export function CredentialsSection({ onSelectCertificate }) {
  const [failedImages, setFailedImages] = useState({});

  return (
    <section id="credentials" className="py-24 sm:py-28">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="font-mono text-xs text-[#60A5FA]">04. Credentials</p>
            <h2 className="mt-2.5 font-display text-3xl font-semibold tracking-[-0.03em] text-[#F3F5F8] sm:text-4xl">
              Verified Certificates
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#9CA6B8]">
              Original internship and course certificates. Click any document to open the fullscreen viewer with zoom and download.
            </p>
          </div>
          <p className="font-mono text-xs text-[#8D98AA] tabular-nums">
            {CERTIFICATES.length} verified records
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CERTIFICATES.map((cert, index) => {
            const hasFailed = Boolean(failedImages[cert.id]);
            return (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.42, delay: index * 0.06, ease: EASE_OUT }}
                className="group flex flex-col overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0F1117] p-4 transition-colors duration-200 hover:border-[#3B82F6]/45"
              >
                <button
                  type="button"
                  onClick={() => onSelectCertificate(cert)}
                  aria-label={`Inspect ${cert.title} certificate from ${cert.issuer}`}
                  className="relative aspect-[1.41/1] w-full overflow-hidden rounded-2xl bg-[#181C26] p-2.5 text-left cursor-pointer"
                >
                  {!hasFailed ? (
                    <div className="h-full w-full overflow-hidden rounded-xl bg-white">
                      <img
                        src={cert.imageSrc}
                        alt={`${cert.title} issued by ${cert.issuer} to Pentakota Siva Sai Sumanth`}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [cert.id]: true }))
                        }
                        className="h-full w-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center rounded-xl bg-[#12151D] p-6 text-center">
                      <FileBadge2 className="h-8 w-8 text-[#60A5FA]" aria-hidden="true" />
                      <p className="mt-3 text-sm font-medium text-[#F3F5F8]">{cert.issuer}</p>
                      <p className="mt-1 font-mono text-xs text-[#8D98AA]">{cert.credentialId}</p>
                    </div>
                  )}

                  <span
                    aria-hidden="true"
                    className="absolute right-4 bottom-4 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#07080B]/85 text-white opacity-0 backdrop-blur-xs transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                  </span>
                </button>

                <div className="flex flex-1 flex-col justify-between px-2 pt-5 pb-2">
                  <div>
                    <p className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[11px] text-[#8D98AA]">
                      <span>{cert.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{cert.dateLabel}</span>
                      {cert.grade && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#60A5FA]">Grade {cert.grade}</span>
                        </>
                      )}
                    </p>

                    <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-[#F3F5F8]">
                      <button
                        type="button"
                        onClick={() => onSelectCertificate(cert)}
                        className="text-left transition-colors duration-150 hover:text-[#60A5FA] cursor-pointer"
                      >
                        {cert.title}
                      </button>
                    </h3>

                    <p className="mt-1 text-sm text-[#9CA6B8]">{cert.issuer}</p>
                  </div>

                  <p className="mt-4 border-t border-white/[0.07] pt-3 font-mono text-xs text-[#7C8799]">
                    {cert.credentialId}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
