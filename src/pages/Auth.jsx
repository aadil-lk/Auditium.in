import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { X, Eye, EyeOff } from "lucide-react";
import { signup, login, googleLogin } from "../auth";
import { useToast } from "../components/Toast";

function Auth() {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const navigate = useNavigate();
    const location = useLocation();
    const { showToast } = useToast();

    const initialUrl = location.state?.initialUrl || "";

    // 🔥 Firebase Auth Handler
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!email.trim()) {
            return showToast("Please enter an email address.", "warning");
        }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.trim())) {
            return showToast("Please enter a valid email address", "error");
        }

        if (!password) {
            return showToast("Please enter your password", "warning");
        }

        try {
            if (isLogin) {
                await login(email, password);
                showToast("Login successful", "success");
            } else {
                await signup(email, password);
                showToast("Signup successful", "success");
            }

            navigate("/dashboard", { state: { initialUrl } });

        } catch (err) {
            showToast(err.message, "error");
        }
    };

    const handleGoogle = async () => {
        try {
            await googleLogin();
            showToast("Google login successful", "success");
            navigate("/dashboard");
        } catch (err) {
            showToast(err.message, "error");
        }
    };

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            backgroundColor: '#ffffff',
        }}>
            {/* Left Side */}
            <div style={{
                flex: '1',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '40px',
                position: 'relative'
            }}>
                <button
                    onClick={() => navigate('/')}
                    style={{
                        position: 'absolute',
                        top: '32px',
                        left: '40px',
                        background: 'transparent',
                        border: 'none',
                        cursor: 'pointer',
                        color: '#64748b',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        fontSize: '14px',
                        fontWeight: 600,
                        padding: '8px 12px',
                        borderRadius: '8px'
                    }}
                >
                    <X size={16} /> Back to home
                </button>

                <div style={{ maxWidth: '400px', width: '100%' }}>
                    <h1 style={{
                        fontSize: '24px',
                        fontWeight: 800,
                        color: '#0f172a',
                        marginBottom: '32px'
                    }}>
                        <span style={{ color: '#7c3aed' }}>Auditium</span>
                    </h1>

                    <h2 style={{
                        fontSize: '32px',
                        fontWeight: 800,
                        color: '#0f172a',
                        marginBottom: '8px'
                    }}>
                        {isLogin ? 'Welcome back' : 'Create an account'}
                    </h2>

                    <p style={{
                        color: '#64748b',
                        marginBottom: '32px'
                    }}>
                        {isLogin
                            ? 'Enter your details to access your dashboard.'
                            : 'Sign up to start auditing your web infrastructure.'}
                    </p>

                    <form onSubmit={handleSubmit} noValidate style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '20px'
                    }}>
                        <input
                            type="email"
                            placeholder="name@company.com"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            style={{
                                padding: '14px',
                                borderRadius: '12px',
                                border: '1px solid #e2e8f0'
                            }}
                        />

                        <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="••••••••"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                style={{
                                    padding: '14px',
                                    paddingRight: '48px',
                                    borderRadius: '12px',
                                    border: '1px solid #e2e8f0',
                                    width: '100%',
                                    boxSizing: 'border-box'
                                }}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                style={{
                                    position: 'absolute',
                                    right: '14px',
                                    background: 'transparent',
                                    border: 'none',
                                    cursor: 'pointer',
                                    color: '#94a3b8',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    padding: 0,
                                    outline: 'none',
                                    transition: 'color 0.2s ease',
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.color = '#475569'}
                                onMouseLeave={(e) => e.currentTarget.style.color = '#94a3b8'}
                            >
                                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                        </div>

                        <button type="submit" style={{
                            background: '#0f172a',
                            color: 'white',
                            padding: '14px',
                            borderRadius: '12px',
                            border: 'none',
                            cursor: 'pointer'
                        }}>
                            {isLogin ? 'Sign in' : 'Create account'}
                        </button>
                    </form>

                    {/* Google Login */}
                    <button
                        type="button"
                        onClick={handleGoogle}
                        style={{
                            marginTop: '16px',
                            width: '100%',
                            padding: '12px',
                            borderRadius: '10px',
                            border: '1px solid #e2e8f0',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '10px',
                            backgroundColor: '#ffffff',
                            color: '#334155',
                            fontWeight: 600,
                            fontSize: '14px',
                            transition: 'all 0.2s ease',
                            boxShadow: '0 1px 2px rgba(0, 0, 0, 0.05)'
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#f8fafc'; e.currentTarget.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.05)'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#ffffff'; e.currentTarget.style.boxShadow = '0 1px 2px rgba(0, 0, 0, 0.05)'; }}
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                        </svg>
                        Login with Google
                    </button>

                    <div style={{
                        marginTop: '32px',
                        textAlign: 'center'
                    }}>
                        <button
                            onClick={() => setIsLogin(!isLogin)}
                            style={{
                                background: 'none',
                                border: 'none',
                                color: '#7c3aed',
                                fontWeight: 700,
                                cursor: 'pointer'
                            }}
                        >
                            {isLogin ? 'Sign up' : 'Sign in'}
                        </button>
                    </div>
                </div>
            </div>

            {/* Right Panel */}
            <div style={{
                flex: '1.2',
                backgroundColor: '#0f172a',
                padding: '40px',
                color: 'white',
                display: 'flex',
                alignItems: 'center'
            }}>
                <div>
                    <h2 style={{ fontSize: '36px', fontWeight: 800 }}>
                        Ensure continuous compliance at enterprise scale.
                    </h2>
                    <p style={{ marginTop: '20px', color: '#cbd5e1' }}>
                        Join thousands of teams using Auditium.
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Auth;