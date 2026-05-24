import { useState, useEffect } from "react"
import { mockData } from "../data/mockData"
import { useLocation, useNavigate } from "react-router-dom"
import { useToast } from "../components/Toast"
import { jsPDF } from "jspdf"
import { saveAudit as saveAuditToDB } from "../utils/saveAudit";

import {
    FileText,
    Download,
    CheckCircle2,
    AlertTriangle,
    XCircle,
    Trash2,
    RefreshCw,
    Shield,
    Eye,
    Zap,
    Globe,
    Lock,
    Award,
    Mail,
    Search,
    Sparkles,
    Loader2
} from 'lucide-react'

const MODULE_META = {
    accessibility: { label: "Accessibility", icon: <Eye size={20} />, color: "#6366f1", standard: "WCAG 2.1 Level AA" },
    security: { label: "Security", icon: <Shield size={20} />, color: "#ef4444", standard: "OWASP Top 10" },
    privacy: { label: "Privacy", icon: <Lock size={20} />, color: "#f59e0b", standard: "GDPR and Privacy" },
    governance: { label: "Governance", icon: <Globe size={20} />, color: "#10b981", standard: "GIGW 3.0" },
    performance: { label: "HTML & Technical Standards", icon: <Zap size={20} />, color: "#3b82f6", standard: "W3C Compliance" },
    iso27001: { label: "ISO 27001", icon: <Award size={20} />, color: "#8b5cf6", standard: "ISO 27001 Annex A" },
    seo: { label: "SEO", icon: <Search size={20} />, color: "#ec4899", standard: "Search Engine Optimization" },
}

const SEVERITY_CONFIG = {
    critical: { label: "Critical", icon: <XCircle size={14} />, bg: "#fef2f2", color: "#dc2626", border: "#fecaca" },
    warning: { label: "Warning", icon: <AlertTriangle size={14} />, bg: "#fffbeb", color: "#d97706", border: "#fde68a" },
    info: { label: "Info", icon: <CheckCircle2 size={14} />, bg: "#f0fdf4", color: "#16a34a", border: "#bbf7d0" },
}

function ScoreRing({ score, color }) {
    const r = 26, circ = 2 * Math.PI * r
    const dash = (score / 100) * circ
    return (
        <svg width="70" height="70" viewBox="0 0 70 70">
            <circle cx="35" cy="35" r={r} fill="none" stroke="#e2e8f0" strokeWidth="5" />
            <circle cx="35" cy="35" r={r} fill="none" stroke={color} strokeWidth="5"
                strokeDasharray={`${dash} ${circ}`} strokeLinecap="round"
                transform="rotate(-90 35 35)" />
            <text x="35" y="39" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">{score}</text>
        </svg>
    )
}

function SeverityBadge({ severity }) {
    const cfg = SEVERITY_CONFIG[severity] || SEVERITY_CONFIG.info
    return (
        <span className={`severity-badge severity-${severity}`}
            style={{ background: cfg.bg, color: cfg.color, border: `1px solid ${cfg.border}` }}>
            {cfg.icon} {cfg.label}
        </span>
    )
}

