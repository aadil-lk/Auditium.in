import { HelpCircle, Layers, Lightbulb, Search, CheckCircle2 } from 'lucide-react'

function AuditEducation() {
    return (
        <div id="audit-guide" style={{ padding: '100px 0', backgroundColor: '#ffffff' }}>
            <div className="container">
                {/* Section 1: What is a Web Audit? */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '64px', marginBottom: '80px', alignItems: 'center' }}>
                    <div style={{ flex: '1', minWidth: '320px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#4f46e5', fontWeight: 700, fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '16px' }}>
                            <HelpCircle size={20} />
                            <span>The Basics</span>
                        </div>
                        <h2 style={{ fontSize: '42px', fontWeight: 900, color: '#0f172a', marginBottom: '24px', letterSpacing: '-1.5px', lineHeight: 1.1 }}>
                            What is a Web Audit and Why it Matters?
                        </h2>
                        <p style={{ fontSize: '18px', color: '#4b5563', lineHeight: 1.7, marginBottom: '24px' }}>
                            A web audit is a comprehensive evaluation of your website's technical health, security, and compliance. Think of it as a <strong>"full-body checkup"</strong> for your digital infrastructure.
                        </p>
                    </div>
                    <div style={{ flex: '1', minWidth: '320px', backgroundColor: '#f9fafb', padding: '48px', borderRadius: '32px', border: '1px solid #e5e7eb' }}>
                        <h3 style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a', marginBottom: '32px' }}>Why are they necessary?</h3>
                        <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            {[
                                "Legal Compliance (ADA, WCAG, GDPR, CCPA)",
                                "Security Vulnerability Mitigation",
                                "Optimized Search Engine Rankings (SEO)",
                                "Enhanced User Experience and Brand Trust",
                                "Continuous Monitoring for Drift and Degradation"
                            ].map((item, i) => (
                                <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '16px', color: '#374151', fontWeight: 500 }}>
                                    <CheckCircle2 size={20} color="#10b981" style={{ flexShrink: 0, marginTop: '2px' }} />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Section 2: The 7 Frameworks (MOVED TO TOP) */}
                <div style={{ backgroundColor: '#0f172a', borderRadius: '48px', padding: '80px', color: 'white', marginBottom: '120px', position: 'relative', overflow: 'hidden' }}>
                    <div style={{ position: 'absolute', top: '-10%', right: '-10%', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(124,58,237,0.2) 0%, rgba(0,0,0,0) 70%)', filter: 'blur(50px)' }}></div>
                    <div style={{ position: 'relative', zIndex: 1, marginBottom: '48px' }}>
                        <h2 style={{ fontSize: '42px', fontWeight: 900, marginBottom: '24px', letterSpacing: '-1.5px' }}>The 7 Pillars of Auditium</h2>
                        <p style={{ fontSize: '18px', color: '#94a3b8', maxWidth: '750px', lineHeight: 1.7 }}>
                            Our platform is built upon 7 standardized frameworks used by the world's most sophisticated engineering teams to maintain compliance at scale.
                        </p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '40px', position: 'relative', zIndex: 1 }}>
                        {[
                            "Accessibility (WCAG 2.1)",
                            "Security (OWASP Top 10)",
                            "Privacy (GDPR/CCPA)",
                            "Governance (Corporate Policy)",
                            "HTML & Technical Standards (W3C)",
                            "ISO 27001 (Control Mapping)",
                            "SEO & Content Strategy"
                        ].map((framework, i) => (
                            <button key={i} style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '16px',
                                padding: '20px 24px',
                                backgroundColor: 'rgba(255, 255, 255, 0.03)',
                                border: '1px solid rgba(255, 255, 255, 0.1)',
                                borderRadius: '16px',
                                color: 'white',
                                fontSize: '16px',
                                fontWeight: 600,
                                cursor: 'default',
                                transition: 'all 0.3s ease',
                                textAlign: 'left',
                                width: '100%',
                            }}
                                onMouseOver={(e) => {
                                    e.currentTarget.style.backgroundColor = 'rgba(124, 58, 237, 0.15)'
                                    e.currentTarget.style.borderColor = 'rgba(124, 58, 237, 0.5)'
                                    e.currentTarget.style.transform = 'translateY(-4px)'
                                    e.currentTarget.style.boxShadow = '0 10px 25px -5px rgba(124, 58, 237, 0.4)'
                                }}
                                onMouseOut={(e) => {
                                    e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.03)'
                                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)'
                                    e.currentTarget.style.transform = 'translateY(0)'
                                    e.currentTarget.style.boxShadow = 'none'
                                }}
                            >
                                <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#8b5cf6', boxShadow: '0 0 10px #8b5cf6', flexShrink: 0 }}></div>
                                <span>{framework}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Section: How do we audit the 7 Pillars with just a URL? */}
                <div style={{ marginBottom: '120px', padding: '72px 64px', backgroundColor: '#f8fafc', borderRadius: '48px', border: '1px solid #e2e8f0' }}>
                    <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 64px' }}>
                        <h2 style={{ fontSize: '40px', fontWeight: 900, color: '#0f172a', marginBottom: '20px', letterSpacing: '-1.5px', lineHeight: 1.1 }}>
                            How do we audit the 7 Pillars<br />with just a URL?
                        </h2>
                        <p style={{ fontSize: '18px', color: '#64748b', lineHeight: 1.7 }}>
                            Our proprietary engine performs <strong style={{ color: '#0f172a' }}>Sub-Second Behavioral Analysis</strong>. We don't need your source code — we evaluate how your site speaks to the world.
                        </p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
                        {[
                            {
                                num: '1',
                                title: 'Accessibility (WCAG 2.1)',
                                color: '#3b82f6',
                                bg: '#dbeafe',
                                items: [
                                    { label: 'DOM Semantic Scan', text: 'We analyze the tree structure for proper heading hierarchy and landmark regions.' },
                                    { label: 'Interactive State Test', text: 'Simulates keyboard-only navigation to find focus traps and non-tabbable elements.' },
                                    { label: 'Color Contrast API', text: 'Calculates luminosity ratios of text against background colors in real-time.' }
                                ]
                            },
                            {
                                num: '2',
                                title: 'Security (OWASP Top 10)',
                                color: '#3b82f6',
                                bg: '#dbeafe',
                                items: [
                                    { label: 'Header & SSL Audit', text: 'Verifies CSP, HSTS, and TLS 1.3 configurations for interception prevention.' },
                                    { label: 'JS Vulnerability Check', text: 'Identifies known CVEs in public dependencies like outdated jQuery or React.' },
                                    { label: 'Endpoint Discovery', text: 'Maps exposed API endpoints and sensitive file paths (.env, .git) visibility.' }
                                ]
                            },
                            {
                                num: '3',
                                title: 'Privacy (GDPR/CCPA)',
                                color: '#3b82f6',
                                bg: '#dbeafe',
                                items: [
                                    { label: 'Tracker Identification', text: 'Intercepts network requests to inventory all third-party pixels and tracking scripts.' },
                                    { label: 'Cookie Lifecycle', text: 'Analyzes SameSite and Secure flags to ensure user data isn\'t leaked cross-site.' },
                                    { label: 'PII Form Detection', text: 'Flags unencrypted inputs that collect sensitive data without proper encryption.' }
                                ]
                            },
                            {
                                num: '4',
                                title: 'Governance & Policy',
                                color: '#3b82f6',
                                bg: '#dbeafe',
                                items: [
                                    { label: 'Visual Asset Check', text: 'Computer vision ensures logos and brand colors meet corporate identity standards.' },
                                    { label: 'Copyright Sync', text: 'Automatically flags outdated year-stamps and expired legal disclaimers in footers.' },
                                    { label: 'Language Enforcement', text: 'Scans content for prohibited competitive terms or non-compliant claims.' }
                                ]
                            },
                            {
                                num: '5',
                                title: 'HTML & Technical Standards (W3C Compliance)',
                                color: '#3b82f6',
                                bg: '#dbeafe',
                                items: [
                                    { label: 'Render Path Analysis', text: 'Measures Largest Contentful Paint (LCP) and Cumulative Layout Shift (CLS).' },
                                    { label: 'Asset Bloat Detection', text: 'Identifies oversized images and unminified CSS that slow down mobile users.' },
                                    { label: 'Server Response Time', text: 'Tracks Time to First Byte (TTFB) across global edge locations.' }
                                ]
                            },
                            {
                                num: '6',
                                title: 'ISO 27001 Mapping',
                                color: '#3b82f6',
                                bg: '#dbeafe',
                                items: [
                                    { label: 'Control Verification', text: 'Converts technical findings into specific ISO Annex A compliance scores.' },
                                    { label: 'Asset Inventory', text: 'Generates an automated registry of all assets found under the domain.' },
                                    { label: 'Drift Monitoring', text: 'Alerts when a configuration change breaks an established security control.' }
                                ]
                            },
                            {
                                num: '7',
                                title: 'SEO & Content',
                                color: '#3b82f6',
                                bg: '#dbeafe',
                                items: [
                                    { label: 'Crawlability Map', text: 'Verifies Sitemap.xml and Robots.txt for optimal search engine indexing.' },
                                    { label: 'Meta & Schema Audit', text: 'Checks JSON-LD structured data and OpenGraph tags for social sharing.' },
                                    { label: 'Mobile-First Scoring', text: 'Tests layout stability on 320px viewports to match Google\'s indexing priority.' }
                                ]
                            }
                        ].map((pillar, idx) => (
                            <div key={idx} style={{
                                backgroundColor: 'white',
                                borderRadius: '24px',
                                padding: '36px 32px',
                                border: '1px solid #e2e8f0',
                                boxShadow: '0 4px 6px -1px rgba(0,0,0,0.04)',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '20px',
                                transition: 'all 0.3s ease'
                            }}
                                onMouseOver={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-4px)'
                                    e.currentTarget.style.borderColor = pillar.color
                                    e.currentTarget.style.boxShadow = `0 20px 40px -10px ${pillar.color}30`
                                }}
                                onMouseOut={(e) => {
                                    e.currentTarget.style.transform = 'translateY(0)'
                                    e.currentTarget.style.borderColor = '#e2e8f0'
                                    e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0,0,0,0.04)'
                                }}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                                    <div style={{ width: '40px', height: '40px', borderRadius: '12px', backgroundColor: pillar.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '15px', fontWeight: 900, color: pillar.color, flexShrink: 0 }}>
                                        {pillar.num}
                                    </div>
                                    <h3 style={{ fontSize: '17px', fontWeight: 800, color: pillar.color, lineHeight: 1.2, margin: 0 }}>{pillar.title}</h3>
                                </div>
                                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                    {pillar.items.map((item, i) => (
                                        <li key={i}>
                                            <div style={{ fontWeight: 700, color: '#0f172a', fontSize: '14px', marginBottom: '4px' }}>{item.label}</div>
                                            <div style={{ fontSize: '13px', color: '#64748b', lineHeight: 1.6 }}>{item.text}</div>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Section 4: SEO Deep Dive */}
                <div style={{ display: 'flex', flexWrap: 'wrap-reverse', gap: '64px', alignItems: 'center' }}>
                    <div style={{ flex: '1', minWidth: '320px', display: 'flex', flexDirection: 'column', gap: '24px' }}>

                        {/* ANIMATED CSS CHART instead of an image */}
                        <div style={{
                            width: '100%',
                            height: '320px',
                            backgroundColor: '#0f172a',
                            borderRadius: '32px',
                            padding: '40px',
                            boxSizing: 'border-box',
                            position: 'relative',
                            overflow: 'hidden',
                            boxShadow: '0 25px 50px -12px rgba(16, 185, 129, 0.25)',
                            display: 'flex',
                            alignItems: 'flex-end',
                            justifyContent: 'space-between',
                            gap: '12px'
                        }}>
                            {/* Grid Lines */}
                            <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px)', backgroundSize: '100% 40px', zIndex: 0 }}></div>

                            {/* Floating Stats bubble */}
                            <div className="float-up" style={{ position: 'absolute', top: '30px', right: '30px', backgroundColor: 'rgba(16, 185, 129, 0.2)', border: '1px solid #10b981', color: '#34d399', padding: '12px 20px', borderRadius: '20px', fontWeight: 800, backdropFilter: 'blur(10px)', zIndex: 2, display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Lightbulb size={18} /> +342% Traffic
                            </div>

                            {/* Animated Bars */}
                            {[40, 65, 45, 80, 55, 95, 75, 90].map((height, i) => (
                                <div key={i} style={{
                                    flex: 1,
                                    maxWidth: '40px',
                                    height: '0%',
                                    backgroundColor: i === 7 ? '#10b981' : 'rgba(16, 185, 129, 0.3)',
                                    borderRadius: '8px 8px 0 0',
                                    animation: `growUp${i} 1s ease-out forwards ${i * 0.15}s`,
                                    position: 'relative',
                                    zIndex: 1
                                }}>
                                    <style>{`
                                        @keyframes growUp${i} { to { height: ${height}%; } }
                                    `}</style>
                                </div>
                            ))}
                            {/* Line graph overlay concept */}
                            <svg style={{ position: 'absolute', top: '40px', right: '40px', bottom: '40px', left: '40px', zIndex: 0, opacity: 0.5, pointerEvents: 'none' }} viewBox="0 0 100 100" preserveAspectRatio="none">
                                <path d="M0,85 Q25,30 50,50 T100,10" fill="none" stroke="#34d399" strokeWidth="2.5" vectorEffect="non-scaling-stroke" style={{ strokeDasharray: 200, strokeDashoffset: 200, animation: 'drawPath 2s ease-out forwards 1s' }} />
                            </svg>
                        </div>

                        <div style={{ backgroundColor: '#f0fdf4', padding: '32px', borderRadius: '24px', border: '1px solid #dcfce7' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#16a34a', fontWeight: 700, fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '16px' }}>
                                <Lightbulb size={20} />
                                <span>SEO Advantage</span>
                            </div>
                            <p style={{ color: '#166534', fontWeight: 500, fontSize: '16px', lineHeight: 1.6 }}>
                                Proper SEO isn't just about keywords; it's about making your site discoverable and authoritative in the eyes of search algorithms.
                            </p>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
                            {[
                                { title: "Organic Growth", text: "Long-term traffic without constant ad spending." },
                                { title: "Brand Credibility", text: "Top-ranking sites are perceived as industry leaders." },
                                { title: "Higher CTR", text: "Optimized snippets drive more clicks per thousand views." },
                                { title: "User Persistence", text: "SEO-friendly sites tend to keep users engaged longer." }
                            ].map((adv, i) => (
                                <div key={i} style={{ padding: '24px', border: '1px solid #f1f5f9', borderRadius: '20px' }}>
                                    <h5 style={{ fontWeight: 800, color: '#0f172a', marginBottom: '8px' }}>{adv.title}</h5>
                                    <p style={{ fontSize: '14px', color: '#64748b' }}>{adv.text}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div style={{ flex: '1', minWidth: '320px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#4f46e5', fontWeight: 700, fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '16px' }}>
                            <Search size={20} />
                            <span>Technical SEO</span>
                        </div>
                        <h2 style={{ fontSize: '42px', fontWeight: 900, color: '#0f172a', marginBottom: '24px', letterSpacing: '-1.5px' }}>
                            How is SEO Audited?
                        </h2>
                        <p style={{ fontSize: '18px', color: '#4b5563', lineHeight: 1.7, marginBottom: '24px' }}>
                            Our SEO audit engine looks beyond the surface to verify that search engines can easily parse and index your content.
                        </p>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            {[
                                { label: "Sitemap & Robots.txt Verification", desc: "Ensuring crawlers can find and navigate your content." },
                                { label: "Meta & Header Hierarchy", desc: "Validating H1-H6 tags and meta descriptions for relevance." },
                                { label: "Mobile-First Responsiveness", desc: "Checking layout stability across all device form factors." },
                                { label: "Media Optimization", desc: "Verifying Alt text and image compression for faster indexing." }
                            ].map((item, i) => (
                                <div key={i}>
                                    <div style={{ fontWeight: 700, color: '#0f172a', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#4f46e5' }}></div>
                                        {item.label}
                                    </div>
                                    <div style={{ fontSize: '14px', color: '#64748b', marginLeft: '14px', marginTop: '4px' }}>{item.desc}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            <style>{`
                @keyframes drawPath {
                    to { stroke-dashoffset: 0; }
                }
                @keyframes float-up {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-10px); }
                }
                .float-up {
                    animation: float-up 3s ease-in-out infinite;
                }
            `}</style>
        </div>
    )
}

export default AuditEducation
