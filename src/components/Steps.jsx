import { Activity, Code, Settings } from 'lucide-react'

function Steps() {
    const steps = [
        {
            id: 1,
            title: "Connect Your Site",
            desc: "Simply paste your URL. No code changes, agents, or complex configurations required. Auditium instantly begins indexing your architecture.",
            icon: <Settings size={22} color="#0f172a" />
        },
        {
            id: 2,
            title: "AI-Powered Scanning",
            desc: "Our engine evaluates your site across Accessibility, Security, Privacy, Governance, HTML & Technical Standards, and ISO 27001 metrics.",
            icon: <Activity size={22} color="#0f172a" />
        },
        {
            id: 3,
            title: "Actionable Insights",
            desc: "Receive developers-ready reports with exact lines of code, severity rankings, and contextual remediation steps to fix issues fast.",
            icon: <Code size={22} color="#0f172a" />
        }
    ]

    return (
        <section id="steps" className="reveal container" style={{ padding: '80px 20px', borderTop: '1px solid #eaeaea' }}>
            <div className="section-title">
                <h2>How Auditium Works</h2>
                <p>A seamless, non-intrusive approach to auditing modern web applications at scale.</p>
            </div>

            <div className="steps-container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px', marginTop: '48px' }}>
                {steps.map((s) => (
                    <div className="card tech-card" key={s.id} style={{ position: 'relative' }}>
                        <div style={{ position: 'absolute', top: 24, right: 24, fontSize: '48px', fontWeight: 900, color: '#f1f5f9', lineHeight: 1 }}>
                            0{s.id}
                        </div>
                        <div className="icon-wrapper" style={{ position: 'relative', zIndex: 1 }}>
                            {s.icon}
                        </div>
                        <h3 style={{ position: 'relative', zIndex: 1, marginTop: '8px' }}>{s.title}</h3>
                        <p style={{ position: 'relative', zIndex: 1, marginTop: '12px' }}>{s.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Steps
