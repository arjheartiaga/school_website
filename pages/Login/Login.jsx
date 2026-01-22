import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost/react_backend/login.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);

      const data = await res.json();

      if (data.success) {
        alert(`Welcome ${data.username}! Role: ${data.role}`);

        // Role-based navigation
        if (data.role === "admin") {
           window.location.href = "http://localhost/react_backend/admin_announcement.php";
        } else {
          navigate("/Home");
        }
      } else {
        alert(data.message);
      }
    } catch (err) {
      console.error(err);
      alert("Failed to connect to backend. Make sure your PHP server is running.");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">🔑 Login</h2>
        <form onSubmit={handleLogin} className="auth-form">
          <input
            className="auth-input"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Username"
            required
          />
          <input
            className="auth-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="Password"
            required
          />
          <button type="submit" className="auth-btn">Login</button>
        </form>

        {/* Register link
        <p className="auth-footer">
          Don't have an account?{" "}
          <button
            className="auth-link"
            type="button"  // prevent form submit
            onClick={() => navigate("/register")}
          >
            Register
          </button>
        </p> */}
      </div>
    </div>
  );
}

export default Login;
