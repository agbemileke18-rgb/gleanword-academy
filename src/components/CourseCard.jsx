import { useState } from 'react'
import { ArrowDown, ArrowUpRight, Check, ChevronUp, Code2, Cpu, Layers3 } from 'lucide-react'

function CourseCard({ course, onEnroll }) {
  const [expanded, setExpanded] = useState(false)
  const Icon = course.icon === 'code' ? Code2 : Cpu

  return (
    <article className={`course-card ${course.theme} ${expanded ? 'course-expanded' : ''}`}>
      <div className="course-topline">
        <span className="course-icon"><Icon size={20} /></span>
        <span className="course-duration">{course.duration}</span>
      </div>
      <div className="course-heading">
        <p className="eyebrow">{course.track}</p>
        <h3>{course.title}</h3>
        <p className="course-subtitle">{course.subtitle}</p>
      </div>
      <div className="tuition-line">
        <span>PROGRAM TUITION</span>
        <strong>{course.tuition}</strong>
      </div>
      <div className="course-content">
        <p className="list-label">WHAT YOU&apos;LL LEARN</p>
        <ul className="highlight-list">
          {course.highlights.map((highlight) => (
            <li key={highlight}><Check size={16} /><span>{highlight}</span></li>
          ))}
        </ul>
      </div>
      <button
        className="syllabus-toggle"
        type="button"
        aria-expanded={expanded}
        aria-controls={`${course.id}-modules`}
        onClick={() => setExpanded((open) => !open)}
      >
        <span><Layers3 size={16} /> View All {course.modules.length} Modules</span>
        {expanded ? <ChevronUp size={17} /> : <ArrowDown size={17} />}
      </button>
      {expanded && (
        <div className="module-drawer" id={`${course.id}-modules`}>
          <div className="module-drawer-heading">
            <span>COMPLETE CURRICULUM</span><span>{String(course.modules.length).padStart(2, '0')} MODULES</span>
          </div>
          <ol className="module-list">
            {course.modules.map((module, index) => (
              <li key={module}>
              <span className="module-number">Module {index + 1}:</span>
              <span>{module}</span>
              </li>
            ))}
          </ol>
        </div>
      )}
      <button className="course-cta" type="button" onClick={() => onEnroll(course.enrollmentCourse)}>
        Enroll in this course <ArrowUpRight size={16} />
      </button>
    </article>
  )
}

export default CourseCard
