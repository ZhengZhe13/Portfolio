import { Globe, GitBranch, Shield, Layout } from 'lucide-react'
import './Experience.css'

const CONTRIBUTIONS = [
  { icon: <Layout size={15} />,    text: 'Developed responsive frontend layouts' },
  { icon: <Globe size={15} />,     text: 'Improved website navigation and accessibility' },
  { icon: <GitBranch size={15} />, text: 'Used Git for version control and collaborative development' },
  { icon: <Shield size={15} />,    text: 'Reviewed potential Broken Access Control vulnerabilities' },
]

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-label">Other Experience</span>
          <h2 className="section-title">Additional <span>Work</span></h2>
          <p className="section-desc">
            Beyond major team projects, I've contributed to other development work that strengthened my frontend and security foundations.
          </p>
        </div>

        <div className="experience-card glass-card reveal">
          <div className="exp-left">
            <div className="exp-icon-wrap" aria-hidden="true">
              <Globe size={28} />
            </div>
            <div className="exp-connector" aria-hidden="true" />
          </div>

          <div className="exp-content">
            <div className="exp-header">
              <div>
                <h3 className="exp-title">SingInk</h3>
                <p className="exp-role">Web Developer</p>
              </div>
              <div className="exp-tags">
                {['HTML', 'CSS', 'JavaScript', 'Git'].map((t) => (
                  <span key={t} className="tech-badge">{t}</span>
                ))}
              </div>
            </div>

            <p className="exp-description">
              Developed a responsive company website to showcase products and services,
              applying UI/UX principles to improve navigation, layout, and overall user experience.
            </p>

            <ul className="exp-contributions">
              {CONTRIBUTIONS.map((item, i) => (
                <li key={i} className="exp-contribution-item">
                  <span className="exp-contrib-icon">{item.icon}</span>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
