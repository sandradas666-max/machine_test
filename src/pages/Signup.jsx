
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Signup.css";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  function handleSignup(e) {
    e.preventDefault();

    const user = {
      name: name,
      email: email,
      password: password
    };

    const users = JSON.parse(
      localStorage.getItem("users") || "[]"
    );

    const existingUser = users.find(
      (u) => u.email === email
    );

    if (existingUser) {
      alert("Email already registered!");
      return;
    }

    users.push(user);

    localStorage.setItem("users", JSON.stringify(users));

    alert("Signup successful!");

    setName("");
    setEmail("");
    setPassword("");

    navigate("/login");
  }

  return (
    <div className="signup-container">
      <div className="signup-card">

        <h2>Create Account</h2>
        <p className="signup-subtitle">
          Sign up to use URL Shortener
        </p>

        <form onSubmit={handleSignup}>

          <label>Name</label>
          <input
            type="text"
            placeholder="Enter Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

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

          <button type="submit" className="signup-btn">
            Sign Up
          </button>

        </form>

        <p className="login-link">
          Already have an account?
          <span onClick={() => navigate("/login")}>
            {" "}Login
          </span>
        </p>

      </div>
    </div>
  );
}

export default Signup;
