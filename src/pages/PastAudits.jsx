import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Clock } from 'lucide-react';

import { collection, getDocs, query, where, orderBy } from "firebase/firestore";
import { db, auth } from "../firebase";

export default function PastAudits() {
    const navigate = useNavigate();
    const [history, setHistory] = useState([]);

    // 🔥 FETCH FROM FIREBASE
    useEffect(() => {
        const unsubscribe = auth.onAuthStateChanged(async (user) => {
            if (!user) return;

            try {
                const q = query(
                    collection(db, "audits"),
                    where("userId", "==", user.uid),
                    orderBy("createdAt", "desc")
                );

                const snapshot = await getDocs(q);

                const audits = snapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data(),
                    date: doc.data().createdAt?.toDate().toLocaleString()
                }));

                console.log("FETCHED AUDITS:", audits); // 🔥 debug

                setHistory(audits);
            } catch (err) {
                console.error("Error fetching audits:", err);
            }
        });

        return () => unsubscribe();
    }, []);

    // 🔥 LOAD BUTTON → SEND FULL DATA TO DASHBOARD
    const handleLoad = (audit) => {
        navigate('/dashboard', {
            state: {
                url: audit.url,
                report: audit.report || audit,
                date: audit.date || null
            }
        });
    };

    return (
        <>
            <article style={{ width: "100%", display: "flex", justifyContent: "flex-start", paddingTop: "60px" }}>
                <div style={{ width: "100%", maxWidth: "1000px", marginLeft: "80px" }}>

                    <header className="report-header">
                        <div>
                            <h1 className="report-title">
                                <Clock size={26} style={{ color: '#7c3aed' }} />
                                Past Audits
                            </h1>
                            <p className="report-url">
                                View logs of all previous websites you have audited
                            </p>
                        </div>
                    </header>

                    <section className="audit-history">
                        <div className="history-header">
                            <h2 className="report-section-title" style={{ margin: 0 }}>
                                <Clock size={18} /> History
                            </h2>
                        </div>

                        {history.length === 0 ? (
                            <p className="history-empty">
                                No past audits yet. Run your first audit.
                            </p>
                        ) : (
                            <div className="history-table-wrapper">
                                <table className="history-table">
                                    <thead>
                                        <tr>
                                            <th>URL</th>
                                            <th>Date</th>
                                            <th>Score</th>
                                            <th></th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {history.map(h => (
                                            <tr key={h.id}>
                                                <td className="history-url">{h.url}</td>
                                                <td className="history-date">{h.date}</td>

                                                <td>
                                                    <span
                                                        className="history-score"
                                                        style={{
                                                            color:
                                                                h.overallScore >= 90
                                                                    ? '#16a34a'
                                                                    : h.overallScore >= 70
                                                                        ? '#d97706'
                                                                        : '#dc2626'
                                                        }}
                                                    >
                                                        {h.overallScore}
                                                    </span>
                                                </td>

                                                <td>
                                                    <button
                                                        className="history-load-btn"
                                                        onClick={() => handleLoad(h)}
                                                    >
                                                        Load
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>

                                </table>
                            </div>
                        )}
                    </section>
                </div>
            </article>
        </>
    );
}