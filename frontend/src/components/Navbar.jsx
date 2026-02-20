import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);

  const navStyle = {
    background: "#1a1a2e",
    color: "#fff",
    padding: "15px 30px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  };

  const linkStyle = {
    color: "#fff",
    marginLeft: "15px",
    textDecoration: "none",
  };

  return (
    <div style={navStyle}>
      <h3>Auth System</h3>
      <div>
        {user ? (
          <>
            <Link style={linkStyle} to="/dashboard">
              Dashboard
            </Link>
            {user.role === "admin" && (
              <Link style={linkStyle} to="/users">
                Users
              </Link>
            )}
            <button
              onClick={logout}
              style={{
                marginLeft: "15px",
                background: "#ef4444",
                color: "#fff",
                border: "none",
                padding: "6px 12px",
                cursor: "pointer",
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link style={linkStyle} to="/login">
              Login
            </Link>
            <Link style={linkStyle} to="/signup">
              Signup
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
