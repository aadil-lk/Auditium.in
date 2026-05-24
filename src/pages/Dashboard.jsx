import { useState, useEffect } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { logout } from "../auth"
import { mockData } from "../data/mockData"

import { Eye, Shield, Lock, Globe, Zap, Award, Search, ArrowUpRight, AlertCircle } from 'lucide-react'

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    ArcElement
} from 'chart.js'

import { Bar, Radar, Doughnut } from 'react-chartjs-2'

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    ArcElement
)

const PILLAR_DEF = [
    { key: 'accessibility', label: 'Accessibility', icon: Eye, color: '#6366f1', desc: 'WCAG 2.1 compliance' },
    { key: 'security', label: 'Security', icon: Shield, color: '#ef4444', desc: 'Vulnerability scans' },
    { key: 'privacy', label: 'Privacy', icon: Lock, color: '#f59e0b', desc: 'GDPR & CCPA tracking' },
    { key: 'governance', label: 'Governance', icon: Globe, color: '#10b981', desc: 'Brand & policies' },
    { key: 'performance', label: 'HTML & Technical Standards', icon: Zap, color: '#3b82f6', desc: 'W3C Compliance' },
    { key: 'iso27001', label: 'ISO 27001', icon: Award, color: '#8b5cf6', desc: 'Information Security' },
    { key: 'seo', label: 'SEO', icon: Search, color: '#ec4899', desc: 'Search engine config' }
]