function ModuleCard({ moduleKey, data }) {
    const meta = MODULE_META[moduleKey]
    const open = true

    return (
        <div className={`module-card expanded`}>
            <div className={`module-card-header unknown`} style={{ cursor: 'default' }}>
                <div className="module-card-left">
                    <div className="module-icon" style={{ background: `${meta?.color}18`, color: meta?.color }}>
                        {meta?.icon}
                    </div>
                    <div>
                        <div className="module-name">{meta?.label}</div>
                        <div className="module-findings-count">{data?.issues?.length || 0} finding{data?.issues?.length !== 1 ? 's' : ''}</div>
                    </div>
                </div>
                <div className="module-card-right">
                    <ScoreRing score={data?.score || 0} color={meta?.color} />
                </div>
            </div>

            <div className="findings-list">
                {!data?.issues || data.issues.length === 0 ? (
                    <div className="no-findings"><CheckCircle2 size={16} color="#16a34a" /> No issues found</div>
                ) : data.issues.map((f, i) => (
                    <div className="finding-item" key={i}>
                        <div className="finding-top">
                            <SeverityBadge severity={f.severity} />
                            <span className="finding-title">{f.title}</span>
                        </div>
                        <p className="finding-detail">{f.detail}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

function generatePDF(report, reportUrl) {
    const doc = new jsPDF({ unit: "mm", format: "a4" })
    const pageW = doc.internal.pageSize.getWidth()
    const pageH = doc.internal.pageSize.getHeight()
    const margin = 18
    const maxW = pageW - margin * 2
    let y = margin
    const brand = "#4f46e5"

    function addWrappedText(text, fontSize, color, fontStyle = "normal", indent = 0) {
        doc.setFontSize(fontSize)
        doc.setTextColor(color)
        doc.setFont("helvetica", fontStyle)
        const lines = doc.splitTextToSize(text || "", maxW - indent)
        lines.forEach(line => {
            if (y > pageH - margin) { doc.addPage(); y = margin }
            doc.text(line, margin + indent, y)
            y += fontSize * 0.4 + 1
        })
        y += 1
    }

    function addDivider() {
        if (y > pageH - margin) { doc.addPage(); y = margin }
        doc.setDrawColor(220, 220, 235)
        doc.setLineWidth(0.2)
        doc.line(margin, y, pageW - margin, y)
        y += 4
    }

    function sectionHeading(text) {
        y += 3
        if (y > pageH - margin) { doc.addPage(); y = margin }
        doc.setFillColor(245, 243, 255)
        doc.roundedRect(margin, y - 5, maxW, 9, 2, 2, "F")
        doc.setFontSize(11)
        doc.setTextColor(79, 70, 229)
        doc.setFont("helvetica", "bold")
        doc.text(text, margin + 3, y)
        y += 7
    }

    doc.setFillColor(79, 70, 229)
    doc.rect(0, 0, pageW, 40, "F")
    doc.setFontSize(22)
    doc.setFont("helvetica", "bold")
    doc.setTextColor(255, 255, 255)
    doc.text("Audit Report", margin, 18)
    doc.setFontSize(10)
    doc.setFont("helvetica", "normal")
    doc.text(`Website: ${reportUrl || ""}`, margin, 27)
    doc.text(`Generated: ${new Date().toLocaleString()}`, margin, 33)
    const scoreText = `${report?.overallScore || 0}/100`
    doc.setFontSize(16)
    doc.setFont("helvetica", "bold")
    doc.setTextColor(255, 255, 255)
    doc.text(`Overall Score: ${scoreText}`, pageW - margin - 55, 24)
    y = 50

    addWrappedText("Executive Summary", 14, "#0f172a", "bold")
    addDivider()
    const summaryText = report?.summary || ""
    addWrappedText(summaryText, 10, "#374151", "normal")
    y += 4

    Object.entries(report?.modules || {}).forEach(([key, data]) => {
        const meta = MODULE_META[key]
        y += 4
        if (y > pageH - margin) { doc.addPage(); y = margin }
        doc.setFillColor(brand)
        doc.setDrawColor(brand)
        doc.roundedRect(margin, y - 5, maxW, 10, 2, 2, "F")
        doc.setFontSize(12)
        doc.setFont("helvetica", "bold")
        doc.setTextColor(255, 255, 255)
        doc.text(meta?.label || key, margin + 3, y + 1)
        doc.setFontSize(10)
        doc.text(`Score: ${data?.score || 0}/100`, pageW - margin - 30, y + 1)
        y += 10
        sectionHeading("Compliance Status")
        const statusColor = data?.score >= 80 ? "#16a34a" : "#dc2626"
        addWrappedText(data?.score >= 80 ? "COMPLIANT" : "NOT COMPLIANT", 11, statusColor, "bold")
        sectionHeading("Detailed Findings")
        if (!data?.issues || data.issues.length === 0) {
            addWrappedText("No issues found.", 10, "#374151")
        } else {
            data.issues.forEach(f => {
                const bullet = f.severity === "critical" ? "!" : f.severity === "warning" ? "*" : "-"
                addWrappedText(`${bullet}  ${f.title}`, 10, "#1e293b", "bold", 2)
                addWrappedText(f.detail || "", 9.5, "#64748b", "normal", 6)
            })
        }
        y += 4
        addDivider()
    })

    const totalPages = doc.internal.getNumberOfPages()
    for (let i = 1; i <= totalPages; i++) {
        doc.setPage(i)
        doc.setFontSize(8)
        doc.setTextColor(180, 180, 180)
        doc.setFont("helvetica", "normal")
        doc.text(`Auditium • Confidential • Page ${i} of ${totalPages}`, margin, pageH - 8)
        doc.text(reportUrl || "", pageW - margin, pageH - 8, { align: "right" })
    }
    doc.save(`Auditium_Audit_Report_${new Date().toISOString().slice(0, 10)}.pdf`)
}

const HISTORY_KEY = "auditium_history";

function saveAudit(url, report) {
    try {
        const existing = JSON.parse(localStorage.getItem(HISTORY_KEY)) || [];

        const newAudit = {
            id: Date.now(),
            url,
            date: new Date().toLocaleString(),
            overallScore: report?.overallScore || 0
        };

        // prevent duplicates (same URL immediately)
        const filtered = existing.filter(item => item.url !== url);

        const updated = [newAudit, ...filtered];

        localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
    } catch (err) {
        console.error("Error saving audit:", err);
    }
}

export default function Report() {
    const location = useLocation()
    const navigate = useNavigate()
    const [report, setReport] = useState(() => {
        try {
            const saved = localStorage.getItem('latest_audit_report');
            if (saved) return JSON.parse(saved).report;
        } catch (e) { }
        return null;
    })
    const [loading, setLoading] = useState(false)
    const [url, setUrl] = useState(() => {
        try {
            const saved = localStorage.getItem('latest_audit_report');
            if (saved) return JSON.parse(saved).url;
        } catch (e) { }
        return "";
    })
    const [timestamp, setTimestamp] = useState(() => {
        try {
            const saved = localStorage.getItem('latest_audit_report');
            if (saved) return JSON.parse(saved).date;
        } catch (e) { }
        return null;
    })
    const [inputUrl, setInputUrl] = useState("")
    const [inputEmail, setInputEmail] = useState("")
    const [emailError, setEmailError] = useState(false)
    const { showToast } = useToast()

    // Load specific audit from PastAudits navigation, or keep localStorage fallback
    useEffect(() => {
        const stateData = location.state?.auditData;
        if (stateData) {
            setReport(stateData.report || stateData);
            setUrl(stateData.url || "");
            setTimestamp(stateData.date || null);
        }
    }, [location.state]);

    const handleSubmit = async (e) => {
        e.preventDefault()
        setEmailError(false)

        if (!inputUrl.trim()) {
            return showToast("Please enter a valid URL to audit", "warning")
        }

        if (inputEmail.trim()) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(inputEmail.trim())) {
                setEmailError(true)
                return showToast("Please enter a valid email address", "error")
            }
        }

        setLoading(true)

        const finalUrl = inputUrl.trim();
        const dateStr = new Date().toLocaleString();

        setUrl(finalUrl);
        setTimestamp(dateStr);

        try {
            const res = await fetch("https://auditium.app.n8n.cloud/webhook/audit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    url: finalUrl,
                    email: inputEmail
                })
            });

            console.log("✅ n8n status:", res.status);

            const data = await res.json();
            console.log("RAW n8n:", data);

            // ✅ FIX: n8n already returns clean JSON directly
            const parsedReport = data;
            console.log("PARSED REPORT:", parsedReport);

            // ✅ SET DATA
            setReport(parsedReport);

            localStorage.setItem('latest_audit_report', JSON.stringify({
                url: finalUrl,
                report: parsedReport,
                date: dateStr
            }));

            // ✅ SAVE REAL DATA
            saveAudit(finalUrl, parsedReport);

            await saveAuditToDB({
                ...parsedReport,
                url: finalUrl
            });

        } catch (err) {
            console.error("❌ ERROR:", err);
        } finally {
            // ✅ ONLY ONE PLACE
            setLoading(false);
        }
    }

    return (
                <div className="report-page" id="report-printable">
                    {loading ? (
                        <div className="audit-loading">
                            <div className="scan-container">
                                <div className="scan-content">
                                    <div className="scan-block large"></div>
                                    <div className="scan-block medium"></div>
                                    <div className="scan-block small"></div>
                                    <div className="scan-block large"></div>
                                </div>
                                <div className="scan-line"></div>
                                <div className="scan-line"></div>
                                <div className="scan-line"></div>
                            </div>
                            <h2 style={{ fontSize: '32px', fontWeight: 800, color: '#0f172a', marginBottom: '12px', position: 'relative', zIndex: 1 }}>
                                Performing Deep Behavioral Analysis
                            </h2>
                            <p style={{ fontSize: '18px', color: '#64748b', maxWidth: '550px', lineHeight: '1.6', position: 'relative', zIndex: 1 }}>
                                Auditing <span style={{ color: '#7c3aed', fontWeight: 600 }}>{inputUrl}</span> across 7 compliance modules...
                            </p>
                        </div>
                    ) : !report ? (
                        <>
                            <header className="report-header no-print-hide">
                                <div>
                                    <h1 className="report-title">
                                        <FileText size={26} style={{ color: '#7c3aed' }} />
                                        Audit
                                    </h1>
                                </div>
                            </header>

                            <div className="audit-launch-card no-print-hide" style={{ padding: '60px 48px' }}>
                                <div className="audit-launch-glow" />
                                <div style={{ position: 'absolute', top: '10%', right: '5%', opacity: 0.4 }} className="float-anim">
                                    <Sparkles size={40} color="#7c3aed" />
                                </div>
                                <div className="audit-launch-header">
                                    <div className="audit-launch-icon-ring" style={{ width: '80px', height: '80px', borderRadius: '24px', background: 'linear-gradient(135deg, #7c3aed, #4f46e5)', marginBottom: '24px' }}>
                                        <Search size={32} color="white" />
                                    </div>
                                    <h2 className="audit-launch-title" style={{ fontSize: '32px', marginBottom: '12px' }}>Initiate New Audit</h2>
                                    <p className="audit-launch-sub" style={{ fontSize: '17px', maxWidth: '550px' }}>
                                        Deploy our AI-driven scanner to evaluate compliance across 7 domains including <strong>WCAG</strong>, <strong>OWASP</strong>, and <strong>ISO 27001</strong>.
                                    </p>
                                </div>
                                <form onSubmit={handleSubmit} className="audit-launch-form" style={{ gap: '24px' }} noValidate>
                                    <div className="audit-field-group">
                                        <label className="audit-field-label" style={{ fontSize: '15px' }}><Globe size={16} /> Target Website URL</label>
                                        <div className="audit-input-row">
                                            <input
                                                className="audit-url-input"
                                                type="url"
                                                placeholder="https://your-website.com"
                                                value={inputUrl}
                                                onChange={e => setInputUrl(e.target.value)}
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="audit-field-group">
                                        <label className="audit-field-label" style={{ fontSize: '15px' }}><Mail size={16} /> Recipient Email <span className="audit-optional">(optional)</span></label>
                                        <div className="audit-input-row">
                                            <input
                                                className="audit-email-input"
                                                type="email"
                                                placeholder="you@company.com"
                                                value={inputEmail}
                                                onChange={e => {
                                                    setInputEmail(e.target.value)
                                                    if (emailError) setEmailError(false)
                                                }}
                                            />
                                        </div>
                                        {emailError && (
                                            <div style={{ color: '#dc2626', fontSize: '13px', marginTop: '6px', fontWeight: 500 }}>
                                                Please enter a valid email address
                                            </div>
                                        )}
                                    </div>
                                    <button type="submit" className="audit-run-btn" style={{ padding: '18px', borderRadius: '16px', fontSize: '17px', marginTop: '12px' }}>
                                        <Sparkles size={18} />
                                        Launch Enterprise Audit
                                    </button>
                                </form>
                            </div>
                        </>
                    ) : (
                        <>
                            <header className="report-header no-print-hide">
                                <div>
                                    <h1 className="report-title">
                                        <FileText size={26} style={{ color: '#7c3aed' }} />
                                        Audit
                                    </h1>
                                    {url && <p className="report-url">Target: <span>{url}</span></p>}
                                    {timestamp && <p style={{ fontSize: '13px', color: '#94a3b8', marginTop: '6px', fontWeight: 500 }}>Last scanned at: {timestamp}</p>}
                                </div>
                                <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }} className="no-print-hide">
                                    <button
                                        className="new-scan-primary-btn"
                                        onClick={() => {
                                            setReport(null);
                                            setUrl("");
                                            setTimestamp(null);
                                            localStorage.removeItem('latest_audit_report');
                                            setInputUrl("");
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.transform = 'translateY(-2px)';
                                            e.currentTarget.style.boxShadow = '0 15px 30px -5px rgba(124, 58, 237, 0.6)';
                                            e.currentTarget.style.filter = 'brightness(1.1)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.transform = 'translateY(0)';
                                            e.currentTarget.style.boxShadow = '0 10px 25px -5px rgba(124, 58, 237, 0.4)';
                                            e.currentTarget.style.filter = 'brightness(1)';
                                        }}
                                        style={{
                                            background: 'linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%)',
                                            color: 'white',
                                            padding: '12px 28px',
                                            borderRadius: '12px',
                                            fontSize: '15px',
                                            fontWeight: 700,
                                            border: 'none',
                                            cursor: 'pointer',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '8px',
                                            boxShadow: '0 10px 25px -5px rgba(124, 58, 237, 0.4)',
                                            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                                        }}
                                    >
                                        <Search size={16} /> New Scan
                                    </button>
                                    <button
                                        className="pdf-btn-primary no-print-hide"
                                        onClick={() => report && generatePDF(report, url)}
                                        style={{
                                            padding: '12px 20px',
                                            borderRadius: '10px',
                                            background: '#f8fafc',
                                            border: '1px solid #e2e8f0',
                                            color: '#475569',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '8px',
                                            fontWeight: 600,
                                            cursor: 'pointer'
                                        }}
                                    >
                                        <Download size={16} /> Download PDF
                                    </button>
                                </div>
                            </header>

                            <div className="report-main-card">
                                <div className="report-card-top">
                                    <div className="report-card-title-group">
                                        <h2 className="report-card-title">Audit Report</h2>
                                        <span className="report-card-score-chip" style={{
                                            color: report?.overallScore >= 90 ? '#16a34a' : report?.overallScore >= 70 ? '#d97706' : '#dc2626',
                                            background: report?.overallScore >= 90 ? '#f0fdf4' : report?.overallScore >= 70 ? '#fffbeb' : '#fef2f2',
                                            border: `1px solid ${report?.overallScore >= 90 ? '#bbf7d0' : report?.overallScore >= 70 ? '#fde68a' : '#fecaca'}`,
                                        }}>
                                            Score: {report?.overallScore || 0}/100
                                        </span>
                                    </div>
                                </div>
                                <div className="exec-summary-box" style={{ paddingBottom: '24px' }}>
                                    <p className="exec-summary-text">{report?.summary}</p>
                                </div>
                                <div className="detailed-report-body">
                                    {Object.entries(report?.modules || {}).map(([key, data]) => (
                                        <ModuleCard key={key} moduleKey={key} data={data} />
                                    ))}
                                </div>
                </div>
            </>
        )}
    </div>
    )
}
