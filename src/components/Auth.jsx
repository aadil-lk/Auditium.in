import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { X } from "lucide-react";
import { signup, login, googleLogin } from "../auth";

function Auth() {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();
    const location = useLocation();

    const initialUrl = location.state?.initialUrl || "";

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (isLogin) {
                await login(email, password);
                alert("Login successful");
            } else {
                await signup(email, password);
                alert("Signup successful");
            }

            navigate("/dashboard", { state: { initialUrl } });

        } catch (err) {
            alert(err.message);
        }
    };

    const handleGoogle = async () => {
        try {
            await googleLogin();
            alert("Google login successful");
            navigate("/dashboard");
        } catch (err) {
            alert(err.message);
        }
    };

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            backgroundColor: '#ffffff',
        }}>
            {/* Left */}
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
                    <h1 style={{ fontSize: '24px', fontWeight: 800 }}>
                        <span style={{ color: '#7c3aed' }}>Auditium</span>
                    </h1>

                    <h2 style={{ fontSize: '32px', fontWeight: 800 }}>
                        {isLogin ? 'Welcome back' : 'Create an account'}
                    </h2>

                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

                        <input
                            type="email"
                            placeholder="Email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />

                        <input
                            type="password"
                            placeholder="Password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />

                        <button type="submit">
                            {isLogin ? 'Sign in' : 'Create account'}
                        </button>
                    </form>

                    <button onClick={handleGoogle}>
                        Login with Google
                    </button>

                    <div style={{ marginTop: '20px' }}>
                        <button onClick={() => setIsLogin(!isLogin)}>
                            {isLogin ? 'Sign up' : 'Sign in'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Auth;