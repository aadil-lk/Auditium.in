import { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { PanelLeftClose } from "lucide-react";
import { signOut, onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase";

function Sidebar({ isCollapsed, setIsCollapsed }) {
    const navigate = useNavigate();
    const location = useLocation();
    const sidebarRef = useRef(null);

    const [userName, setUserName] = useState(localStorage.getItem("userName") || "Admin");
    const [userEmail, setUserEmail] = useState("Loading...");
    const userInitial = userName ? userName.charAt(0).toUpperCase() : "A";

    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [showProfileModal, setShowProfileModal] = useState(false);
    const [isSettingsView, setIsSettingsView] = useState(false);
    const [tempName, setTempName] = useState(userName);
    const [isDarkMode, setIsDarkMode] = useState(localStorage.getItem("dark_mode") === "true");

    // Initialize Firebase Auth Listener
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            if (currentUser) {
                setUserEmail(currentUser.email);
                if (currentUser.displayName && !localStorage.getItem("userName")) {
                    setUserName(currentUser.displayName);
                    setTempName(currentUser.displayName);
                }
            } else {
                setUserEmail("");
            }
        });
        return () => unsubscribe();
    }, []);

    const menuItems = [
        { name: "Start Audit", path: "/report" },
        { name: "Dashboard", path: "/dashboard" },
        { name: "Past Audits", path: "/past-audits" },
        { name: "Back to Homepage", path: "/" },
    ];

    // Initialize dark mode on mount
    useEffect(() => {
        if (isDarkMode) {
            document.body.classList.add("dark");
        } else {
            document.body.classList.remove("dark");
        }
    }, [isDarkMode]);

    const toggleDarkMode = (e) => {
        e.stopPropagation();
        const newState = !isDarkMode;
        setIsDarkMode(newState);
        localStorage.setItem("dark_mode", newState);
        if (newState) {
            document.body.classList.add("dark");
        } else {
            document.body.classList.remove("dark");
        }
    };

    const saveProfile = () => {
        const finalName = tempName.trim() || "Admin";
        setUserName(finalName);
        localStorage.setItem("userName", finalName);
        setShowProfileModal(false);
        setDropdownOpen(false);
    };

    const handleLogout = async (e) => {
        e.stopPropagation();
        try {
            await signOut(auth);
            localStorage.removeItem("userName");
            localStorage.removeItem("userEmail");
            navigate("/auth");
        } catch (error) {
            console.error("Logout Error:", error);
        }
    };

    // Close dropdown on click outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
                setDropdownOpen(false);
                setIsSettingsView(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    return (
        <>
            <div
                ref={sidebarRef}
                onClick={() => {
                    if (isCollapsed && setIsCollapsed) {
                        setIsCollapsed(false);
                    }
                    setDropdownOpen(false);
                }}
                style={{
                    width: isCollapsed ? "70px" : "220px",
                    height: "100vh",
                    background: "#0f172a",
                    color: "white",
                    transition: "all 0.3s ease",
                    padding: "20px 15px",
                    position: "fixed",
                    left: 0,
                    top: 0,
                    zIndex: 99,
                    display: "flex",
                    flexDirection: "column",
                    boxSizing: "border-box",
                    cursor: isCollapsed ? "pointer" : "default",
                }}
            >
                <style>
                    {`
                    /* Hide Layout toggle to replace it with the new 'A' toggle */
                    button[title="Expand Sidebar"] {
                        display: none !important;
                    }
                    .custom-a-toggle:hover {
                        transform: translateY(-2px);
                        box-shadow: 0 12px 25px -5px rgba(124, 58, 237, 0.2) !important;
                    }

                    /* Sidebar Menu Hover Effects */
                    .sidebar-menu-item {
                        cursor: pointer;
                        padding: 12px;
                        border-radius: 8px;
                        transition: all 0.3s ease;
                        border: 1px solid transparent;
                        display: flex;
                        align-items: center;
                        white-space: nowrap;
                        overflow: hidden;
                        box-sizing: border-box;
                        background: transparent;
                        color: #cbd5e1;
                        font-weight: 400;
                    }
                    .sidebar-menu-item:hover {
                        transform: translateY(-2px);
                        background: #1e293b;
                        box-shadow: 0 8px 20px -5px rgba(124, 58, 237, 0.5), 0 0 10px rgba(124, 58, 237, 0.2);
                        border-color: rgba(167, 139, 250, 0.6);
                        color: white;
                        filter: brightness(1.1);
                    }
                    .sidebar-menu-item.active {
                        background: #7c3aed !important;
                        color: white !important;
                        font-weight: 600;
                        border-color: transparent !important;
                        box-shadow: 0 4px 15px -3px rgba(124, 58, 237, 0.5);
                    }
                    .sidebar-menu-item.active:hover {
                        filter: brightness(1.15);
                        transform: translateY(-2px);
                        box-shadow: 0 8px 20px -5px rgba(124, 58, 237, 0.6);
                    }

                    /* Profile Settings Dropdown options */
                    .profile-dropdown-btn {
                        transition: all 0.3s ease;
                        border-radius: 6px;
                        display: block;
                        width: 100%;
                        border: 1px solid transparent;
                    }
                    .profile-dropdown-btn:hover,
                    .profile-card-btn:not(.active):hover {
                        transform: translateY(-2px) !important;
                        background: #1e293b !important;
                        box-shadow: 0 8px 20px -5px rgba(124, 58, 237, 0.5), 0 0 10px rgba(124, 58, 237, 0.2) !important;
                        border-color: rgba(167, 139, 250, 0.6) !important;
                        color: white !important;
                        filter: brightness(1.1) !important;
                    }
                    `}
                </style>

                {/* TOP SECTION: Logo + Menu */}
                <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: isCollapsed ? "center" : "space-between",
                            marginBottom: "40px",
                            width: "100%",
                        }}
                    >
                        {isCollapsed ? (
                            <div
                                className="custom-a-toggle"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setIsCollapsed(false);
                                }}
                                style={{
                                    background: "white",
                                    border: "1.5px solid #e2e8f0",
                                    padding: "10px",
                                    borderRadius: "12px",
                                    cursor: "pointer",
                                    boxShadow: "0 8px 20px -5px rgba(0, 0, 0, 0.1)",
                                    color: "#7c3aed",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    width: "24px",
                                    height: "24px",
                                    fontWeight: "800",
                                    fontSize: "20px",
                                    transition: "all 0.3s ease",
                                    boxSizing: "content-box",
                                }}
                            >
                                A
                            </div>
                        ) : (
                            <h2
                                onClick={(e) => {
                                    e.stopPropagation();
                                    navigate("/");
                                }}
                                style={{
                                    margin: 0,
                                    fontSize: "28px",
                                    fontWeight: "bold",
                                    color: "#7c3aed",
                                    cursor: "pointer",
                                }}
                            >
                                Auditium
                            </h2>
                        )}
                        {!isCollapsed && setIsCollapsed && (
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setIsCollapsed(true);
                                }}
                                style={{
                                    background: "transparent",
                                    border: "none",
                                    color: "#94a3b8",
                                    cursor: "pointer",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    padding: "4px",
                                    transition: "color 0.2s",
                                }}
                                onMouseEnter={(e) => (e.currentTarget.style.color = "white")}
                                onMouseLeave={(e) => (e.currentTarget.style.color = "#94a3b8")}
                            >
                                <PanelLeftClose size={20} />
                            </button>
                        )}
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "20px" }}>
                        {menuItems.map((item, index) => {
                            const isActive = location.pathname === item.path;
                            return (
                                <div
                                    key={index}
                                    className={`sidebar-menu-item ${isActive ? "active" : ""}`}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        navigate(item.path);
                                    }}
                                    style={{
                                        justifyContent: isCollapsed ? "center" : "flex-start",
                                    }}
                                >
                                    {isCollapsed ? item.name[0] : item.name}
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* BOTTOM SECTION: Profile Wrapper */}
                <div style={{ marginTop: "auto", position: "relative" }}>
                    <div style={{
                        position: "absolute",
                        bottom: "100%",
                        left: 0,
                        right: 0,
                        marginBottom: "10px",
                        background: "#1e293b",
                        borderRadius: "10px",
                        padding: "8px",
                        boxSizing: "border-box",
                        boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(167, 139, 250, 0.3)",
                        display: "flex",
                        flexDirection: "column",
                        gap: "6px",
                        alignItems: "stretch",
                        zIndex: 100,
                        opacity: (dropdownOpen && !isCollapsed) ? 1 : 0,
                        transform: (dropdownOpen && !isCollapsed) ? "translateY(0)" : "translateY(10px)",
                        pointerEvents: (dropdownOpen && !isCollapsed) ? "auto" : "none",
                        transition: "all 0.25s ease"
                    }}>
                        {!isSettingsView ? (
                            <>
                                <div
                                    className="profile-dropdown-btn"
                                    onClick={(e) => { e.stopPropagation(); setShowProfileModal(true); setDropdownOpen(false); setTempName(userName); }}
                                    style={{ padding: "10px 14px", cursor: "pointer", color: "#cbd5e1", fontSize: "14px", fontWeight: "500", textAlign: "left", boxSizing: "border-box" }}
                                >
                                    Profile
                                </div>
                                <div
                                    className="profile-dropdown-btn"
                                    onClick={(e) => { e.stopPropagation(); setIsSettingsView(true); }}
                                    style={{ padding: "10px 14px", cursor: "pointer", color: "#cbd5e1", fontSize: "14px", fontWeight: "500", textAlign: "left", boxSizing: "border-box" }}
                                >
                                    Settings
                                </div>
                            </>
                        ) : (
                            <>
                                <div
                                    className="profile-dropdown-btn"
                                    onClick={(e) => { e.stopPropagation(); setIsSettingsView(false); }}
                                    style={{ padding: "8px 14px", cursor: "pointer", color: "#94a3b8", fontSize: "12px", fontWeight: "600", textAlign: "left", boxSizing: "border-box" }}
                                >
                                    &larr; Back
                                </div>
                                <div
                                    style={{
                                        padding: "10px 14px", display: "flex", justifyContent: "space-between", alignItems: "center",
                                        color: "#cbd5e1", fontSize: "14px", fontWeight: "500"
                                    }}
                                >
                                    Dark Mode
                                    {/* Toggle Switch */}
                                    <div
                                        onClick={toggleDarkMode}
                                        style={{
                                            width: "40px", height: "22px", background: isDarkMode ? "#7c3aed" : "#475569",
                                            borderRadius: "20px", display: "flex", alignItems: "center",
                                            padding: "2px", cursor: "pointer", transition: "background 0.3s ease",
                                            boxSizing: "border-box"
                                        }}
                                    >
                                        <div style={{
                                            width: "18px", height: "18px", background: "white", borderRadius: "50%",
                                            boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
                                            transform: isDarkMode ? "translateX(18px)" : "translateX(0)",
                                            transition: "transform 0.3s cubic-bezier(0.4, 0.0, 0.2, 1)"
                                        }} />
                                    </div>
                                </div>
                            </>
                        )}
                    </div>

                    {/* Original Profile Card untouched structure */}
                    <div
                        className={`profile-card-btn ${dropdownOpen ? "active" : ""}`}
                        style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: isCollapsed ? "center" : "flex-start",
                            gap: "12px",
                            padding: "12px",
                            borderRadius: "8px",
                            background: dropdownOpen ? "#334155" : "#1e293b",
                            cursor: "pointer",
                            transition: "all 0.3s ease",
                            overflow: "hidden",
                            border: "1px solid transparent"
                        }}
                        onClick={(e) => {
                            e.stopPropagation();
                            if (isCollapsed && setIsCollapsed) {
                                setIsCollapsed(false);
                                setDropdownOpen(true);
                            } else {
                                setDropdownOpen(!dropdownOpen);
                            }
                        }}
                    >
                        <div style={{
                            width: "36px",
                            height: "36px",
                            borderRadius: "50%",
                            background: "linear-gradient(135deg, #7c3aed, #a78bfa)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontWeight: "bold",
                            color: "white",
                            flexShrink: 0
                        }}>
                            {userInitial}
                        </div>
                        {!isCollapsed && (
                            <div style={{ display: "flex", flexDirection: "column", overflow: "hidden" }}>
                                <span style={{ fontWeight: "600", fontSize: "14px", whiteSpace: "nowrap", textOverflow: "ellipsis", overflow: "hidden" }}>{userName}</span>
                                <span style={{ fontSize: "12px", color: "#94a3b8", whiteSpace: "nowrap", textOverflow: "ellipsis", overflow: "hidden" }}>{userEmail}</span>
                            </div>
                        )}
                    </div>

                    {/* Logout Button */}
                    <button
                        onClick={handleLogout}
                        style={{
                            marginTop: "12px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: isCollapsed ? "center" : "center",
                            width: "100%",
                            padding: "10px",
                            borderRadius: "8px",
                            background: "transparent",
                            border: "1px solid #334155",
                            color: "#ef4444",
                            fontWeight: "600",
                            cursor: "pointer",
                            transition: "all 0.2s ease",
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.background = "rgba(239, 68, 68, 0.1)";
                            e.currentTarget.style.borderColor = "rgba(239, 68, 68, 0.4)";
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.background = "transparent";
                            e.currentTarget.style.borderColor = "#334155";
                        }}
                    >
                        {isCollapsed ? "L" : "Logout"}
                    </button>
                </div>
            </div>

            {/* Profile Edit Modal */}
            {showProfileModal && (
                <div style={{
                    position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
                    background: "rgba(0,0,0,0.6)", zIndex: 9999,
                    display: "flex", alignItems: "center", justifyContent: "center"
                }}>
                    <div style={{
                        background: "linear-gradient(145deg, rgba(15, 23, 42, 0.95), rgba(30, 41, 59, 0.95))", 
                        backdropFilter: "blur(12px)",
                        border: "1px solid rgba(124, 58, 237, 0.4)",
                        padding: "40px", borderRadius: "24px", width: "450px",
                        boxShadow: "0 0 40px rgba(124, 58, 237, 0.2), 0 20px 50px rgba(0,0,0,0.6)", color: "white",
                        animation: "fadeInUpPopup 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards, pulseHalo 4s infinite alternate ease-in-out"
                    }}>
                        <h3 style={{ 
                            margin: "0 0 24px 0", 
                            fontSize: "22px",
                            fontWeight: "800",
                            color: "white"
                        }}>Edit Profile</h3>
                        <label style={{ display: "block", marginBottom: "8px", fontSize: "13px", color: "#cbd5e1" }}>Name</label>
                        <input
                            type="text"
                            value={tempName}
                            onChange={e => setTempName(e.target.value)}
                            style={{
                                width: "100%", padding: "12px", borderRadius: "10px",
                                border: "1px solid rgba(255,255,255,0.1)", 
                                background: "rgba(255,255,255,0.05)",
                                backdropFilter: "blur(8px)",
                                color: "white", marginBottom: "20px", boxSizing: "border-box",
                                outline: "none", transition: "all 0.2s ease"
                            }}
                            onFocus={(e) => { e.target.style.borderColor = "#7c3aed"; e.target.style.boxShadow = "0 0 0 2px rgba(124, 58, 237, 0.2)"; }}
                            onBlur={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.1)"; e.target.style.boxShadow = "none"; }}
                        />
                        <label style={{ display: "block", marginBottom: "8px", fontSize: "13px", color: "#cbd5e1" }}>Email</label>
                        <input 
                            type="email" 
                            disabled
                            value={userEmail} 
                            style={{
                                width: "100%", padding: "12px", borderRadius: "10px",
                                border: "1px solid rgba(255,255,255,0.05)", 
                                background: "rgba(255,255,255,0.02)",
                                color: "#94a3b8", marginBottom: "32px", boxSizing: "border-box",
                                outline: "none", cursor: "not-allowed", opacity: 0.6
                            }}
                        />
                        <div style={{ display: "flex", justifyContent: "flex-end", gap: "12px" }}>
                            <button
                                onClick={() => setShowProfileModal(false)}
                                style={{
                                    padding: "10px 18px", background: "transparent",
                                    border: "1px solid rgba(255,255,255,0.1)", borderRadius: "10px",
                                    color: "#cbd5e1", cursor: "pointer", transition: "all 0.2s ease",
                                    fontWeight: "500"
                                }}
                                onMouseEnter={e => { e.currentTarget.style.color = "white"; e.currentTarget.style.background = "rgba(255,255,255,0.05)"; }}
                                onMouseLeave={e => { e.currentTarget.style.color = "#cbd5e1"; e.currentTarget.style.background = "transparent"; }}
                            >
                                Cancel
                            </button>
                            <button
                                onClick={saveProfile}
                                style={{
                                    padding: "10px 20px", background: "linear-gradient(135deg, #7c3aed, #a78bfa)",
                                    border: "none", borderRadius: "10px",
                                    color: "white", cursor: "pointer", fontWeight: "600",
                                    transition: "all 0.2s ease"
                                }}
                                onMouseEnter={e => { e.currentTarget.style.filter = "brightness(1.1)"; e.currentTarget.style.transform = "scale(1.03)"; e.currentTarget.style.boxShadow = "0 8px 16px rgba(124, 58, 237, 0.4)"; }}
                                onMouseLeave={e => { e.currentTarget.style.filter = "brightness(1)"; e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "none"; }}
                            >
                                Save
                            </button>
                        </div>
                    </div>
                    <style>
                        {`
                        @keyframes fadeInUpPopup {
                            from { opacity: 0; transform: scale(0.95) translateY(10px); }
                            to { opacity: 1; transform: scale(1) translateY(0); }
                        }
                        @keyframes pulseHalo {
                            0% { box-shadow: 0 0 40px rgba(124, 58, 237, 0.2), 0 20px 50px rgba(0,0,0,0.6); border-color: rgba(124, 58, 237, 0.4); }
                            100% { box-shadow: 0 0 60px rgba(124, 58, 237, 0.6), 0 20px 50px rgba(0,0,0,0.6); border-color: rgba(124, 58, 237, 0.8); }
                        }
                        `}
                    </style>
                </div>
            )}
        </>
    );
}

export default Sidebar;