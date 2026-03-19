import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

const Header: React.FC = () => {
  const { user, isAuthenticated, isPublisher, logout } = useAuth();
  const { theme, toggleTheme, colors } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const headerStyles = {
    header: {
      backgroundColor: colors.header,
      color: colors.headerText,
      padding: "1rem 0",
      borderBottom: `1px solid ${colors.border}`,
    },
    container: {
      maxWidth: "1200px",
      margin: "0 auto",
      padding: "0 20px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    },
    logo: {
      fontSize: "1.5rem",
      fontWeight: "bold",
    },
    logoLink: {
      color: colors.headerText,
      textDecoration: "none",
    },
    nav: {
      display: "flex",
      gap: "2rem",
    },
    link: {
      color: colors.headerText,
      textDecoration: "none",
      fontSize: "1rem",
    },
    userSection: {
      display: "flex",
      alignItems: "center",
      gap: "15px",
    },
    userInfo: {
      display: "flex",
      alignItems: "center",
      gap: "15px",
    },
    userName: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
      color: colors.headerText,
    },
    avatar: {
      width: "30px",
      height: "30px",
      borderRadius: "50%",
      objectFit: "cover" as const,
    },
    themeButton: {
      backgroundColor: "transparent",
      color: colors.headerText,
      border: `1px solid ${colors.border}`,
      padding: "8px 12px",
      borderRadius: "4px",
      cursor: "pointer",
      fontSize: "1rem",
    },
    loginButton: {
      backgroundColor: colors.accent,
      color: "white",
      border: "none",
      padding: "8px 20px",
      borderRadius: "4px",
      cursor: "pointer",
      fontSize: "0.95rem",
    },
    logoutButton: {
      backgroundColor: "transparent",
      color: colors.textSecondary,
      border: `1px solid ${colors.border}`,
      padding: "6px 15px",
      borderRadius: "4px",
      cursor: "pointer",
      fontSize: "0.9rem",
    },
  };

  return (
    <header style={headerStyles.header}>
      <div style={headerStyles.container}>
        <div style={headerStyles.logo}>
          <Link to="/" style={headerStyles.logoLink}>
            <h1>📚 MangaPublish</h1>
          </Link>
        </div>

        <nav style={headerStyles.nav}>
          <Link to="/" style={headerStyles.link}>
            Home
          </Link>
          <Link to="/browse" style={headerStyles.link}>
            Browse
          </Link>
          <Link to="/my-manga" style={headerStyles.link}>
            My Manga
          </Link>
          {isPublisher && (
            <Link to="/publisher" style={headerStyles.link}>
              Dashboard
            </Link>
          )}
        </nav>

        <div style={headerStyles.userSection}>
          <button onClick={toggleTheme} style={headerStyles.themeButton}>
            {theme === "light" ? "🌙" : "☀️"}
          </button>

          {isAuthenticated ? (
            <div style={headerStyles.userInfo}>
              <span style={headerStyles.userName}>
                {user?.avatar && (
                  <img
                    src={user.avatar}
                    alt={user.name}
                    style={headerStyles.avatar}
                  />
                )}
                {user?.name}
              </span>
              <button onClick={handleLogout} style={headerStyles.logoutButton}>
                Logout
              </button>
            </div>
          ) : (
            <button
              onClick={() => navigate("/login")}
              style={headerStyles.loginButton}
            >
              Login
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
