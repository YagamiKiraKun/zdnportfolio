import { FileText } from 'lucide-react';
import { useState } from 'react';

export default function EducationSection({ education, onPreviewThesis }) {
  const [expandedId, setExpandedId] = useState(null);

  const toggleItem = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="education" className="section-block">
      <h2 className="section-title">{education.sectionTitle}</h2>

      <div className="education-card">
        <h3 className="education-subtitle-title">{education.heading}</h3>
        <p className="education-subtitle-desc">{education.subtitle}</p>

        <div className="timeline-list">
          {education.items.map((item) => {
            const isExpanded = expandedId === item.id;
            return (
              <div
                key={item.id}
                className={`timeline-item ${isExpanded ? 'is-expanded' : ''}`}
                onClick={() => toggleItem(item.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && toggleItem(item.id)}
                title="Klik untuk melihat detail pendidikan"
              >
                <div className="timeline-track">
                  <div className="timeline-node">
                    <div className="timeline-node-inner" />
                  </div>
                  <div className="timeline-line" />
                </div>

                <div className="timeline-body">
                  <h4 className="timeline-school">{item.school}</h4>
                  <p className="timeline-period">{item.period}</p>
                  <span className="timeline-status-pill">{item.status}</span>

                  <div className={`timeline-extra-collapse ${isExpanded ? 'is-open' : ''}`}>
                    <div className="timeline-extra-inner">
                      <div className="timeline-extra">
                        <p>{item.detail}</p>
                        {item.thesisCover && (
                          <button
                            type="button"
                            className="timeline-thesis-btn"
                            onClick={(e) => {
                              e.stopPropagation();
                              onPreviewThesis(item.thesisCover);
                            }}
                          >
                            <FileText size={13} />
                            <span>Lihat Cover Skripsi (CGAN)</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
