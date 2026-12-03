import { useState } from 'react';
import { AwardMedalWatermark } from './Icons';

const FILTER_OPTIONS = ['All', 'Gold', 'Silver'];

export default function AwardsSection({ awards, onSelectAward }) {
  const [filter, setFilter] = useState('All');

  const filteredAwards =
    filter === 'All'
      ? awards
      : awards.filter((item) => item.category === filter);

  return (
    <section id="awards" className="section-block">
      <div className="awards-filter-row">
        <h2 className="section-title">Awards</h2>
        <div className="awards-filter-tabs" role="tablist" aria-label="Filter Penghargaan">
          {FILTER_OPTIONS.map((option) => (
            <button
              key={option}
              type="button"
              role="tab"
              aria-selected={filter === option}
              className={`filter-chip ${filter === option ? 'is-active' : ''}`}
              onClick={() => setFilter(option)}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <div className="awards-list">
        {filteredAwards.map((award) => {
          const certs = award.certificates || [];
          const isCollage = certs.length > 1;

          return (
            <article
              key={award.id}
              className={`award-card ${award.variant === 'silver' ? 'is-silver' : ''}`}
              style={{ backgroundColor: award.bgColor }}
              onClick={() => onSelectAward(award)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && onSelectAward(award)}
              title="Klik untuk memperbesar sertifikat"
            >
              <div className="award-watermark">
                <AwardMedalWatermark number={award.medalNumber} />
              </div>

              <div className="award-top">
                <div className="award-thumb-wrap">
                  {isCollage ? (
                    <div className="award-thumb-collage">
                      {certs.slice(0, 4).map((cert) => (
                        <img
                          key={cert.id}
                          src={cert.image}
                          alt={`${award.title} - ${cert.label}`}
                          className="award-thumb-collage-img"
                        />
                      ))}
                    </div>
                  ) : (
                    <img
                      src={certs[0]?.image}
                      alt={award.title}
                      className="award-thumb-img"
                    />
                  )}
                </div>

                <div>
                  <h3 className="award-title">{award.title}</h3>
                  <p className="award-issuer">{award.issuer}</p>
                </div>
              </div>

              <div className="award-pills-row">
                {award.badges.map((badge) => (
                  <span key={badge} className="award-pill">
                    {badge}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
