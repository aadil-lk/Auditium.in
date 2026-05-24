import { useNavigate } from "react-router-dom"

function Cta() {
    const navigate = useNavigate()

    return (
        <section className="reveal container" style={{ padding: '80px 20px', borderTop: '1px solid #eaeaea', borderBottom: '1px solid #eaeaea', marginBottom: '40px' }}>
            <div
                className="card tech-card"
                style={{
                    background: 'linear-gradient(135deg, #0f172a 0%, #312e81 100%)',
                    color: 'white',
                    textAlign: 'center',
                    padding: '80px 40px',
                    borderRadius: '32px',
                    boxShadow: '0 30px 60px -15px rgba(49, 46, 129, 0.4)',
                    position: 'relative',
                    overflow: 'hidden'
                }}
            >
                <div style={{ position: 'absolute', top: '-50%', left: '-10%', width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(124,58,237,0.3) 0%, rgba(255,255,255,0) 70%)', borderRadius: '50%', filter: 'blur(40px)', zIndex: 0 }}></div>
                <div style={{ position: 'absolute', bottom: '-50%', right: '-10%', width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(16,185,129,0.2) 0%, rgba(255,255,255,0) 70%)', borderRadius: '50%', filter: 'blur(40px)', zIndex: 0 }}></div>

                <h2 style={{ fontSize: '46px', fontWeight: 800, color: 'white', marginBottom: '20px', letterSpacing: '-1.5px', position: 'relative', zIndex: 1 }}>
                    Ready to Audit Your Web Infrastructure?
                </h2>
                <p style={{ color: '#e2e8f0', fontSize: '20px', maxWidth: '600px', margin: '0 auto 40px', lineHeight: 1.6, position: 'relative', zIndex: 1 }}>
                    Run your first comprehensive scan across Accessibility, HTML & Technical Standards,
                    SEO, Privacy, and Security in seconds. Join the modern standard.
                </p>

                <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', position: 'relative', zIndex: 1 }}>
                    <button
                        onClick={() => {
                            if (localStorage.getItem("isAuthenticated") === "true") {
                                navigate('/report')
                            } else {
                                navigate('/auth')
                            }
                        }}
                        style={{
                            background: 'white',
                            color: '#0f172a',
                            border: 'none',
                            padding: '16px 32px',
                            borderRadius: '8px',
                            fontSize: '16px',
                            fontWeight: 700,
                            cursor: 'pointer'
                        }}
                    >
                        Start Free Audit
                    </button>
                </div>
            </div>
        </section>
    )
}

export default Cta
