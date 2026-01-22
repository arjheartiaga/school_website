import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");
  const [adminCount, setAdminCount] = useState(0);
  const navigate = useNavigate();

  // Get total admin count on load
  useEffect(() => {
    fetch("http://localhost/react_backend/admin_count.php")
      .then(res => res.json())
      .then(data => {
        if (data.total_admins !== undefined) {
          setAdminCount(data.total_admins);
        }
      })
      .catch(err => console.error("Admin count error:", err));
  }, []);

  const handleRegister = async (e) => {
    e.preventDefault();

    if (role === "admin" && adminCount >= 3) {
      alert("Maximum 3 admins allowed");
      return;
    }

    const res = await fetch("http://localhost/react_backend/register.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password, role }),
    });

    let data;
    try {
      data = await res.json();
    } catch (error) {
      alert("Invalid server response. Check PHP errors.");
      return;
    }

    alert(data.message);

    if (data.success) {
      navigate("/login");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">📝 Register</h2>
        <form onSubmit={handleRegister} className="auth-form">
          <input
            className="auth-input"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Username"
            required
          />
          <input
            className="auth-input"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            required
          />
          <select
            className="auth-input"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="student">Student</option>
            <option value="admin" disabled={adminCount >= 3}>
              Admin {adminCount >= 3 ? "(Max)" : ""}
            </option>
          </select>
          <button type="submit" className="auth-btn">
            Register
          </button>
        </form>
        <p className="auth-footer">
          Already have an account?{" "}
          <button className="auth-link" onClick={() => navigate("/login")}>
            Login
          </button>
        </p>
      </div>
    </div>
  );
}

export default Register;
