import { Star } from 'lucide-react'

function Testimonials() {
    const reviews = [
        {
            text: "Auditium caught triple the Accessibility logic issues our other enterprise scanner missed. It's now baked right into our daily release pipeline.",
            author: "Sarah J.",
            role: "Lead Accessibility Engineer"
        },
        {
            text: "Since making the switch, our ISO 27001 evidence gathering and Governance reporting went from weeks of effort to a single API call.",
            author: "Michael T.",
            role: "VP of Engineering & Security"
        },
        {
            text: "Incredible technical depth for the HTML & Technical Standards module. It accurately traced render-blocking unoptimized scripts we spent weeks looking for.",
            author: "Elena R.",
            role: "Senior System Architect"
        }
    ]

    return (
        <section className="reveal container" style={{ padding: '100px 20px', borderTop: '1px solid #eaeaea' }}>
            <div className="section-title">
                <h2>Trusted by Engineering Teams</h2>
                <p>Thousands of developers rely on our exhaustive compliance reporting platform.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px', marginTop: '48px', alignItems: 'start' }}>
                {reviews.map((r, i) => (
                    <div
                        className="card tech-card"
                        key={i}
                        style={{
                            padding: '40px 32px',
                            marginTop: i === 1 ? '40px' : i === 2 ? '80px' : '0'
                        }}
                    >
                        <div style={{ display: 'flex', gap: '4px', marginBottom: '24px' }}>
                            {[...Array(5)].map((_, n) => (
                                <Star key={n} size={18} fill="#f59e0b" color="#f59e0b" />
                            ))}
                        </div>
                        <p style={{ fontStyle: 'italic', color: '#334155', flexGrow: 1, fontSize: '16px', lineHeight: 1.6 }}>
                            "{r.text}"
                        </p>
                        <div style={{ marginTop: '24px', borderTop: '1px solid #f1f5f9', paddingTop: '20px' }}>
                            <div style={{ fontWeight: 700, color: '#0f172a' }}>{r.author}</div>
                            <div style={{ fontSize: '13px', color: '#64748b' }}>{r.role}</div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Testimonials
