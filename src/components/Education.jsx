import { GraduationCap, BookOpen } from 'lucide-react'
import './Education.css'

const MODULES = [
  'Web Development',
  'JavaScript Programming',
  'UI/UX Design',
  'Applied Statistics',
  'Machine Learning',
  'Deep Learning',
]

export default function Education() {
  return (
    <section id="education" className="section section-alt">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-label">Education</span>
          <h2 className="section-title">Academic <span>Background</span></h2>
        </div>

        <div className="education-card glass-card reveal">
          {/* Left accent bar */}
          <div className="edu-accent-bar" aria-hidden="true" />

          <div className="edu-icon-wrap" aria-hidden="true">
            <GraduationCap size={30} />
          </div>

          <div className="edu-body">
            <div className="edu-header">
              <div>
                <h3 className="edu-institution">Nanyang Polytechnic</h3>
                <p className="edu-degree">Diploma in Information Technology</p>
                <p className="edu-spec">Specialisation: Artificial Intelligence</p>
              </div>
              <div className="edu-status-wrap">
                <span className="edu-status">Year 2 Student</span>
                <span className="edu-location">Singapore</span>
              </div>
            </div>

            <div className="edu-modules-section">
              <h4 className="edu-modules-title">
                <BookOpen size={15} />
                Relevant Modules
              </h4>
              <div className="edu-modules-grid">
                {MODULES.map((mod) => (
                  <span key={mod} className="edu-module-badge">{mod}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
