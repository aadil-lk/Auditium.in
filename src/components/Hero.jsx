import { useNavigate } from "react-router-dom"
import { ShieldCheck, ChevronRight, Zap, Target } from 'lucide-react'

function Hero() {
  const navigate = useNavigate()

  const handleAuditClick = (e) => {
    e.preventDefault()
    if (localStorage.getItem("isAuthenticated") === "true") {
      navigate("/report")
    } else {
      navigate("/auth")
    }
  }

  return (
    <section className="hero-landing reveal" style={{ marginTop: '0px', padding: '0 20px', textAlign: 'center' }}>
      <div className="hero-inner" style={{ maxWidth: '900px', margin: '0 auto', position: 'relative' }}>



        <h1 style={{ fontSize: '76px', fontWeight: 950, color: '#0f172a', margin: '0 0 28px', lineHeight: 1, letterSpacing: '-3px' }}>
          Intelligent Web Audit and <br />
          <span style={{
            background: 'linear-gradient(to right, #3b82f6, #8b5cf6, #ec4899)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            position: 'relative'
          }}>
            Compliance Analysis Platform
          </span>
        </h1>

        <p style={{ fontSize: '20px', color: '#64748b', margin: '0 auto 56px', maxWidth: '750px', lineHeight: 1.6, fontWeight: 500 }}>
          The world's first AI-native platform providing sub-second compliance intelligence <br />
          distributed across Security, SEO, Accessibility, and legal frameworks.
        </p>

        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', alignItems: 'center' }}>
          <button
            onClick={handleAuditClick}
            style={{
              background: 'linear-gradient(135deg, #1e1b4b 0%, #0f172a 100%)',
              color: 'white',
              padding: '18px 44px',
              borderRadius: '14px',
              fontSize: '17px',
              fontWeight: 700,
              border: 'none',
              cursor: 'pointer',
              boxShadow: '0 20px 40px -10px rgba(15, 23, 42, 0.4)',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}
            onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-4px) scale(1.02)'; e.currentTarget.style.boxShadow = '0 25px 50px -12px rgba(15, 23, 42, 0.5)'; }}
            onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0) scale(1)'; e.currentTarget.style.boxShadow = '0 20px 40px -10px rgba(15, 23, 42, 0.4)'; }}
          >
            <ShieldCheck size={20} />
            Run Free Audit
          </button>


        </div>

        {/* Dynamic Stats Row */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '48px', marginTop: '72px' }}>
          {[
            { label: 'Active Audits', value: '2.5M+', icon: <Zap size={16} /> },
            { label: 'Compliance Score', value: '99.8%', icon: <Target size={16} /> },
            { label: 'Trusted Partners', value: '1,400+', icon: <ShieldCheck size={16} /> }
          ].map((stat, i) => (
            <div key={i} style={{ textAlign: 'left', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ color: '#3b82f6' }}>{stat.icon}</div>
              <div>
                <div style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a' }}>{stat.value}</div>
                <div style={{ fontSize: '13px', fontWeight: 500, color: '#94a3b8' }}>{stat.label}</div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Hero

