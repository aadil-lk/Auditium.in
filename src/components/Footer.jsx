import { Link } from 'react-router-dom'
import { Github, Twitter, Linkedin, Mail } from 'lucide-react'

const linkStyle = {
  color: '#64748b',
  textDecoration: 'none',
  fontSize: '14px',
  fontWeight: 500,
  transition: 'color 0.2s'
}

const hoverOn = (e) => e.currentTarget.style.color = '#0f172a'
const hoverOff = (e) => e.currentTarget.style.color = '#64748b'

const productLinks = [
  { label: 'Capabilities', href: '/#features' },
  { label: 'Why Auditium', href: '/#why' },
  { label: 'How it Works', href: '/#steps' },
  { label: 'Dashboard', href: '/dashboard' },
  { label: 'Get Started', href: '/auth' },
]

const frameworkLinks = [
  { label: 'WCAG 2.1', href: '/#audit-guide' },
  { label: 'GDPR/CCPA', href: '/#audit-guide' },
  { label: 'ISO 27001', href: '/#audit-guide' },
  { label: 'SOC2 Compliance', href: '/#audit-guide' },
  { label: 'HTML Standards', href: '/#audit-guide' },
]

const resourceLinks = [
  { label: 'Documentation', href: '#' },
  { label: 'API Reference', href: '#' },
  { label: 'Audit Guide', href: '/#audit-guide' },
  { label: 'SEO Best Practices', href: '/#audit-guide' },
  { label: 'Security Blog', href: '#' },
]

function Footer() {
  return (
    <footer style={{ backgroundColor: '#f8fafc', padding: '80px 20px', borderTop: '1px solid #e2e8f0', marginTop: '100px' }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '48px', alignItems: 'flex-start' }}>
        <div style={{ textAlign: 'left' }}>
          <Link to="/" style={{
            textDecoration: 'none',
            fontSize: '24px',
            fontWeight: 800,
            color: '#3b82f6',
            letterSpacing: '-1.5px',
            display: 'block',
            marginBottom: '20px',
            textAlign: 'left'
          }}>
            Auditium
          </Link>
          <p style={{ color: '#64748b', lineHeight: 1.6, maxWidth: '320px', fontSize: '15px' }}>
            The world's most advanced AI-powered web compliance and technical auditing platform. Built for the modern enterprise.
          </p>
          <div style={{ display: 'flex', gap: '16px', marginTop: '24px' }}>
            {[
              { Icon: Github, href: 'https://github.com' },
              { Icon: Twitter, href: 'https://twitter.com' },
              { Icon: Linkedin, href: 'https://linkedin.com' },
              { Icon: Mail, href: 'mailto:hello@auditium.io' },
            ].map(({ Icon, href }, i) => (
              <a key={i} href={href} target="_blank" rel="noopener noreferrer"
                style={{ color: '#94a3b8', transition: 'color 0.2s' }}
                onMouseOver={(e) => e.currentTarget.style.color = '#4f46e5'}
                onMouseOut={(e) => e.currentTarget.style.color = '#94a3b8'}>
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 style={{ color: '#0f172a', fontWeight: 700, marginBottom: '24px', fontSize: '16px' }}>Product</h4>
          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {productLinks.map(({ label, href }) => (
              <li key={label}>
                {href.startsWith('/') && !href.includes('#') ? (
                  <Link to={href} style={linkStyle} onMouseOver={hoverOn} onMouseOut={hoverOff}>{label}</Link>
                ) : (
                  <a href={href} style={linkStyle} onMouseOver={hoverOn} onMouseOut={hoverOff}>{label}</a>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 style={{ color: '#0f172a', fontWeight: 700, marginBottom: '24px', fontSize: '16px' }}>Frameworks</h4>
          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {frameworkLinks.map(({ label, href }) => (
              <li key={label}>
                <a href={href} style={linkStyle} onMouseOver={hoverOn} onMouseOut={hoverOff}>{label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 style={{ color: '#0f172a', fontWeight: 700, marginBottom: '24px', fontSize: '16px' }}>Resources</h4>
          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {resourceLinks.map(({ label, href }) => (
              <li key={label}>
                <a href={href} style={linkStyle} onMouseOver={hoverOn} onMouseOut={hoverOff}>{label}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container" style={{ marginTop: '80px', paddingTop: '40px', borderTop: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
        <p style={{ color: '#94a3b8', fontSize: '14px' }}>
          © 2026 Auditium. All rights reserved. Built with precision for web teams.
        </p>
        <div style={{ display: 'flex', gap: '24px' }}>
          <a href="#" style={{ color: '#94a3b8', textDecoration: 'none', fontSize: '14px' }}>Privacy Policy</a>
          <a href="#" style={{ color: '#94a3b8', textDecoration: 'none', fontSize: '14px' }}>Terms of Service</a>
          <a href="#" style={{ color: '#94a3b8', textDecoration: 'none', fontSize: '14px' }}>Cookie Settings</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer