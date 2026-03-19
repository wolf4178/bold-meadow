import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "reader" as "reader" | "publisher",
  });
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (isLogin) {
      // Login
      const success = await login(formData.email, formData.password);
      if (success) {
        navigate("/");
      } else {
        setError("Invalid email or password");
      }
    } else {
      // Signup - redirect to login after demo
      alert("Demo: Account created! Please login.");
      setIsLogin(true);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.header}>
          <h1 style={styles.title}>
            {isLogin ? "Welcome Back!" : "Create Account"}
          </h1>
          <p style={styles.subtitle}>
            {isLogin
              ? "Login to continue reading manga"
              : "Sign up to start your manga journey"}
          </p>
        </div>

        {error && <div style={styles.error}>{error}</div>}

        <form onSubmit={handleSubmit} style={styles.form}>
          {!isLogin && (
            <div style={styles.formGroup}>
              <label style={styles.label}>Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                style={styles.input}
                placeholder="Enter your name"
              />
            </div>
          )}

          <div style={styles.formGroup}>
            <label style={styles.label}>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              style={styles.input}
              placeholder="Enter your email"
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              style={styles.input}
              placeholder="Enter your password"
            />
          </div>

          {!isLogin && (
            <div style={styles.formGroup}>
              <label style={styles.label}>I want to</label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                style={styles.select}
              >
                <option value="reader">Read Manga</option>
                <option value="publisher">Publish Manga</option>
              </select>
            </div>
          )}

          <button type="submit" style={styles.submitButton}>
            {isLogin ? "Login" : "Sign Up"}
          </button>
        </form>

        <div style={styles.footer}>
          <p style={styles.footerText}>
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button
              onClick={() => setIsLogin(!isLogin)}
              style={styles.switchButton}
            >
              {isLogin ? "Sign Up" : "Login"}
            </button>
          </p>
        </div>

        {/* Demo Accounts */}
        <div style={styles.demoSection}>
          <p style={styles.demoTitle}>Demo Accounts:</p>
          <div style={styles.demoAccounts}>
            <div style={styles.demoAccount}>
              <p>
                <strong>Reader:</strong> reader@example.com
              </p>
              <p style={styles.demoPassword}>Any password</p>
            </div>
            <div style={styles.demoAccount}>
              <p>
                <strong>Publisher:</strong> publisher@example.com
              </p>
              <p style={styles.demoPassword}>Any password</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "calc(100vh - 70px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f5f5f5",
    padding: "20px",
  },
  card: {
    backgroundColor: "white",
    borderRadius: "12px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
    padding: "40px",
    width: "100%",
    maxWidth: "450px",
  },
  header: {
    textAlign: "center" as const,
    marginBottom: "30px",
  },
  title: {
    fontSize: "2rem",
    color: "#333",
    marginBottom: "10px",
  },
  subtitle: {
    fontSize: "1rem",
    color: "#666",
  },
  error: {
    backgroundColor: "#fee",
    color: "#e74c3c",
    padding: "12px",
    borderRadius: "6px",
    marginBottom: "20px",
    textAlign: "center" as const,
  },
  form: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "20px",
  },
  formGroup: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "8px",
  },
  label: {
    fontWeight: "bold" as const,
    color: "#333",
    fontSize: "0.95rem",
  },
  input: {
    padding: "12px",
    border: "1px solid #ddd",
    borderRadius: "6px",
    fontSize: "1rem",
    transition: "border-color 0.2s",
    outline: "none",
  },
  select: {
    padding: "12px",
    border: "1px solid #ddd",
    borderRadius: "6px",
    fontSize: "1rem",
    backgroundColor: "white",
  },
  submitButton: {
    backgroundColor: "#e9354a",
    color: "white",
    border: "none",
    padding: "14px",
    borderRadius: "6px",
    fontSize: "1.1rem",
    fontWeight: "bold" as const,
    cursor: "pointer",
    marginTop: "10px",
  },
  footer: {
    textAlign: "center" as const,
    marginTop: "25px",
  },
  footerText: {
    color: "#666",
  },
  switchButton: {
    background: "none",
    border: "none",
    color: "#e9354a",
    fontWeight: "bold" as const,
    cursor: "pointer",
    fontSize: "1rem",
  },
  demoSection: {
    marginTop: "30px",
    padding: "20px",
    backgroundColor: "#f8f9fa",
    borderRadius: "8px",
  },
  demoTitle: {
    fontWeight: "bold" as const,
    marginBottom: "10px",
    color: "#333",
  },
  demoAccounts: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "10px",
  },
  demoAccount: {
    fontSize: "0.9rem",
    color: "#666",
  },
  demoPassword: {
    fontSize: "0.8rem",
    color: "#999",
  },
};

export default Login;
