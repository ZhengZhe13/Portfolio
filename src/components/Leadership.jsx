import { Trophy, Globe, Users } from 'lucide-react'
import './Leadership.css'

const ITEMS = [
  {
    icon: <Trophy size={26} />,
    category: 'Leadership',
    title: 'Vice Captain — ACS (Barker Road) Badminton Team',
    highlights: [
      'Provided leadership and guidance to junior players',
      'Encouraged teamwork, discipline, and communication within the team',
      '3rd place — 2022 South Zone Competition',
      '4th place — 2021 South Zone Competition',
    ],
    color: 'purple',
  },
  {
    icon: <Globe size={26} />,
    category: 'Overseas Programme',
    title: 'China Overseas Immersion Programme',
    highlights: [
      'Participated in a cross-cultural technology immersion programme',
      'Explored mobile-first technology trends and Superapp ecosystems',
      'Learned about digital payment integration and user behaviour in China',
    ],
    color: 'blue',
  },
]

export default function Leadership() {
  return (
    <section id="leadership" className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-label">Leadership & Achievements</span>
          <h2 className="section-title">Beyond the <span>Keyboard</span></h2>
          <p className="section-desc">
            Experiences outside of software development that shaped my approach to teamwork, communication, and problem-solving.
          </p>
        </div>

        <div className="leadership-grid">
          {ITEMS.map((item, i) => (
            <div
              key={i}
              className={`leadership-card glass-card reveal reveal-delay-${i + 1}`}
            >
              <div className={`leadership-icon-wrap icon-${item.color}`} aria-hidden="true">
                {item.icon}
              </div>
              <span className={`leadership-category cat-${item.color}`}>{item.category}</span>
              <h3 className="leadership-title">{item.title}</h3>
              <ul className="leadership-highlights">
                {item.highlights.map((h, j) => (
                  <li key={j}>
                    <span className={`highlight-dot dot-${item.color}`} aria-hidden="true" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
