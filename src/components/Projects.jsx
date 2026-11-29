import { Github, Calendar, Users, ExternalLink, Star, CheckCircle } from 'lucide-react'
import './Projects.css'

const PROJECTS = [
  {
    id: 'efar',
    title: 'EFAR',
    subtitle: 'AI-Assisted Ambulance Workforce Scheduling System',
    duration: 'June 2026 – August 2026',
    role: 'Project Team Lead & Developer',
    team: '3 Members',
    tags: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL', 'Google Gemini'],
    tagColor: 'purple',
    description:
      'An AI-assisted ambulance workforce scheduling system designed to automate staff roster creation, manage workforce information, and improve scheduling reliability for emergency services.',
    myContributions: [
      'Designed and implemented staff and administrator databases from scratch using PostgreSQL',
      'Developed staff availability and leave management features',
      'Implemented staff and administrator CRUD operations',
      'Built the login page and authentication flow',
      'Integrated workforce management features into the platform',
    ],
    teamFeatures: [
      'AI-assisted scheduling powered by Google Gemini',
      'Automated scheduling conflict detection',
      'Centralised workforce management dashboard',
      'Administrative analytics and reporting',
    ],
    accentColor: '#7c3aed',
    glowColor: 'rgba(124,58,237,0.15)',
  },
  {
    id: 'swaplah',
    title: 'SwapLah',
    subtitle: 'Student Co-op Marketplace',
    duration: 'May 2026 – July 2026',
    role: 'Project Team Lead & Developer',
    team: '5 Members',
    tags: ['Python', 'Flask', 'SQLite', 'Bootstrap', 'GitLab', 'Selenium'],
    tagColor: 'blue',
    description:
      'A student marketplace that provides a centralised platform for campus buying, selling, and swapping of items. Built with a focus on user management, listing workflows, and automated software quality assurance.',
    myContributions: [
      'Designed and implemented SQLite databases from scratch for users, admins, and listings',
      'Developed user registration and login functionality',
      'Implemented separate user and administrator access control',
      'Built user and admin management dashboards',
      'Implemented marketplace listing functionality',
      'Conducted automated unit, API, and end-to-end testing with Selenium',
    ],
    teamFeatures: [
      'Full marketplace listing management',
      'User and administrator role separation',
      'GitLab CI/CD pipeline integration',
      'DevSecOps practices and security review',
    ],
    accentColor: '#3b82f6',
    glowColor: 'rgba(59,130,246,0.15)',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="section section-alt">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-label">Featured Projects</span>
          <h2 className="section-title">What I've <span>Built</span></h2>
          <p className="section-desc">
            Academic team projects where I took on the Team Lead role and made direct, verifiable contributions to both the codebase and system design.
          </p>
        </div>

        <div className="projects-list">
          {PROJECTS.map((project, idx) => (
            <article
              key={project.id}
              className={`project-card reveal reveal-delay-${idx + 1}`}
              style={{ '--project-accent': project.accentColor, '--project-glow': project.glowColor }}
            >
              {/* Header */}
              <div className="project-header">
                <div className="project-thumbnail" aria-hidden="true">
                  <div className="thumbnail-placeholder">
                    <span className="thumbnail-initials">{project.title[0]}</span>
                    <div className="thumbnail-pattern" />
                  </div>
                </div>

                <div className="project-meta">
                  <div className="project-title-row">
                    <h3 className="project-title">{project.title}</h3>
                    <span className="project-role-badge">Team Lead</span>
                  </div>
                  <p className="project-subtitle">{project.subtitle}</p>
                  <div className="project-info-row">
                    <span className="info-item">
                      <Calendar size={13} />
                      {project.duration}
                    </span>
                    <span className="info-item">
                      <Users size={13} />
                      {project.team}
                    </span>
                  </div>
                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag} className={`project-tag tag-${project.tagColor}`}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="project-description">{project.description}</p>

              {/* Two-column contributions */}
              <div className="project-contributions">
                <div className="contrib-col">
                  <h4 className="contrib-heading">
                    <Star size={14} />
                    My Contributions
                  </h4>
                  <ul className="contrib-list">
                    {project.myContributions.map((item, i) => (
                      <li key={i}>
                        <CheckCircle size={13} className="check-icon" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="contrib-col">
                  <h4 className="contrib-heading team-heading">
                    <Users size={14} />
                    Team Features
                  </h4>
                  <ul className="contrib-list team-list">
                    {project.teamFeatures.map((item, i) => (
                      <li key={i}>
                        <CheckCircle size={13} className="check-icon team-check" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Footer */}
              <div className="project-footer">
                <span className="project-note">
                  Source code available on request — academic project.
                </span>
                <div className="project-links">
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline project-btn"
                    aria-label={`View ${project.title} on GitHub`}
                  >
                    <Github size={15} />
                    GitHub
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
