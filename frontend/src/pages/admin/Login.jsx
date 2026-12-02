
import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  LockKeyhole, Mail, ArrowRight, Eye, EyeOff,
  Snowflake, ShieldCheck
} from "lucide-react";
import { loginAdmin } from "../../services/authService";
import "./Login.css";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (localStorage.getItem("adminToken")) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await loginAdmin(email.trim(), password);
      navigate("/admin/dashboard", { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        "Unable to sign in. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-page">
      <div className="login-decoration decoration-one" />
      <div className="login-decoration decoration-two" />

      <motion.section
        className="login-card"
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65 }}
      >
        <div className="login-brand">
          <div className="login-logo"><Snowflake size={27} /></div>
          <div>
            <strong>RAJALAKSHMI</strong>
            <span>AGENCY · PONDICHERRY</span>
          </div>
        </div>

        <div className="login-heading">
          <span className="login-kicker">ADMINISTRATION PORTAL</span>
          <h1>Welcome<br /><span>back.</span></h1>
          <p>Sign in to manage your products and business enquiries.</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <label htmlFor="admin-email">Email address</label>
          <div className="login-input">
            <Mail size={18} />
            <input
              id="admin-email"
              type="email"
              placeholder="admin@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="username"
              required
            />
          </div>

          <label htmlFor="admin-password">Password</label>
          <div className="login-input">
            <LockKeyhole size={18} />
            <input
              id="admin-password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {error && <div className="login-error">{error}</div>}

          <button className="login-submit" type="submit" disabled={loading}>
            {loading ? "Signing in..." : "Sign in to dashboard"}
            {!loading && <ArrowRight size={18} />}
          </button>
        </form>

        <div className="login-security">
          <ShieldCheck size={17} />
          <span>Secure administrator access</span>
        </div>
      </motion.section>

      <div className="login-footer">
        © {new Date().getFullYear()} Rajalakshmi Agency. All rights reserved.
      </div>
    </main>
  );
}
