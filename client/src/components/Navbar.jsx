import { useContext } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { AuthContext } from "../context/AuthContext.js";
import { logout as logoutAPI } from "../services/authService.js";
import toast from "react-hot-toast";

function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    try {
      await logoutAPI();
    } catch {
      // ignore backend errors on logout
    } finally {
      logout();
      navigate("/login");
      toast.success("Logged out successfully.");
    }
  };

  return (
    <nav style={{
      height: "56px",
      background: "rgba(10, 10, 10, 0.8)",
      backdropFilter: "blur(10px)",
      borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 28px",
      position: "sticky",
      top: 0,
      zIndex: 100,
    }}>
      {/* Left — Logo */}
      <Link to="/" style={{
        color: "#fff",
        textDecoration: "none",
        fontWeight: 700,
        fontSize: "16px",
        letterSpacing: "0.5px",
        transition: "color 0.3s ease",
      }}
      onMouseEnter={(e) => e.target.style.color = "#f0f0f0"}
      onMouseLeave={(e) => e.target.style.color = "#fff"}
      >
        Code Translator
      </Link>

      {/* Center — Nav links */}
      <div style={{ display: "flex", gap: "8px" }}>
        <Link to="/" style={{
          padding: "8px 18px",
          borderRadius: "16px",
          fontSize: "13px",
          textDecoration: "none",
          fontWeight: 500,
          color: location.pathname === "/" ? "#000" : "#aaa",
          background: location.pathname === "/" ? "linear-gradient(135deg, #ffffff 0%, #f5f5f5 100%)" : "transparent",
          border: location.pathname === "/" ? "none" : "1px solid rgba(255, 255, 255, 0.15)",
          transition: "all 0.3s ease",
          cursor: "pointer",
          letterSpacing: "0.3px",
          boxShadow: location.pathname === "/" ? "0 4px 12px rgba(255, 255, 255, 0.1)" : "none",
        }}
        onMouseEnter={(e) => {
          if (location.pathname !== "/") {
            e.target.style.borderColor = "rgba(255, 255, 255, 0.3)";
            e.target.style.color = "#fff";
            e.target.style.backgroundColor = "rgba(255, 255, 255, 0.08)";
          }
        }}
        onMouseLeave={(e) => {
          if (location.pathname !== "/") {
            e.target.style.borderColor = "rgba(255, 255, 255, 0.15)";
            e.target.style.color = "#aaa";
            e.target.style.backgroundColor = "transparent";
          }
        }}
        >
          Editor
        </Link>
        <Link to="/history" style={{
          padding: "8px 18px",
          borderRadius: "16px",
          fontSize: "13px",
          textDecoration: "none",
          fontWeight: 500,
          color: location.pathname === "/history" ? "#000" : "#aaa",
          background: location.pathname === "/history" ? "linear-gradient(135deg, #ffffff 0%, #f5f5f5 100%)" : "transparent",
          border: location.pathname === "/history" ? "none" : "1px solid rgba(255, 255, 255, 0.15)",
          transition: "all 0.3s ease",
          cursor: "pointer",
          letterSpacing: "0.3px",
          boxShadow: location.pathname === "/history" ? "0 4px 12px rgba(255, 255, 255, 0.1)" : "none",
        }}
        onMouseEnter={(e) => {
          if (location.pathname !== "/history") {
            e.target.style.borderColor = "rgba(255, 255, 255, 0.3)";
            e.target.style.color = "#fff";
            e.target.style.backgroundColor = "rgba(255, 255, 255, 0.08)";
          }
        }}
        onMouseLeave={(e) => {
          if (location.pathname !== "/history") {
            e.target.style.borderColor = "rgba(255, 255, 255, 0.15)";
            e.target.style.color = "#aaa";
            e.target.style.backgroundColor = "transparent";
          }
        }}
        >
          History
        </Link>
      </div>

      {/* Right — User + Logout */}
      <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
        {user?.picture && (
          <img
            src={user.picture}
            alt={user.name}
            style={{
              width: "32px",
              height: "32px",
              borderRadius: "50%",
              objectFit: "cover",
              border: "1px solid rgba(255, 255, 255, 0.2)",
              transition: "all 0.3s ease",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              e.target.style.borderColor = "rgba(255, 255, 255, 0.4)";
              e.target.style.transform = "scale(1.05)";
            }}
            onMouseLeave={(e) => {
              e.target.style.borderColor = "rgba(255, 255, 255, 0.2)";
              e.target.style.transform = "scale(1)";
            }}
          />
        )}
        <span style={{ fontSize: "13px", color: "#bbb", fontWeight: 500, minWidth: "100px" }}>
          {user?.name}
        </span>
        <button
          onClick={handleLogout}
          style={{
            padding: "8px 18px",
            background: "rgba(255, 255, 255, 0.08)",
            border: "1px solid rgba(255, 255, 255, 0.15)",
            borderRadius: "16px",
            color: "#aaa",
            fontSize: "12px",
            fontWeight: 500,
            cursor: "pointer",
            transition: "all 0.3s ease",
            letterSpacing: "0.3px",
          }}
          onMouseEnter={(e) => {
            e.target.style.borderColor = "rgba(255, 255, 255, 0.3)";
            e.target.style.color = "#fff";
            e.target.style.backgroundColor = "rgba(255, 255, 255, 0.12)";
            e.target.style.boxShadow = "0 4px 12px rgba(255, 255, 255, 0.1)";
          }}
          onMouseLeave={(e) => {
            e.target.style.borderColor = "rgba(255, 255, 255, 0.15)";
            e.target.style.color = "#aaa";
            e.target.style.backgroundColor = "rgba(255, 255, 255, 0.08)";
            e.target.style.boxShadow = "none";
          }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
