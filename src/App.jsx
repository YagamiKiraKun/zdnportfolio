import {
  ArrowUp,
  Award,
  Briefcase,
  Check,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Maximize2,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import AwardsSection from './components/AwardsSection';
import EducationSection from './components/EducationSection';
import Modal from './components/Modal';
import Navbar from './components/Navbar';
import SkillsSection from './components/SkillsSection';
import SummarySection from './components/SummarySection';
import WorkSection from './components/WorkSection';
import {
  AWARDS_DATA,
  EDUCATION_DATA,
  PROFILE_DATA,
  SKILLS_DATA,
  WORK_DATA,
} from './data/portfolioData';

export default function App() {
  const [activeSection, setActiveSection] = useState('work');
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const [selectedSkill, setSelectedSkill] = useState(null);
  const [skillCertIndex, setSkillCertIndex] = useState(0);
  const [selectedWork, setSelectedWork] = useState(null);
  const [workCertIndex, setWorkCertIndex] = useState(0);
  const [selectedAward, setSelectedAward] = useState(null);
  const [awardCertIndex, setAwardCertIndex] = useState(0);
  const [previewPhotoOpen, setPreviewPhotoOpen] = useState(false);
  const [zoomedImage, setZoomedImage] = useState(null);

  useEffect(() => {
    const sectionIds = ['summary', 'skills', 'work', 'education', 'awards'];

    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 12);
      setShowBackToTop(y > 380);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(y / docHeight, 1) : 0);

      const scrollPos = y + 140;
      for (let i = sectionIds.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll('.section-block');
    if (!('IntersectionObserver' in window)) {
      sections.forEach((sec) => sec.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!zoomedImage) return;
    const handleEsc = (e) => {
      if (e.key === 'Escape') setZoomedImage(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [zoomedImage]);

  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage('');
    }, 2400);
  };

  const handleCopyEmail = async (email) => {
    try {
      await navigator.clipboard.writeText(email);
      showToast(`Email disalin: ${email}`);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  const openSkillModal = (skill) => {
    setSkillCertIndex(0);
    setSelectedSkill(skill);
  };

  const openWorkModal = (work) => {
    setWorkCertIndex(0);
    setSelectedWork(work);
  };

  const openAwardModal = (award) => {
    setAwardCertIndex(0);
    setSelectedAward(award);
  };

  return (
    <div className="portfolio-shell">
      <Navbar
        brandName={PROFILE_DATA.brandName}
        navItems={PROFILE_DATA.navItems}
        activeSection={activeSection}
        isScrolled={isScrolled}
        scrollProgress={scrollProgress}
      />

      <main className="main-content">
        <SummarySection
          profile={PROFILE_DATA}
          onCopyEmail={handleCopyEmail}
          onPreviewPhoto={() => setPreviewPhotoOpen(true)}
        />

        <SkillsSection
          skills={SKILLS_DATA}
          onSelectSkill={openSkillModal}
        />

        <WorkSection
          works={WORK_DATA}
          onSelectWork={openWorkModal}
        />

        <div className="bottom-split-grid">
          <EducationSection
            education={EDUCATION_DATA}
            onPreviewThesis={(src) =>
              setZoomedImage({
                src,
                title: 'Cover Skripsi S1 Teknik Informatika (CGAN)',
                subtitle: 'Universitas Sriwijaya • 2026',
              })
            }
          />

          <AwardsSection
            awards={AWARDS_DATA}
            onSelectAward={openAwardModal}
          />
        </div>
      </main>

      <Modal
        isOpen={previewPhotoOpen}
        onClose={() => setPreviewPhotoOpen(false)}
        title="Foto Profil"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', paddingTop: '8px' }}>
          <img
            src={PROFILE_DATA.photo}
            alt={PROFILE_DATA.brandName}
            style={{
              width: '100%',
              maxHeight: '380px',
              objectFit: 'contain',
              borderRadius: '16px',
              backgroundColor: '#f6f6f7',
            }}
          />
          <div>
            <h3 className="font-display" style={{ fontSize: '16px', marginBottom: '4px' }}>
              {PROFILE_DATA.brandName}
            </h3>
            <p style={{ fontSize: '12px', color: '#555555' }}>
              Full-Stack Developer & AI Engineer • {PROFILE_DATA.email}
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {PROFILE_DATA.socials?.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
                style={{ flex: '1 1 120px', justifyContent: 'center', padding: '8px 12px' }}
              >
                {social.id === 'linkedin' ? <Linkedin size={14} /> : <Instagram size={14} />}
                <span>{social.label}</span>
              </a>
            ))}
            <a
              href={`mailto:${PROFILE_DATA.email}`}
              className="email-pill"
              style={{ flex: '1 1 100%', justifyContent: 'center', textDecoration: 'none' }}
            >
              <Mail size={14} />
              <span>Hubungi via Email</span>
            </a>
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={Boolean(selectedSkill)}
        onClose={() => setSelectedSkill(null)}
        title={selectedSkill?.title || 'Skill Credential'}
      >
        {selectedSkill && (() => {
          const certs = selectedSkill.credential.certificates || [];
          const activeCert = certs[skillCertIndex] || certs[0];

          return (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', paddingRight: '32px' }}>
                <div
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '12px',
                    backgroundColor: '#1f1f1f',
                    color: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <ShieldCheck size={18} />
                </div>
                <div>
                  <h3 className="font-display" style={{ fontSize: '16px' }}>
                    {selectedSkill.title}
                  </h3>
                  <p style={{ fontSize: '11.5px', color: '#555555' }}>
                    {selectedSkill.credential.issuer} • {selectedSkill.credential.year}
                  </p>
                </div>
              </div>

              {certs.length > 0 && activeCert && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {certs.length > 1 && (
                    <div className="cert-tabs" role="tablist" aria-label="Pilih Sertifikat Skill">
                      {certs.map((cert, index) => (
                        <button
                          key={cert.id}
                          type="button"
                          role="tab"
                          aria-selected={skillCertIndex === index}
                          className={`cert-tab-btn ${skillCertIndex === index ? 'is-active' : ''}`}
                          onClick={() => setSkillCertIndex(index)}
                        >
                          {cert.label}
                        </button>
                      ))}
                    </div>
                  )}

                  <div
                    className="cert-preview-box is-zoomable"
                    onClick={() =>
                      setZoomedImage({
                        src: activeCert.image,
                        title: activeCert.title,
                        subtitle: `${activeCert.issuer} • ${activeCert.date}`,
                      })
                    }
                    title="Klik untuk memperbesar"
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) =>
                      e.key === 'Enter' &&
                      setZoomedImage({
                        src: activeCert.image,
                        title: activeCert.title,
                        subtitle: `${activeCert.issuer} • ${activeCert.date}`,
                      })
                    }
                  >
                    <img
                      src={activeCert.image}
                      alt={activeCert.title}
                      className="cert-preview-img"
                    />
                    <span className="cert-zoom-hint">
                      <Maximize2 size={12} />
                      <span>Perbesar</span>
                    </span>
                  </div>

                  <div className="cert-meta-bar">
                    <p className="font-display" style={{ fontSize: '12.5px', color: '#111111' }}>
                      {activeCert.title}
                    </p>
                    <p style={{ fontSize: '11px', color: '#555555', marginTop: '2px' }}>
                      {activeCert.issuer} • {activeCert.date}
                    </p>
                    {activeCert.credentialId && (
                      <p style={{ fontSize: '10.5px', color: '#71717a', marginTop: '2px' }}>
                        ID: {activeCert.credentialId}
                      </p>
                    )}
                  </div>
                </div>
              )}

              <div
                style={{
                  backgroundColor: '#f6f6f7',
                  borderRadius: '14px',
                  padding: '12px 14px',
                  fontSize: '12px',
                  color: '#222222',
                  lineHeight: 1.55,
                }}
              >
                {selectedSkill.credential.summary}
              </div>

              <div>
                <p className="font-display" style={{ fontSize: '12.5px', marginBottom: '8px' }}>
                  Kompetensi Utama
                </p>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {selectedSkill.credential.highlights.map((item) => (
                    <li
                      key={item}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '8px',
                        fontSize: '12px',
                        color: '#333333',
                      }}
                    >
                      <Check size={14} style={{ marginTop: '3px', flexShrink: 0, color: '#16a34a' }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })()}
      </Modal>

      <Modal
        isOpen={Boolean(selectedWork)}
        onClose={() => setSelectedWork(null)}
        title={selectedWork?.organization || 'Work Detail'}
      >
        {selectedWork && (() => {
          const certs = selectedWork.certificates || [];
          const activeCert = certs[workCertIndex] || certs[0];

          return (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div
                style={{
                  backgroundColor: selectedWork.bgColor,
                  borderRadius: '16px',
                  padding: '14px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  paddingRight: '38px',
                }}
              >
                <img
                  src={selectedWork.logo}
                  alt={selectedWork.organization}
                  style={{
                    width: '44px',
                    height: '44px',
                    objectFit: selectedWork.logoVariant === 'cover' ? 'cover' : 'contain',
                    borderRadius: '10px',
                    backgroundColor: '#ffffff',
                    padding: selectedWork.logoVariant === 'cover' ? '0' : '4px',
                    flexShrink: 0,
                  }}
                />

                <div>
                  <p style={{ fontSize: '11.5px', color: '#27272a' }}>
                    {selectedWork.organization}
                  </p>
                  <h3 className="font-display" style={{ fontSize: '15px', color: '#111111' }}>
                    {selectedWork.role}
                  </h3>
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', fontSize: '11.5px', color: '#555555' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                  <Briefcase size={13} />
                  {selectedWork.period}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                  <MapPin size={13} />
                  {selectedWork.location}
                </span>
              </div>

              <p style={{ fontSize: '12.5px', lineHeight: 1.6, color: '#27272a' }}>
                {selectedWork.description}
              </p>

              {certs.length > 0 && activeCert && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <p className="font-display" style={{ fontSize: '12.5px' }}>
                    Bukti Sertifikat
                  </p>

                  {certs.length > 1 && (
                    <div className="cert-tabs">
                      {certs.map((cert, index) => (
                        <button
                          key={cert.id}
                          type="button"
                          className={`cert-tab-btn ${workCertIndex === index ? 'is-active' : ''}`}
                          onClick={() => setWorkCertIndex(index)}
                        >
                          {cert.label}
                        </button>
                      ))}
                    </div>
                  )}

                  <div
                    className="cert-preview-box is-zoomable"
                    onClick={() =>
                      setZoomedImage({
                        src: activeCert.image,
                        title: activeCert.title,
                        subtitle: `${activeCert.issuer} • ${activeCert.credentialId}`,
                      })
                    }
                    title="Klik untuk memperbesar"
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) =>
                      e.key === 'Enter' &&
                      setZoomedImage({
                        src: activeCert.image,
                        title: activeCert.title,
                        subtitle: `${activeCert.issuer} • ${activeCert.credentialId}`,
                      })
                    }
                  >
                    <img
                      src={activeCert.image}
                      alt={activeCert.title}
                      className="cert-preview-img"
                    />
                    <span className="cert-zoom-hint">
                      <Maximize2 size={12} />
                      <span>Perbesar</span>
                    </span>
                  </div>

                  <div className="cert-meta-bar">
                    <p className="font-display" style={{ fontSize: '12px', color: '#111111' }}>
                      {activeCert.title}
                    </p>
                    <p style={{ fontSize: '10.8px', color: '#71717a', marginTop: '2px' }}>
                      No: {activeCert.credentialId} • {activeCert.date}
                    </p>
                  </div>
                </div>
              )}

              <div>
                <p className="font-display" style={{ fontSize: '12.5px', marginBottom: '6px' }}>
                  Tanggung Jawab Utama
                </p>
                <ul style={{ paddingLeft: '16px', display: 'flex', flexDirection: 'column', gap: '5px', fontSize: '12px', color: '#3f3f46' }}>
                  {selectedWork.responsibilities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', paddingTop: '4px' }}>
                {selectedWork.techStack.map((tech) => (
                  <span
                    key={tech}
                    style={{
                      backgroundColor: '#f6f6f7',
                      color: '#111111',
                      fontSize: '11px',
                      fontWeight: 500,
                      padding: '4px 10px',
                      borderRadius: '999px',
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          );
        })()}
      </Modal>

      <Modal
        isOpen={Boolean(selectedAward)}
        onClose={() => setSelectedAward(null)}
        title={selectedAward?.title || 'Award Certificate'}
      >
        {selectedAward && (() => {
          const certs = selectedAward.certificates || [];
          const activeCert = certs[awardCertIndex] || certs[0];

          return (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', paddingTop: '6px' }}>
              {certs.length > 1 && (
                <div className="cert-tabs" role="tablist" aria-label="Pilih Piagam Penghargaan">
                  {certs.map((cert, index) => (
                    <button
                      key={cert.id}
                      type="button"
                      role="tab"
                      aria-selected={awardCertIndex === index}
                      className={`cert-tab-btn ${awardCertIndex === index ? 'is-active' : ''}`}
                      onClick={() => setAwardCertIndex(index)}
                    >
                      {cert.label}
                    </button>
                  ))}
                </div>
              )}

              {activeCert && (
                <div
                  className="cert-preview-box is-zoomable"
                  onClick={() =>
                    setZoomedImage({
                      src: activeCert.image,
                      title: `${selectedAward.title} (${activeCert.label})`,
                      subtitle: `No. Piagam: ${activeCert.credentialId}`,
                    })
                  }
                  title="Klik untuk memperbesar"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) =>
                    e.key === 'Enter' &&
                    setZoomedImage({
                      src: activeCert.image,
                      title: `${selectedAward.title} (${activeCert.label})`,
                      subtitle: `No. Piagam: ${activeCert.credentialId}`,
                    })
                  }
                >
                  <img
                    src={activeCert.image}
                    alt={`${selectedAward.title} - ${activeCert.label}`}
                    className="cert-preview-img"
                  />
                  <span className="cert-zoom-hint">
                    <Maximize2 size={12} />
                    <span>Perbesar</span>
                  </span>
                </div>
              )}

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                <div
                  style={{
                    width: '34px',
                    height: '34px',
                    borderRadius: '10px',
                    backgroundColor: selectedAward.bgColor,
                    color: selectedAward.variant === 'silver' ? '#ffffff' : '#111111',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Award size={18} />
                </div>
                <div>
                  <h3 className="font-display" style={{ fontSize: '14.5px', lineHeight: 1.35 }}>
                    {selectedAward.title}
                  </h3>
                  <p style={{ fontSize: '11.5px', color: '#555555', marginTop: '2px' }}>
                    {selectedAward.issuer}
                  </p>
                  {activeCert?.credentialId && (
                    <p style={{ fontSize: '10.5px', color: '#71717a', marginTop: '2px' }}>
                      No. Piagam ({activeCert.label}): {activeCert.credentialId}
                    </p>
                  )}
                </div>
              </div>

              <p style={{ fontSize: '12px', lineHeight: 1.55, color: '#333333' }}>
                {selectedAward.description}
              </p>

              <div className="award-pills-row">
                {selectedAward.badges.map((badge) => (
                  <span
                    key={badge}
                    className="award-pill"
                    style={{ backgroundColor: '#f6f6f7' }}
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          );
        })()}
      </Modal>

      {zoomedImage && (
        <div
          className="zoom-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={zoomedImage.title}
          onClick={() => setZoomedImage(null)}
        >
          <button
            type="button"
            className="zoom-close-btn"
            onClick={() => setZoomedImage(null)}
            aria-label="Tutup zoom"
          >
            <X size={18} />
          </button>

          <div className="zoom-content" onClick={(e) => e.stopPropagation()}>
            <img
              src={zoomedImage.src}
              alt={zoomedImage.title}
              className="zoom-img"
            />
            <div className="zoom-caption">
              <p className="font-display">{zoomedImage.title}</p>
              {zoomedImage.subtitle && <span>{zoomedImage.subtitle}</span>}
            </div>
          </div>
        </div>
      )}

      {showBackToTop && (
        <button
          type="button"
          className="back-to-top-btn"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Kembali ke atas"
          title="Kembali ke atas"
        >
          <ArrowUp size={16} />
        </button>
      )}

      {toastMessage && (
        <div className="toast-banner" role="status">
          <Check size={14} color="#bceac8" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
