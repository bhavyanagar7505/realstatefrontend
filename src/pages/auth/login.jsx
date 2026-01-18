import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../../services/auth.services";
import { setToken } from "../../utils/token.utils";
import "../../style/auth.css";
import { toast } from "react-toastify";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const result = await login(email, password);

      // save token
      setToken(result.token);

      toast.success("Login successful");

      // redirect based on role
      if (result.role === "SUPER_ADMIN") {
        navigate("/super-admin/dashboard", { replace: true });
      } else if (result.role === "ADMIN") {
        navigate("/admin/dashboard", { replace: true });
      } else {
        toast.error("Unknown role");
      }
    } catch (err) {
      toast.error(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <form className="auth-box" onSubmit={handleSubmit}>
        <h2>Log In to your account</h2>
        <p>Enter your email address and password to access system.</p>

        <label>Email</label>
        <input
          type="email"
          placeholder="john@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Log In"}
        </button>
      </form>
    </div>
  );
};

export default Login;
