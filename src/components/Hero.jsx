import { useState, useEffect } from 'react'
import { Github, Linkedin, ArrowDown, ExternalLink, Terminal } from 'lucide-react'
import './Hero.css'

const TYPED_STRINGS = [
  'Software Developer',
  'Full-Stack Developer',
  'AI Enthusiast',
]

const CODE_LINES = [
  { indent: 0, tokens: [{ type: 'keyword', text: 'const' }, { type: 'space', text: ' ' }, { type: 'var', text: 'developer' }, { type: 'operator', text: ' = ' }, { type: 'punctuation', text: '{' }] },
  { indent: 1, tokens: [{ type: 'property', text: 'name' }, { type: 'operator', text: ': ' }, { type: 'string', text: '"Ang Zheng Zhe"' }, { type: 'punctuation', text: ',' }] },
  { indent: 1, tokens: [{ type: 'property', text: 'role' }, { type: 'operator', text: ': ' }, { type: 'string', text: '"Software Developer"' }, { type: 'punctuation', text: ',' }] },
  { indent: 1, tokens: [{ type: 'property', text: 'specialisation' }, { type: 'operator', text: ': ' }, { type: 'string', text: '"AI"' }, { type: 'punctuation', text: ',' }] },
  { indent: 1, tokens: [{ type: 'property', text: 'education' }, { type: 'operator', text: ': ' }, { type: 'string', text: '"Nanyang Polytechnic"' }, { type: 'punctuation', text: ',' }] },
  { indent: 1, tokens: [{ type: 'property', text: 'skills' }, { type: 'operator', text: ': ' }, { type: 'punctuation', text: '[' }] },
  { indent: 2, tokens: [{ type: 'string', text: '"React"' }, { type: 'punctuation', text: ', ' }, { type: 'string', text: '"Node.js"' }, { type: 'punctuation', text: ',' }] },
  { indent: 2, tokens: [{ type: 'string', text: '"Python"' }, { type: 'punctuation', text: ', ' }, { type: 'string', text: '"PostgreSQL"' }, { type: 'punctuation', text: ',' }] },
  { indent: 1, tokens: [{ type: 'punctuation', text: '],' }] },
  { indent: 1, tokens: [{ type: 'property', text: 'available' }, { type: 'operator', text: ': ' }, { type: 'boolean', text: 'true' }] },
  { indent: 0, tokens: [{ type: 'punctuation', text: '}' }] },
]

function TypingAnimation() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [phase, setPhase] = useState('typing') // 'typing' | 'pausing' | 'erasing'

  useEffect(() => {
    const target = TYPED_STRINGS[currentIndex]

    if (phase === 'typing') {
      if (displayText.length < target.length) {
        const t = setTimeout(() => setDisplayText(target.slice(0, displayText.length + 1)), 80)
        return () => clearTimeout(t)
      } else {
        const t = setTimeout(() => setPhase('pausing'), 1800)
        return () => clearTimeout(t)
      }
    }

    if (phase === 'pausing') {
      const t = setTimeout(() => setPhase('erasing'), 500)
      return () => clearTimeout(t)
    }

    if (phase === 'erasing') {
      if (displayText.length > 0) {
        const t = setTimeout(() => setDisplayText(displayText.slice(0, -1)), 45)
        return () => clearTimeout(t)
      } else {
        setCurrentIndex((i) => (i + 1) % TYPED_STRINGS.length)
        setPhase('typing')
      }
    }
  }, [displayText, phase, currentIndex])

  return (
    <span className="typing-text">
      {displayText}
      <span className="typing-cursor" aria-hidden="true">|</span>
    </span>
  )
}

function CodeBlock() {
  return (
    <div className="code-block" aria-hidden="true">
      <div className="code-header">
        <div className="code-dots">
          <span className="dot dot-red" />
          <span className="dot dot-yellow" />
          <span className="dot dot-green" />
        </div>
        <span className="code-filename">
          <Terminal size={12} />
          developer.js
        </span>
      </div>
      <div className="code-body">
        {CODE_LINES.map((line, i) => (
          <div key={i} className="code-line">
            <span className="line-number">{i + 1}</span>
            <span className="line-content" style={{ paddingLeft: `${line.indent * 1.25}rem` }}>
              {line.tokens.map((token, j) => (
                <span key={j} className={`token token-${token.type}`}>{token.text}</span>
              ))}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Hero() {
  const handleScroll = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="hero">
      {/* Background decorations */}
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-orb hero-orb-1" />
        <div className="hero-orb hero-orb-2" />
        <div className="hero-grid" />
      </div>

      <div className="container hero-inner">
        {/* Text side */}
        <div className="hero-content">
          <div className="hero-badge reveal">
            <span className="badge-dot" />
            <span>Open to Internship Opportunities</span>
          </div>

          <h1 className="hero-heading reveal reveal-delay-1">
            Hi, I'm{' '}
            <span className="hero-name">Ang Zheng Zhe</span>
          </h1>

          <p className="hero-role reveal reveal-delay-2">
            <TypingAnimation />
          </p>

          <p className="hero-intro reveal reveal-delay-3">
            Year 2 Information Technology student at{' '}
            <strong>Nanyang Polytechnic</strong>, specialising in{' '}
            <strong>Artificial Intelligence</strong>. I build practical
            full-stack applications and explore how AI can improve real-world systems.
          </p>

          <div className="hero-actions reveal reveal-delay-4">
            <button
              className="btn btn-primary"
              onClick={() => handleScroll('#projects')}
            >
              View My Projects
              <ExternalLink size={16} />
            </button>
            <button
              className="btn btn-outline"
              onClick={() => handleScroll('#contact')}
            >
              Contact Me
            </button>
          </div>

          <div className="hero-socials reveal reveal-delay-5">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="GitHub Profile"
            >
              <Github size={20} />
              <span>GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/ang-zheng-zhe-3505452ab/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="LinkedIn Profile"
            >
              <Linkedin size={20} />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        {/* Visual side */}
        <div className="hero-visual reveal reveal-delay-2">
          <CodeBlock />
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        className="scroll-indicator"
        onClick={() => handleScroll('#about')}
        aria-label="Scroll to About section"
      >
        <ArrowDown size={18} />
      </button>
    </section>
  )
}
