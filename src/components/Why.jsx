import { Search, BarChart3, Clock, Globe2 } from 'lucide-react'

const blue = { bg: 'rgba(59,130,246,0.06)', border: '#3b82f6', icon: '#dbeafe', iconColor: '#2563eb' }

function Why() {
  const points = [
    {
      title: "Comprehensive Auditing",
      desc: "Our robust evaluation engine scans thousands of parameters to identify compliance gaps with high accuracy.",
      icon: Search
    },
    {
      title: "Enterprise Reporting",
      desc: "Generate professional compliance reports ready for legal review or executive presentation.",
      icon: BarChart3
    },
    {
      title: "Real-time Monitoring",
      desc: "Stay compliant 24/7 with continuous scanning and instant notifications for new issues.",
      icon: Clock
    },
    {
      title: "Global Standards",
      desc: "Comprehensive support for GDPR, CCPA, WCAG 2.1, ISO 27001, and local privacy laws.",
      icon: Globe2
    }
  ]

  return (
    <section id="why" className="reveal container" style={{ padding: '100px 20px' }}>
      <div className="section-title">

        <h2>Why Trust Auditium?</h2>
        <p>Built by security experts to make digital compliance effortless for teams of all sizes.</p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '32px',
        marginTop: '48px'
      }}>
        {points.map((p, i) => {
          const Icon = p.icon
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
                transition: 'all 0.3s ease',
                cursor: 'pointer'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.backgroundColor = blue.bg
                e.currentTarget.style.borderColor = blue.border
                e.currentTarget.style.transform = 'translateY(-4px)'
                e.currentTarget.style.boxShadow = `0 20px 40px -10px ${blue.border}40`
                e.currentTarget.querySelector('.icon-box').style.backgroundColor = blue.icon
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
                <Icon size={22} color={blue.iconColor} />
              </div>
              <div style={{ marginTop: '24px' }}>
                <h3 style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a', margin: '0 0 8px 0', lineHeight: 1.2 }}>{p.title}</h3>
                <p style={{ fontSize: '15px', color: '#64748b', lineHeight: 1.6 }}>{p.desc}</p>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default Why