import { Check, Copy, Instagram, Linkedin } from 'lucide-react';
import { useState } from 'react';

export default function SummarySection({ profile, onCopyEmail, onPreviewPhoto }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await onCopyEmail(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const renderSocialIcon = (id) => {
    if (id === 'linkedin') return <Linkedin size={13} />;
    if (id === 'instagram') return <Instagram size={13} />;
    return null;
  };

  return (
    <section id="summary" className="section-block">
      <div className="summary-card">
        <h1 className="summary-card-title">Summary</h1>

        <div className="summary-grid">
          <div
            className="summary-photo-box"
            onClick={onPreviewPhoto}
            title="Klik untuk memperbesar foto"
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && onPreviewPhoto()}
          >
            <img
              src={profile.photo}
              alt={profile.brandName}
              className="summary-photo"
            />
          </div>

          <div className="summary-content">
            <p className="summary-bio">{profile.bio}</p>

            <div className="summary-actions-row">
              {profile.socials?.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-pill"
                  aria-label={social.label}
                >
                  {renderSocialIcon(social.id)}
                  <span>{social.label}</span>
                </a>
              ))}

              <button
                type="button"
                className="email-pill"
                onClick={handleCopy}
                title="Klik untuk menyalin email"
              >
                <span>{profile.email}</span>
                {copied ? <Check size={12} /> : <Copy size={11} style={{ opacity: 0.65 }} />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
