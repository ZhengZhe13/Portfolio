import { Users, Brain, Code2, Layers } from 'lucide-react'
import './About.css'

const STATS = [
  { icon: <Layers size={22} />, value: '2',         label: 'Major Team Projects' },
  { icon: <Users size={22} />,  value: '3–5',       label: 'Members per Team' },
  { icon: <Brain size={22} />,  value: 'AI',        label: 'Specialisation' },
  { icon: <Code2 size={22} />,  value: '10+',       label: 'Technologies Used' },
]

const HIGHLIGHTS = [
  {
    title: 'Self-Directed Learning',
    desc: 'Started independently studying programming, data structures, and algorithms in 2025, building a strong foundation beyond coursework.',
  },
  {
    title: 'Full-Stack Development',
    desc: 'Experienced building end-to-end web applications using React, Node.js, Express, Flask, and multiple database systems.',
  },
  {
    title: 'Database Design',
    desc: 'Designed and implemented relational databases from scratch using PostgreSQL and SQLite for production-grade academic projects.',
  },
  {
    title: 'AI Integration',
    desc: 'Applied AI tools such as Google Gemini API to real scheduling systems, exploring how machine learning can automate complex workflows.',
  },
  {
    title: 'Team Leadership',
    desc: 'Led teams of 3–5 developers as Project Team Lead across two major projects, coordinating tasks and deliverables end to end.',
  },
  {
    title: 'Software Testing',
    desc: 'Implemented unit, API, and end-to-end testing with Selenium, and applied GitLab CI/CD and DevSecOps practices.',
  },
]

export default function About() {
  return (
    <section id="about" className="section section-alt">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-label">About Me</span>
          <h2 className="section-title">Who I Am</h2>
          <p className="section-desc">
            A Year 2 IT student driven by curiosity, a bias for building, and a genuine interest in how software and AI intersect.
          </p>
        </div>

        <div className="about-grid">
          {/* Left — Bio */}
          <div className="about-bio reveal">
            <div className="about-avatar" aria-hidden="true">
              <div className="avatar-initials">AZZ</div>
              <div className="avatar-ring" />
            </div>

            <div className="about-text">
              <p>
                I'm <strong>Ang Zheng Zhe</strong>, a Year 2 student pursuing a Diploma in
                Information Technology at <strong>Nanyang Polytechnic</strong>, with a
                specialisation in <strong>Artificial Intelligence</strong>.
              </p>
              <p>
                My interest in software development started with self-directed learning — picking
                up programming, data structures, and algorithms independently before applying those
                skills through team projects at school. I enjoy building things that solve real
                problems, whether that's automating a scheduling system or designing a marketplace
                platform.
              </p>
              <p>
                I'm actively seeking internship opportunities in <strong>software engineering</strong>,{' '}
                <strong>full-stack development</strong>, or <strong>AI-related</strong> roles where I can
                contribute meaningfully and grow as an engineer.
              </p>

              <div className="about-meta">
                <span className="meta-item">
                  <span className="meta-label">Status</span>
                  <span className="meta-value status-open">Open to Internships</span>
                </span>
                <span className="meta-item">
                  <span className="meta-label">Location</span>
                  <span className="meta-value">Singapore</span>
                </span>
                <span className="meta-item">
                  <span className="meta-label">Institution</span>
                  <span className="meta-value">Nanyang Polytechnic</span>
                </span>
              </div>
            </div>
          </div>

          {/* Right — Highlights grid */}
          <div className="about-highlights">
            {HIGHLIGHTS.map((item, i) => (
              <div key={i} className={`highlight-card glass-card reveal reveal-delay-${(i % 3) + 1}`}>
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Stats row */}
        <div className="stats-row">
          {STATS.map((stat, i) => (
            <div key={i} className={`stat-card reveal reveal-delay-${i + 1}`}>
              <div className="stat-icon">{stat.icon}</div>
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
