console.log("🚀 AUDIT BUTTON CLICKED");
import { useNavigate } from "react-router-dom";
import { useState } from 'react';
import { Globe, Mail, Shield, Eye, Lock, Zap, Award, Search, CheckCircle2 } from 'lucide-react';

const MODULES_CONFIG = [
  { id: 'accessibility', label: 'Accessibility', icon: <Eye size={20} />, color: '#6366f1', desc: 'WCAG 2.1 compliance check' },
  { id: 'security', label: 'Security', icon: <Shield size={20} />, color: '#ef4444', desc: 'Vulnerability & risk scan' },
  { id: 'privacy', label: 'Privacy', icon: <Lock size={20} />, color: '#f59e0b', desc: 'GDPR & data protection' },
  { id: 'governance', label: 'Governance', icon: <Globe size={20} />, color: '#10b981', desc: 'Brand & policy alignment' },
  { id: 'performance', label: 'Technical Standards', icon: <Zap size={20} />, color: '#3b82f6', desc: 'W3C & Lighthouse metrics' },
  { id: 'iso27001', label: 'ISO 27001', icon: <Award size={20} />, color: '#8b5cf6', desc: 'Information security audit' },
];

function AuditSection() {
  const [url, setUrl] = useState('');
  const [email, setEmail] = useState('');
  const [selectedModules, setSelectedModules] = useState(['accessibility', 'security', 'privacy']);
  const [isHovered, setIsHovered] = useState(null);

  const navigate = useNavigate();  // ✅ ADD HERE

  const toggleModule = (id) => {
    setSelectedModules(prev =>
      prev.includes(id) ? prev.filter(m => m !== id) : [...prev, id]
    );
  };

  const handleRunAudit = async () => {
    // Implementation for audit execution
    console.log("Running audit for:", url, email, selectedModules);
  }; const handleRunAudit = async () => {
    try {
      if (!url) {
        alert("Please enter a URL");
        return;
      }

      console.log("Sending to n8n:", url, email, selectedModules);

      const res = await fetch(https://auditium.app.n8n.cloud/webhook/audit", {
        method: "POST",
        headers: {
        "Content-Type": "application/json"
      },
        body: JSON.stringify({
          url: url,
          email: email,
          modules: selectedModules
        })
      });

    const data = await res.json();

    console.log("RESPONSE FROM N8N:", data);

    // Save for report page
    localStorage.setItem("latest_audit_report", JSON.stringify(data));

    // Navigate to report page
    navigate("/report");

  } catch (error) {
    console.error("Audit failed:", error);
    alert("Something went wrong. Check console.");
  }
};

return (
  <section id="audit" className="premium-audit-section" style={{ padding: '100px 20px', background: '#f8fafc' }}>
    <div className="container" style={{ maxWidth: '1000px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '60px' }}>
        <span style={{
          background: '#f1f5f9', color: '#6366f1', padding: '8px 16px', borderRadius: '100px',
          fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px'
        }}>Enterprise Web Auditing</span>
        <h2 style={{ fontSize: '42px', fontWeight: 900, color: '#0f172a', marginTop: '16px', letterSpacing: '-1.5px' }}>
          Ready to Audit Your Website?
        </h2>
        <p style={{ fontSize: '18px', color: '#64748b', maxWidth: '600px', margin: '16px auto 0', lineHeight: 1.6 }}>
          Select the compliance modules you wish to scan and enter your details below to receive a comprehensive audit report.
        </p>
      </div>

      <div className="audit-card-wrapper gradient-border-effect" style={{
        background: 'white', padding: '48px', borderRadius: '32px',
        boxShadow: '0 25px 60px -12px rgba(0,0,0,0.08)', position: 'relative'
      }}>
        <style>{`
                .gradient-border-effect::before {
                    content: "";
                    position: absolute;
                    inset: 0;
                    border-radius: 32px;
                    padding: 2.5px; 
                    background: linear-gradient(135deg, #7c3aed, #4f46e5, #0ea5e9);
                    -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
                    -webkit-mask-composite: xor;
                    mask-composite: exclude;
                    opacity: 0.4;
                    transition: opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1);
                }
                .gradient-border-effect:hover::before {
                    opacity: 1;
                }
            `}</style>
        {/* Input Part */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '48px' }}>
          <div className="input-group">
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: 700, color: '#1e293b', marginBottom: '10px' }}>
              <Globe size={16} color="#6366f1" /> Website URL
            </label>
            <input
              type="url"
              placeholder="https://example.com"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="audit-url-input"
            />
          </div>
          <div className="input-group">
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: 700, color: '#1e293b', marginBottom: '10px' }}>
              <Mail size={16} color="#6366f1" /> Email for Report
            </label>
            <input
              type="email"
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="audit-email-input"
            />
          </div>
        </div>

        {/* Modules Part */}
        <div style={{ marginBottom: '40px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a', marginBottom: '24px', textAlign: 'center' }}>Select Compliance Modules</h3>
          <div className="module-selection-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
            {MODULES_CONFIG.map((mod) => (
              <div
                key={mod.id}
                onClick={() => toggleModule(mod.id)}
                onMouseEnter={() => setIsHovered(mod.id)}
                onMouseLeave={() => setIsHovered(null)}
                style={{
                  padding: '24px', borderRadius: '24px', cursor: 'pointer', transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  background: selectedModules.includes(mod.id) ? `${mod.color}08` : '#f8fafc',
                  border: `2px solid ${selectedModules.includes(mod.id) ? mod.color : 'transparent'}`,
                  position: 'relative', overflow: 'hidden',
                  transform: isHovered === mod.id ? 'translateY(-4px)' : 'translateY(0)',
                  boxShadow: isHovered === mod.id ? '0 12px 30px -10px rgba(0,0,0,0.1)' : 'none'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div style={{
                    background: `${mod.color}15`, color: mod.color, width: '48px', height: '48px',
                    borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px'
                  }}>
                    {mod.icon}
                  </div>
                  {selectedModules.includes(mod.id) && (
                    <CheckCircle2 size={18} color={mod.color} />
                  )}
                </div>
                <h4 style={{ fontSize: '16px', fontWeight: 700, color: '#1e293b', marginBottom: '4px' }}>{mod.label}</h4>
                <p style={{ fontSize: '12px', color: '#64748b', margin: 0 }}>{mod.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div style={{ textAlign: 'center' }}>
          <button
            onClick={handleRunAudit}
            style={{
              padding: '18px 60px', borderRadius: '18px', background: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
              color: 'white', fontSize: '18px', fontWeight: 700, border: 'none', cursor: 'pointer',
              boxShadow: '0 15px 40px -10px rgba(99, 102, 241, 0.4)', transition: 'all 0.3s'
            }}
            onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-2px) scale(1.02)'; e.currentTarget.style.boxShadow = '0 20px 50px -10px rgba(99, 102, 241, 0.5)' }}
            onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0) scale(1)'; e.currentTarget.style.boxShadow = '0 15px 40px -10px rgba(99, 102, 241, 0.4)' }}
          >
            Launch Comprehensive Audit
          </button>
        </div>
      </div>
    </div>
  </section>
);
}

export default AuditSection;
