import { useState } from 'react';
import { ThinArrowRight, WorkWatermark } from './Icons';

const WORK_FILTERS = [
  { id: 'All', label: 'All' },
  { id: 'Work', label: 'Work' },
  { id: 'Organization', label: 'Org & Training' },
];

export default function WorkSection({ works, onSelectWork }) {
  const [filter, setFilter] = useState('All');

  const filteredWorks =
    filter === 'All'
      ? works
      : works.filter((item) => item.category === filter);

  const getLogoClass = (variant) => {
    if (variant === 'round') return 'work-logo-wrap is-round';
    if (variant === 'white-box') return 'work-logo-wrap is-white-box';
    if (variant === 'cover') return 'work-logo-wrap is-cover';
    return 'work-logo-wrap';
  };

  return (
    <section id="work" className="section-block">
      <div className="section-header-row">
        <h2 className="section-title">Work and Project</h2>
        <div className="filter-tabs" role="tablist" aria-label="Filter Pengalaman">
          {WORK_FILTERS.map((option) => (
            <button
              key={option.id}
              type="button"
              role="tab"
              aria-selected={filter === option.id}
              className={`filter-chip ${filter === option.id ? 'is-active' : ''}`}
              onClick={() => setFilter(option.id)}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div className="work-outer-card">
        <div
          className={`work-grid ${
            filteredWorks.length === 7
              ? 'is-seven'
              : filteredWorks.length === 3
                ? 'is-three'
                : 'is-four'
          }`}
        >
          {filteredWorks.map((work) => (
            <article
              key={work.id}
              className="work-card"
              style={{ backgroundColor: work.bgColor }}
              onClick={() => onSelectWork(work)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && onSelectWork(work)}
            >
              <div>
                <div className="work-card-header">
                  <div className={getLogoClass(work.logoVariant)}>
                    <img
                      src={work.logo}
                      alt={work.organization}
                      className="work-logo-img"
                    />
                  </div>
                  <p className="work-org-name">{work.organization}</p>
                </div>

                <h3 className="work-role-title">{work.role}</h3>
              </div>

              <div className="work-watermark">
                <WorkWatermark type={work.watermarkType} />
              </div>

              <button
                type="button"
                className="work-detail-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectWork(work);
                }}
              >
                <span>Detail</span>
                <ThinArrowRight size={12} />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
