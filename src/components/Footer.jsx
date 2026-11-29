import { Github, Linkedin, Mail, Code2, Heart } from 'lucide-react'
import './Footer.css'

const NAV_LINKS = [
  { label: 'Home',       href: '#home' },
  { label: 'About',      href: '#about' },
  { label: 'Skills',     href: '#skills' },
  { label: 'Projects',   href: '#projects' },
  { label: 'Education',  href: '#education' },
  { label: 'Contact',    href: '#contact' },
]

const SOCIALS = [
  { icon: <Github size={18} />,   href: 'https://github.com',                                   label: 'GitHub' },
  { icon: <Linkedin size={18} />, href: 'https://www.linkedin.com/in/ang-zheng-zhe-3505452ab/', label: 'LinkedIn' },
  { icon: <Mail size={18} />,     href: 'mailto:angzhengzhe13@gmail.com',                        label: 'Email' },
]

export default function Footer() {
  const handleNav = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="footer">
      <div className="container footer-inner">
        {/* Brand */}
        <div className="footer-brand">
          <div className="footer-logo">
            <span className="footer-logo-icon"><Code2 size={16} /></span>
            <span className="footer-logo-name">AZZ<span className="footer-dot">.</span></span>
          </div>
          <p className="footer-tagline">
            Software Developer & AI Enthusiast<br />
            Year 2 IT Student at Nanyang Polytechnic
          </p>
          <div className="footer-socials">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith('mailto') ? '_self' : '_blank'}
                rel="noopener noreferrer"
                className="footer-social-link"
                aria-label={s.label}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Nav */}
        <nav className="footer-nav" aria-label="Footer navigation">
          <span className="footer-nav-heading">Navigation</span>
          {NAV_LINKS.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              className="footer-nav-link"
              onClick={(e) => { e.preventDefault(); handleNav(href) }}
            >
              {label}
            </a>
          ))}
        </nav>

        {/* Contact */}
        <div className="footer-contact">
          <span className="footer-nav-heading">Contact</span>
          <a href="mailto:angzhengzhe13@gmail.com" className="footer-nav-link">
            angzhengzhe13@gmail.com
          </a>
          <a
            href="https://www.linkedin.com/in/ang-zheng-zhe-3505452ab/"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-nav-link"
          >
            LinkedIn
          </a>
          <span className="footer-nav-link no-link">Singapore</span>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span className="footer-copy">
            © {new Date().getFullYear()} Ang Zheng Zhe. All rights reserved.
          </span>
          <span className="footer-made">
            Built with <Heart size={12} className="heart-icon" /> using React.js
          </span>
        </div>
      </div>
    </footer>
  )
}
