import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./index.css";
import "./App.css";

// Pages
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Auth from "./pages/Auth";
import Report from "./pages/Report";
import PastAudits from "./pages/PastAudits";
import Layout from "./components/Layout";
// Components
import CookieConsent from "./components/CookieConsent";
import { ToastProvider } from "./components/Toast";

function App() {
  return (
    <ToastProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/auth" element={<Auth />} />

          {/* Protected Routes (we will secure later) */}
          <Route path="/dashboard" element={<Layout><Dashboard /></Layout>} />
          <Route path="/report" element={<Layout><Report /></Layout>} />
          <Route path="/past-audits" element={<Layout><PastAudits /></Layout>} />
        </Routes>

        {/* Global Component */}
        <CookieConsent />
      </Router>
    </ToastProvider>
  );
}

export default App;