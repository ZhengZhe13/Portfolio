import './Skills.css'

const SKILL_CATEGORIES = [
  {
    label: 'Programming Languages',
    color: 'purple',
    skills: ['JavaScript (ES6+)', 'Python', 'SQL'],
  },
  {
    label: 'Frontend Development',
    color: 'blue',
    skills: ['React.js', 'HTML5', 'CSS3', 'Bootstrap', 'Responsive Web Design'],
  },
  {
    label: 'Backend Development',
    color: 'cyan',
    skills: ['Node.js', 'Express.js', 'Flask', 'REST API Development'],
  },
  {
    label: 'Databases',
    color: 'purple',
    skills: ['PostgreSQL', 'SQLite', 'MySQL', 'Database Design', 'CRUD Operations'],
  },
  {
    label: 'AI & Data',
    color: 'blue',
    skills: ['Google Gemini API', 'Machine Learning', 'Deep Learning', 'Statistics', 'Power BI', 'Data Visualisation'],
  },
  {
    label: 'Testing & DevOps',
    color: 'cyan',
    skills: ['Unit Testing', 'API Testing', 'End-to-End Testing', 'Selenium', 'GitLab CI/CD', 'DevSecOps'],
  },
  {
    label: 'Developer Tools',
    color: 'purple',
    skills: ['Git', 'GitLab', 'GitHub', 'VS Code'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-label">Technical Skills</span>
          <h2 className="section-title">What I Work With</h2>
          <p className="section-desc">
            A range of technologies across full-stack development, database systems, AI, and software testing built through academic projects and self-directed learning.
          </p>
        </div>

        <div className="skills-grid">
          {SKILL_CATEGORIES.map((cat, i) => (
            <div
              key={cat.label}
              className={`skill-card glass-card reveal reveal-delay-${(i % 4) + 1}`}
            >
              <h3 className={`skill-category-title color-${cat.color}`}>
                {cat.label}
              </h3>
              <div className="skill-badges">
                {cat.skills.map((skill) => (
                  <span key={skill} className={`skill-badge badge-${cat.color}`}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