function Dashboard() {
    const location = useLocation()
    const navigate = useNavigate()

    // Helper: reconstruct flat Firebase data into nested modules
    function reconstructReport(raw) {
        if (!raw) return null;
        if (raw.modules) return raw; // already nested
        if (raw.overallScore === undefined) return raw;
        return {
            ...raw,
            modules: {
                accessibility: { score: raw.accessibility || 0, issues: [] },
                security: { score: raw.security || 0, issues: [] },
                privacy: { score: raw.privacy || 0, issues: [] },
                governance: { score: raw.governance || 0, issues: [] },
                performance: { score: raw.performance || 0, issues: [] },
                iso27001: { score: raw.iso27001 || 0, issues: [] },
                seo: { score: raw.seo || 0, issues: [] },
            }
        };
    }

    // Determine initial data source: navigation state first, then localStorage
    function getInitialData() {
        const nav = location.state;
        if (nav && (nav.report || nav.url)) {
            return { report: reconstructReport(nav.report || nav), url: nav.url || "", date: nav.date || null };
        }
        try {
            const saved = localStorage.getItem('latest_audit_report');
            if (saved) {
                const parsed = JSON.parse(saved);
                return { report: parsed.report || null, url: parsed.url || "", date: parsed.date || null };
            }
        } catch (e) {}
        return { report: null, url: "", date: null };
    }

    const initial = getInitialData();
    const [report, setReport] = useState(initial.report);
    const [url, setUrl] = useState(initial.url);
    const [timestamp, setTimestamp] = useState(initial.date);

    // Update when navigating from PastAudits with different audit
    useEffect(() => {
        const nav = location.state;
        if (nav && (nav.report || nav.url)) {
            const finalReport = reconstructReport(nav.report || nav);
            console.log("DASHBOARD REPORT (from navigation):", finalReport);
            setReport(finalReport);
            setUrl(nav.url || finalReport?.url || "");
            setTimestamp(nav.date || null);
        }
    }, [location.state]);

    // Listen for localStorage changes (new audit from Report page)
    useEffect(() => {
        const handleStorageChange = () => {
            // Don't overwrite navigation state with localStorage
            if (location.state?.report) return;
            try {
                const saved = localStorage.getItem('latest_audit_report');
                if (saved) {
                    const parsed = JSON.parse(saved);
                    setReport(parsed.report);
                    setUrl(parsed.url);
                    setTimestamp(parsed.date);
                }
            } catch(e) {}
        };
        window.addEventListener('storage', handleStorageChange);
        if (!location.state?.report) handleStorageChange();
        
        return () => window.removeEventListener('storage', handleStorageChange);
    }, [location.state]);

    // ✅ FIXED LOGOUT
    const handleLogout = async () => {
        await logout()
        alert("Logged out")
        navigate("/auth")
    }

    // LocalStorage for audit data removed as per strict rules

    const activePillars = PILLAR_DEF.map(def => {
        const mod = report?.modules?.[def.key]
        return {
            ...def,
            score: mod?.score || 0,
            issues: mod?.issues?.length || 0,
        }
    })

    const totalIssues = activePillars.reduce((sum, p) => sum + p.issues, 0)

    const radarData = {
        labels: activePillars.map(p => p.label),
        datasets: [{
            label: 'Compliance Score',
            data: activePillars.map(p => p.score),
            backgroundColor: 'rgba(124, 58, 237, 0.2)',
            borderColor: '#7c3aed',
            borderWidth: 2,
        }]
    }

    const radarOptions = {
        scales: {
            r: {
                angleLines: { color: '#e2e8f0' },
                grid: { color: '#e2e8f0' },
                pointLabels: { font: { size: 14, family: 'Inter', weight: 600 }, color: '#1f2937' },
                ticks: { display: false, min: 0, max: 100 }
            }
        },
        plugins: { 
            legend: { display: false },
            tooltip: { backgroundColor: '#111827', titleColor: '#f9fafb', bodyColor: '#f9fafb', bodyFont: { size: 14 }, padding: 12 }
        },
        maintainAspectRatio: false
    }

    const doughnutData = {
        labels: activePillars.map(p => p.label),
        datasets: [{
            data: activePillars.map(p => p.issues),
            backgroundColor: activePillars.map(p => p.color),
            borderWidth: 0
        }]
    }

    const doughnutOptions = {
        cutout: '75%',
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false
            },
            tooltip: { backgroundColor: '#111827', titleColor: '#f9fafb', bodyColor: '#f9fafb', bodyFont: { size: 14 }, padding: 12 }
        }
    }

    const barData = {
        labels: activePillars.map(p =>
            p.key === 'performance' ? ["HTML & Technical", "Standards"] : p.label
        ),
        datasets: [{
            data: activePillars.map(p => p.issues),
            backgroundColor: '#7c3aed',
            barPercentage: 0.6,
            categoryPercentage: 0.7
        }]
    }

    const barOptions = {
        plugins: { 
            legend: { display: false },
            tooltip: { backgroundColor: '#111827', titleColor: '#f9fafb', bodyColor: '#f9fafb', bodyFont: { size: 14 }, padding: 12 }
        },
        scales: {
            y: {
                beginAtZero: true,
                grid: { color: '#e2e8f0' },
                border: { dash: [4, 4] },
                ticks: { color: '#374151', font: { size: 13, weight: 600 } }
            },
            x: {
                grid: { display: false },
                ticks: {
                    align: 'center',
                    maxRotation: 0,
                    minRotation: 0,
                    font: { size: 13, weight: 600 },
                    color: '#1f2937'
                }
            }
        },
        maintainAspectRatio: false
    }

    return (
        <>
            <header className="dashboard-header">
                <div>
                    <h1 style={{ fontSize: '38px', fontWeight: 800, color: '#0f172a', letterSpacing: '-1.5px', marginBottom: '8px' }}>Compliance Overview</h1>
                    <p style={{ color: '#64748b', fontSize: '18px', fontWeight: 500 }}>Overview for: <span style={{ color: '#7c3aed', fontWeight: 700 }}>{url || "No website audited yet"}</span></p>
                    {timestamp && url && <p style={{ fontSize: '13px', color: '#94a3b8', marginTop: '6px', fontWeight: 500 }}>Last scanned at: {timestamp}</p>}
                </div>
                {report ? (
                    <div className="overall-score-badge">
                        <div className="score-circle">{report.overallScore}</div>
                        <div>
                            <div style={{ fontSize: '12px', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '6px' }}>Overall Score</div>
                            <div style={{ fontSize: '20px', fontWeight: 800, color: report.overallScore >= 80 ? '#16a34a' : '#d97706', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: report.overallScore >= 80 ? '#16a34a' : '#d97706', boxShadow: `0 0 10px ${report.overallScore >= 80 ? '#16a34a80' : '#d9770680'}` }} />
                                {report.overallScore >= 80 ? 'Excellent' : 'Good'}
                            </div>
                        </div>
                    </div>
                ) : (
                    <div style={{ background: '#fffbeb', border: '1px solid #fde68a', color: '#92400e', padding: '16px 24px', borderRadius: '16px', fontSize: '15px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '12px', boxShadow: '0 4px 15px rgba(245, 158, 11, 0.1)' }}>
                        <AlertCircle size={20} />
                        Please run a scan to see your website overview
                    </div>
                )}
            </header>

            {/* 7 PILLARS SCORE CARDS */}
            <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', marginBottom: '40px', opacity: report ? 1 : 0.6 }}>
                {activePillars.map(p => {
                    const Icon = p.icon
                    return (
                        <div key={p.key} className="pillar-card" style={{
                            background: report ? `${p.color}12` : '#f8fafc',
                            borderRadius: '18px',
                            padding: '24px',
                            border: report ? `1.5px solid ${p.color}20` : '1.5px solid #f1f5f9',
                            boxShadow: '0 4px 20px -5px rgba(0,0,0,0.03)',
                            position: 'relative',
                            overflow: 'hidden',
                            transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                            cursor: report ? 'pointer' : 'default'
                        }}
                            onMouseOver={(e) => {
                                if (report) {
                                    e.currentTarget.style.transform = 'translateY(-8px)';
                                    e.currentTarget.style.boxShadow = `0 20px 45px -10px ${p.color}35`;
                                    e.currentTarget.style.borderColor = p.color;
                                    e.currentTarget.style.background = `${p.color}18`;
                                }
                            }}
                            onMouseOut={(e) => {
                                if (report) {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = '0 4px 20px -5px rgba(0,0,0,0.03)';
                                    e.currentTarget.style.borderColor = `${p.color}20`;
                                    e.currentTarget.style.background = `${p.color}12`;
                                }
                            }}
                        >
                            <div style={{ position: 'absolute', top: '-15%', right: '-10%', width: '130px', height: '130px', background: `radial-gradient(circle, ${p.color}35 0%, rgba(255,255,255,0) 70%)`, filter: 'blur(15px)', zIndex: 0 }} />
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', position: 'relative', zIndex: 1 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                                    <div style={{ background: `${p.color}18`, color: p.color, width: '44px', height: '44px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.3s' }}>
                                        <Icon size={22} />
                                    </div>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <div style={{ fontSize: '30px', fontWeight: 800, color: report ? '#0f172a' : '#cbd5e1', lineHeight: 1 }}>{report ? p.score : '--'}</div>
                                    <div style={{ fontSize: '11px', fontWeight: 700, color: report ? p.color : '#cbd5e1', marginTop: '4px' }}>/ 100</div>
                                </div>
                            </div>
                            <h3 style={{ fontSize: '17px', fontWeight: 700, color: '#1e293b', marginTop: '22px', marginBottom: '4px', position: 'relative', zIndex: 1 }}>{p.label}</h3>
                            <p style={{ fontSize: '13.5px', color: '#64748b', margin: 0, position: 'relative', zIndex: 1 }}>{p.desc}</p>
                        </div>
                    )
                })}
            </section>

            {/* CHARTS GRID (Restored Professional Slate theme) */}
            <section className="dashboard-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', opacity: report ? 1 : 0.6 }}>
                {/* Radar Chart */}
                <div className="chart-card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                        <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#0f172a' }}>Compliance Fingerprint</h3>
                        <button style={{ border: 'none', background: 'transparent', color: '#64748b', width: '32px', height: '32px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><ArrowUpRight size={16} /></button>
                    </div>
                    <div style={{ height: '320px', position: 'relative' }}>
                        <Radar data={radarData} options={radarOptions} />
                        {!report && (
                            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255,255,255,0.4)', borderRadius: '12px', color: '#374151', fontWeight: 600, fontSize: '14px' }}>
                                Scan Required
                            </div>
                        )}
                    </div>
                </div>

                {/* Doughnut Chart */}
                <div className="chart-card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                        <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#0f172a' }}>Issue Distribution Breakdown</h3>
                        <button style={{ border: 'none', background: 'transparent', color: '#64748b', width: '32px', height: '32px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><ArrowUpRight size={16} /></button>
                    </div>
                    <div style={{ height: '320px', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        {report && totalIssues > 0 ? (
                            <div className="doughnut-container">
                                <Doughnut data={doughnutData} options={doughnutOptions} />
                                <div className="doughnut-center-text">
                                    <h2 style={{ color: '#111827', fontWeight: 800 }}>{totalIssues}</h2>
                                    <p style={{ color: '#374151', fontWeight: 600 }}>Total Issues</p>
                                </div>
                            </div>
                        ) : (
                            <div style={{ textAlign: 'center', color: '#374151' }}>
                                <div style={{ fontSize: '32px', fontWeight: 800, color: report ? '#10b981' : '#9ca3af', marginBottom: '8px' }}>0</div>
                                {report ? "No issues detected across any pillar!" : "Run a scan to see internal data"}
                            </div>
                        )}
                    </div>
                </div>

                {/* Bar Chart - spans full width */}
                <div className="chart-card" style={{ gridColumn: '1 / -1' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                        <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#0f172a' }}>Issue Severity by Pillar</h3>
                        {report && <span style={{ fontSize: '12px', fontWeight: 600, color: '#7c3aed', background: '#f5f3ff', padding: '6px 12px', borderRadius: '100px' }}>Requires Action</span>}
                    </div>
                    <div style={{ height: '340px', position: 'relative' }}>
                        <Bar data={barData} options={barOptions} />
                        {!report && (
                            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255,255,255,0.4)', borderRadius: '12px', color: '#374151', fontWeight: 600, fontSize: '14px' }}>
                                No scanning history found
                            </div>
                        )}
                    </div>
                </div>
            </section>

        </>
    )
}

export default Dashboard