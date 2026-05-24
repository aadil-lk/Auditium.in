function TrustedBy() {
    const logos = [
        "TechCorp", "DataFlow", "GlobalSystems", "SecureNet",
        "CloudSync", "FinServe", "HealthProtect", "EduTech",
        "MediaGroup", "RetailPlus"
    ];

    return (
        <div style={{ padding: '60px 0', borderBottom: '1px solid #eaeaea', borderTop: '1px solid #eaeaea', overflow: 'hidden', background: '#f8fafc', marginTop: '40px' }}>
            <p style={{ textAlign: 'center', fontSize: '12px', fontWeight: 700, color: '#64748b', marginBottom: '40px', textTransform: 'uppercase', letterSpacing: '1.5px' }}>
                TRUSTED BY LEADING DIGITAL TEAMS
            </p>

            <div className="logo-slider">
                <div className="logo-track">
                    {[...logos, ...logos].map((logo, i) => (
                        <div key={i} className="logo-slide" style={{ margin: '0 40px', fontSize: '24px', fontWeight: 800, color: '#94a3b8', whiteSpace: 'nowrap' }}>
                            {logo}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default TrustedBy
