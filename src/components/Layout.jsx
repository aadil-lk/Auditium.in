import { useState, useEffect } from "react";
import Sidebar from "./Sidebar";
import { PanelLeftOpen } from "lucide-react";

/**
 * Standardized Layout component for Auditium.
 * Handles the retractable sidebar and main content area.
 */
const Layout = ({ children, mainClass = "", id = "", style = {} }) => {
    const [isCollapsed, setIsCollapsed] = useState(() => {
        const saved = localStorage.getItem("sidebar_collapsed");
        return saved === "true";
    });

    useEffect(() => {
        localStorage.setItem("sidebar_collapsed", isCollapsed);
    }, [isCollapsed]);

    return (
        <div style={{ display: "flex" }}>
            {/* Sidebar */}
            <Sidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />

            {/* Main Content */}
            <main
                className={`dashboard-main ${mainClass}`}
                id={id}
                style={{
                    marginLeft: isCollapsed ? "70px" : "220px", // 👈 KEY FIX
                    transition: "0.3s",
                    width: "100%",
                    minHeight: "100vh",
                    padding: "20px",
                    ...style,
                }}
            >
                {/* Floating Toggle Button (Visible only when sidebar is collapsed) */}
                {isCollapsed && (
                    <button
                        onClick={() => setIsCollapsed(false)}
                        title="Expand Sidebar"
                        style={{
                            position: "fixed",
                            left: "20px",
                            top: "20px",
                            zIndex: 100,
                            background: "white",
                            border: "1.5px solid #e2e8f0",
                            padding: "10px",
                            borderRadius: "12px",
                            cursor: "pointer",
                            boxShadow: "0 8px 20px -5px rgba(0, 0, 0, 0.1)",
                            color: "#7c3aed",
                            display: "flex",
                            transition: "all 0.3s ease",
                        }}
                        onMouseOver={(e) => {
                            e.currentTarget.style.transform = "translateY(-2px)";
                            e.currentTarget.style.boxShadow =
                                "0 12px 25px -5px rgba(124, 58, 237, 0.2)";
                        }}
                        onMouseOut={(e) => {
                            e.currentTarget.style.transform = "translateY(0)";
                            e.currentTarget.style.boxShadow =
                                "0 8px 20px -5px rgba(0, 0, 0, 0.1)";
                        }}
                    >
                        <PanelLeftOpen size={24} />
                    </button>
                )}

                {children}
            </main>
        </div>
    );
};

export default Layout;