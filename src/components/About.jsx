import { Shield, Zap, Search, Activity } from 'lucide-react'

function About() {
    return (
        <section id="about" style={{ padding: '120px 0', backgroundColor: '#ffffff' }}>
            <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 64px' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#4f46e5', fontWeight: 700, fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '20px', background: '#e0e7ff', padding: '8px 20px', borderRadius: '100px' }}>
                    <Activity size={18} />
                    <span>About Auditium</span>
                </div>
                <h2 style={{ fontSize: '48px', fontWeight: 900, color: '#0f172a', marginBottom: '24px', letterSpacing: '-1.5px', lineHeight: 1.1 }}>
                    What exactly does Auditium do?
                </h2>
                <p style={{ fontSize: '20px', color: '#64748b', lineHeight: 1.7 }}>
                    Auditium is a cutting-edge web infrastructure analysis tool. We automatically scan, analyze, and grade your website across 7 essential digital compliance frameworks to ensure you meet the modern standards of the web.
                </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
                {[
                    {
                        icon: <Search size={28} />,
                        title: "Automated Web Audits",
                        desc: "Simply enter your URL and our engine will perform deep behavioral analysis on your public-facing site without needing access to your source code.",
                        color: "#3b82f6",
                        bg: "#eff6ff"
                    },
                    {
                        icon: <Zap size={28} />,
                        title: "Sub-Second Discovery",
                        desc: "Uncover hidden performance bottlenecks, accessibility violations, and SEO misconfigurations in seconds rather than spending weeks on manual testing.",
                        color: "#8b5cf6",
                        bg: "#f5f3ff"
                    },
                    {
                        icon: <Shield size={28} />,
                        title: "Compliance & Security",
                        desc: "We cross-reference your site against strict global standards like GDPR, WCAG 2.1, OWASP Top 10, and ISO 27001, providing actionable remediation steps for any vulnerabilities found.",
                        color: "#10b981",
                        bg: "#ecfdf5"
                    }
                ].map((item, i) => (
                    <div key={i} style={{
                        backgroundColor: '#ffffff',
                        border: '1px solid #e2e8f0',
                        borderRadius: '24px',
                        padding: '40px',
                        boxShadow: '0 10px 30px -10px rgba(0,0,0,0.03)',
                        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                    }}
                        onMouseOver={(e) => {
                            e.currentTarget.style.transform = 'translateY(-6px)'
                            e.currentTarget.style.boxShadow = `0 20px 40px -15px ${item.color}40`
                            e.currentTarget.style.borderColor = `${item.color}80`
                        }}
                        onMouseOut={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)'
                            e.currentTarget.style.boxShadow = '0 10px 30px -10px rgba(0,0,0,0.03)'
                            e.currentTarget.style.borderColor = '#e2e8f0'
                        }}
                    >
                        <div style={{ width: '64px', height: '64px', borderRadius: '16px', backgroundColor: item.bg, color: item.color, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
                            {item.icon}
                        </div>
                        <h3 style={{ fontSize: '22px', fontWeight: 800, color: '#0f172a', marginBottom: '16px' }}>{item.title}</h3>
                        <p style={{ fontSize: '16px', color: '#64748b', lineHeight: 1.6, margin: 0 }}>{item.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default About
