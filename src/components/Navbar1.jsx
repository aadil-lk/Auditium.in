import { Link, useNavigate } from "react-router-dom"


function Navbar1() {
  const navigate = useNavigate()

  const isAuthenticated = localStorage.getItem("isAuthenticated") === "true"
  const userEmail = localStorage.getItem("userEmail")

  const handleAuthCheck = (path) => {
    if (isAuthenticated) {
      navigate(path || "/dashboard")
    } else {
      navigate("/auth")
    }
  }

  return (
    <div style={{ display: 'flex', justifyContent: 'center', width: '100%', position: 'sticky', top: '24px', zIndex: 100, padding: '0 20px', pointerEvents: 'none' }}>
      <nav style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: '#ffffff',
        padding: '12px 32px',
        borderRadius: '100px',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 10px 15px -3px rgba(0, 0, 0, 0.05)',
        width: '100%',
        maxWidth: '1100px',
        pointerEvents: 'auto'
      }}>
        <div style={{ flex: '1', display: 'flex' }}>
          <Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} style={{
            textDecoration: 'none',
            fontSize: '32px',
            fontWeight: 800,
            color: '#0f172a', // Changed to match sidebar's dark navy for consistency
            letterSpacing: '-1.2px'
          }}>
            <span style={{ color: '#7c3aed' }}>A</span>uditium
          </Link>
        </div>

        <div style={{ display: 'flex', gap: '40px', alignItems: 'center', flex: '2', justifyContent: 'center' }}>
          <a href="#features" style={{ textDecoration: 'none', color: '#4b5563', fontWeight: 700, fontSize: '13px' }}>Capabilities</a>
          <a href="#why" style={{ textDecoration: 'none', color: '#4b5563', fontWeight: 700, fontSize: '13px' }}>Why Auditium</a>
          <a href="#about" style={{ textDecoration: 'none', color: '#4b5563', fontWeight: 700, fontSize: '13px' }}>About</a>
        </div>

        <div style={{ flex: '1', display: 'flex', justifyContent: 'flex-end' }}>
          <button
            onClick={() => handleAuthCheck("/dashboard")}
            style={{
              background: 'linear-gradient(135deg, #60a5fa 0%, #8b5cf6 100%)',
              color: 'white',
              border: 'none',
              padding: '12px 24px',
              borderRadius: '100px',
              fontSize: '14px',
              fontWeight: 700,
              cursor: 'pointer',
              boxShadow: '0 4px 10px rgba(139, 92, 246, 0.25)',
              transition: 'transform 0.2s',
            }}
            onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-1px)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >
            Launch Dashboard
          </button>
        </div>
      </nav>
    </div>
  )
}

export default Navbar1