import { Accessibility, Shield, Lock, Scale, Zap, FileCheck, Search, Activity } from 'lucide-react'

const blue = { bg: 'rgba(59,130,246,0.06)', border: '#3b82f6', icon: '#dbeafe', iconColor: '#2563eb' }

function Features() {
  const capabilities = [
    {
      title: "Accessibility",
      desc: "Automated WCAG 2.1 and ADA compliance checks. Ensure your digital products are fully inclusive and legally protected, down to the DOM level.",
      icon: Accessibility
    },
    {
      title: "Security",
      desc: "Continuous monitoring for SSL configurations, security headers, and common web vulnerabilities to keep your production assets safe.",
      icon: Shield
    },
    {
      title: "Privacy",
      desc: "Scan for unauthorized third-party cookies, tracking scripts, and GDPR/CCPA compliance issues dynamically across your web presence.",
      icon: Lock
    },
    {
      title: "Governance",
      desc: "Ensure brand consistency, detect broken links (404s), and enforce internal content policies automatically at enterprise scale.",
      icon: Scale
    },
    {
      title: "HTML & Technical Standards",
      desc: "Deep dive into page speed metrics. Track and optimize Core Web Vitals (LCP, FID, CLS) to improve end-user experience and SEO rankings.",
      icon: Zap
    },
    {
      title: "ISO 27001",
      desc: "Map your technical web audits directly to applicable ISO 27001 and SOC2 information security controls automatically for seamless reporting.",
      icon: FileCheck
    },
    {
      title: "SEO",
      desc: "Comprehensive search engine optimization auditing including Technical, On-Page, Content, HTML Standards, and Mobile Optimization.",
      icon: Search
    }
  ]

  return (
    <section id="features" className="reveal container" style={{ padding: '100px 20px', backgroundColor: '#f8fafc' }}>
      <div className="section-title">
        <h2>Unmatched Compliance Intelligence</h2>
        <p>Auditium goes beyond surface-level scanning. We provide the technical depth and legal clarity your enterprise needs to ship with confidence.</p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '24px',
        marginTop: '60px'
      }}>
        {capabilities.map((cap, i) => {
          const c = blue
          const Icon = cap.icon
          return (
            <div
              key={i}
              style={{
                backgroundColor: '#ffffff',
                borderRadius: '16px',
                padding: '32px',
                border: '1px solid #e2e8f0',
                boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)',
                textAlign: 'left',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                justifyContent: 'flex-start',
                transition: 'all 0.3s ease',
                cursor: 'pointer'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.backgroundColor = c.bg
                e.currentTarget.style.borderColor = c.border
                e.currentTarget.style.transform = 'translateY(-4px)'
                e.currentTarget.style.boxShadow = `0 20px 40px -10px ${c.border}40`
                e.currentTarget.querySelector('.icon-box').style.backgroundColor = c.icon
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.backgroundColor = '#ffffff'
                e.currentTarget.style.borderColor = '#e2e8f0'
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0,0,0,0.05)'
                e.currentTarget.querySelector('.icon-box').style.backgroundColor = '#eef2ff'
              }}
            >
              <div
                className="icon-box"
                style={{
                  backgroundColor: '#eef2ff',
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '24px',
                  transition: 'background-color 0.3s ease'
                }}
              >
                <Icon size={20} color={c.iconColor} />
              </div>
              <h3 style={{ fontSize: '20px', fontWeight: 700, color: '#0f172a', marginBottom: '12px' }}>{cap.title}</h3>
              <p style={{ fontSize: '15px', color: '#64748b', lineHeight: 1.6 }}>{cap.desc}</p>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default Features
