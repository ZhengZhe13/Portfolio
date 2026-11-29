import { useState } from 'react'
import { Mail, Linkedin, Github, Send, MapPin, FileText } from 'lucide-react'
import './Contact.css'

const CONTACT_LINKS = [
  {
    icon: <Mail size={20} />,
    label: 'Email',
    value: 'angzhengzhe13@gmail.com',
    href: 'mailto:angzhengzhe13@gmail.com',
  },
  {
    icon: <Linkedin size={20} />,
    label: 'LinkedIn',
    value: 'ang-zheng-zhe',
    href: 'https://www.linkedin.com/in/ang-zheng-zhe-3505452ab/',
  },
  {
    icon: <Github size={20} />,
    label: 'GitHub',
    value: 'github.com',
    href: 'https://github.com',
  },
  {
    icon: <MapPin size={20} />,
    label: 'Location',
    value: 'Singapore',
    href: null,
  },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState(null) // null | 'sending' | 'sent'

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // mailto fallback — opens the user's email client
    const body = encodeURIComponent(
      `Hi Ang Zheng Zhe,\n\n${form.message}\n\n— ${form.name}`
    )
    const subject = encodeURIComponent(form.subject || 'Portfolio Enquiry')
    window.location.href = `mailto:angzhengzhe13@gmail.com?subject=${subject}&body=${body}`
    setStatus('sent')
    setTimeout(() => setStatus(null), 4000)
  }

  const isValid = form.name.trim() && form.email.trim() && form.message.trim()

  return (
    <section id="contact" className="section section-alt">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-label">Contact</span>
          <h2 className="section-title">Let's Work <span>Together</span></h2>
          <p className="section-desc">
            I'm actively looking for internship opportunities. If you're a recruiter, developer, or just want to connect — feel free to reach out.
          </p>
        </div>

        <div className="contact-grid">
          {/* Left — info */}
          <div className="contact-info reveal">
            <h3 className="contact-info-heading">Get In Touch</h3>
            <p className="contact-info-desc">
              Whether you have an internship opportunity, a project idea, or just want to say hello — my inbox is always open.
            </p>

            <div className="contact-links">
              {CONTACT_LINKS.map((link, i) => (
                <div key={i} className="contact-link-item">
                  <div className="contact-link-icon">{link.icon}</div>
                  <div className="contact-link-text">
                    <span className="contact-link-label">{link.label}</span>
                    {link.href ? (
                      <a
                        href={link.href}
                        target={link.href.startsWith('mailto') ? '_self' : '_blank'}
                        rel="noopener noreferrer"
                        className="contact-link-value"
                      >
                        {link.value}
                      </a>
                    ) : (
                      <span className="contact-link-value no-link">{link.value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="contact-availability">
              <span className="avail-dot" aria-hidden="true" />
              <span>Available for internship — 2027</span>
            </div>

            <a
              href={`${import.meta.env.BASE_URL}updated%20portfolio.pdf`}
              download="Ang_Zheng_Zhe_Resume.pdf"
              className="btn btn-primary resume-btn"
            >
              <FileText size={16} />
              Download Resume
            </a>
          </div>

          {/* Right — form */}
          <div className="contact-form-wrap glass-card reveal reveal-delay-2">
            <form onSubmit={handleSubmit} className="contact-form" noValidate>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name" className="form-label">Name</label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="Your name"
                    required
                    autoComplete="name"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email" className="form-label">Email</label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="your@email.com"
                    required
                    autoComplete="email"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject" className="form-label">Subject</label>
                <input
                  id="subject"
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Internship Opportunity / Project Collaboration"
                  autoComplete="off"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message" className="form-label">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  className="form-input form-textarea"
                  placeholder="Tell me about the opportunity or what you have in mind..."
                  rows={5}
                  required
                />
              </div>

              <button
                type="submit"
                className={`btn btn-primary form-submit${!isValid ? ' disabled' : ''}`}
                disabled={!isValid}
                aria-disabled={!isValid}
              >
                {status === 'sending' ? (
                  'Opening email…'
                ) : status === 'sent' ? (
                  '✓ Email client opened!'
                ) : (
                  <>
                    Send Message
                    <Send size={16} />
                  </>
                )}
              </button>

              <p className="form-note">
                Clicking "Send Message" opens your email client with the message pre-filled.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
