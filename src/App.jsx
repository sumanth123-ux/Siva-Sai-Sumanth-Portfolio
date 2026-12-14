import { MotionConfig } from 'motion/react';
import { useCallback, useEffect, useState } from 'react';
import { ContactFooter } from './components/ContactFooter';
import { CredentialsSection } from './components/CredentialsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Hero } from './components/Hero';
import {
  CertificateLightbox,
  ProjectCaseStudyModal,
  ResumeModal,
} from './components/Modals';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { CERTIFICATES, NAV_LINKS } from './data/portfolio';

export default function App() {
  const [activeSection, setActiveSection] = useState('');
  const [activeCertificate, setActiveCertificate] = useState(null);
  const [activeProject, setActiveProject] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    const ids = NAV_LINKS.map((link) => link.href.slice(1));
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el) => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));

    const handleTopReset = () => {
      if (window.scrollY < 140) setActiveSection('');
    };
    window.addEventListener('scroll', handleTopReset, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleTopReset);
    };
  }, []);

  const handleOpenCertificateById = useCallback((certificateId) => {
    const found = CERTIFICATES.find((item) => item.id === certificateId);
    if (found) setActiveCertificate(found);
  }, []);

  const handleCloseCertificate = useCallback(() => setActiveCertificate(null), []);
  const handleCloseProject = useCallback(() => setActiveProject(null), []);
  const handleCloseResume = useCallback(() => setResumeOpen(false), []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#07080B] text-[#F3F5F8]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-xl focus:bg-[#2563EB] focus:px-4 focus:py-2 text-sm font-medium text-white"
        >
          Skip to content
        </a>

        <Navbar activeSection={activeSection} onOpenResume={() => setResumeOpen(true)} />

        <main id="main-content">
          <Hero onOpenResume={() => setResumeOpen(true)} />
          <ProjectsSection onSelectProject={setActiveProject} />
          <SkillsSection />
          <ExperienceSection onOpenCertificateById={handleOpenCertificateById} />
          <CredentialsSection onSelectCertificate={setActiveCertificate} />
        </main>

        <ContactFooter onOpenResume={() => setResumeOpen(true)} />

        <CertificateLightbox
          certificate={activeCertificate}
          onClose={handleCloseCertificate}
          onChange={setActiveCertificate}
        />

        <ProjectCaseStudyModal
          project={activeProject}
          onClose={handleCloseProject}
          onChange={setActiveProject}
        />

        <ResumeModal isOpen={resumeOpen} onClose={handleCloseResume} />
      </div>
    </MotionConfig>
  );
}

