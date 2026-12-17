
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  function handleLogin(e) {
    e.preventDefault();

    const users = JSON.parse(
      localStorage.getItem("users") || "[]"
    );

    const user = users.find(
      (u) => u.email === email && u.password === password
    );

    if (user) {
      localStorage.setItem(
        "currentUser",
        JSON.stringify(user)
      );

      alert("Login successful!");
      navigate("/home");
    } else {
      alert("Invalid email or password!");
    }
  }

  return (
    <div className="login-container">
      <div className="login-card">

        <h2>Welcome Back!</h2>

        <p className="login-subtitle">
          Login to your URL Shortener account
        </p>

        <form onSubmit={handleLogin}>

          <label>Email</label>
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="login-btn">
            Login
          </button>

        </form>

        <p className="signup-link">
          Don't have an account?
          <span onClick={() => navigate("/")}>
            {" "}Sign Up
          </span>
        </p>

      </div>
    </div>
  );
}

export default Login;
