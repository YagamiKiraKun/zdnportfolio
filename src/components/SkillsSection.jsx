import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useRef, useState } from 'react';
import { SkillIcon, ThinArrowRight } from './Icons';

export default function SkillsSection({ skills, onSelectSkill }) {
  const trackRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragState = useRef({ startX: 0, scrollLeft: 0, moved: false });

  const scrollByCard = (direction) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({
      left: direction * 170,
      behavior: 'smooth',
    });
  };

  const handleMouseDown = (e) => {
    if (!trackRef.current) return;
    setIsDragging(true);
    dragState.current = {
      startX: e.pageX - trackRef.current.offsetLeft,
      scrollLeft: trackRef.current.scrollLeft,
      moved: false,
    };
  };

  const handleMouseMove = (e) => {
    if (!isDragging || !trackRef.current) return;
    e.preventDefault();
    const x = e.pageX - trackRef.current.offsetLeft;
    const walk = (x - dragState.current.startX) * 1.25;
    if (Math.abs(walk) > 4) {
      dragState.current.moved = true;
    }
    trackRef.current.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const stopDragging = () => {
    setIsDragging(false);
  };

  return (
    <section id="skills" className="section-block">
      <div className="skills-header-row">
        <h2 className="section-title">Skills</h2>
        <div className="skills-nav-buttons">
          <button
            type="button"
            className="skills-nav-btn"
            onClick={() => scrollByCard(-1)}
            aria-label="Geser skills ke kiri"
          >
            <ChevronLeft size={14} />
          </button>
          <button
            type="button"
            className="skills-nav-btn"
            onClick={() => scrollByCard(1)}
            aria-label="Geser skills ke kanan"
          >
            <ChevronRight size={14} />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className={`skills-carousel ${isDragging ? 'is-dragging' : ''}`}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={stopDragging}
        onMouseLeave={stopDragging}
      >
        {skills.map((skill) => (
          <article key={skill.id} className="skill-card">
            <div className="skill-card-top">
              <h3 className="skill-card-title">{skill.title}</h3>
              <span className="skill-card-icon">
                <SkillIcon type={skill.iconType} />
              </span>
            </div>

            <p className="skill-card-list">{skill.skillsText}</p>

            <button
              type="button"
              className="skill-credential-btn"
              onClick={() => {
                if (!dragState.current.moved) {
                  onSelectSkill(skill);
                }
              }}
            >
              <span>Credential</span>
              <ThinArrowRight size={13} />
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
