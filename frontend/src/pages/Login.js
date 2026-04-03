import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "../App.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {

    if (!email || !password) {
      alert("Please fill all fields ❌");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/login", {
        email,
        password
      });

      alert(res.data);

      if (res.data === "Login Successful") {
        navigate("/dashboard");
      }

    } catch {
      alert("Login failed ❌");
    }
  };

  return (
    <>
      <div className="top-navbar">
        <h2>Portfolio Hub</h2>
        <div>
          <Link to="/login">Login</Link>
          <Link to="/">Signup</Link>
        </div>
      </div>

      <div className="auth-container">
        <h2>Login</h2>

        <input placeholder="Email"
          onChange={(e) => setEmail(e.target.value)} />

        <input type="password" placeholder="Password"
          onChange={(e) => setPassword(e.target.value)} />

        <button onClick={handleLogin}>Login</button>

        <p>
          Don’t have an account? <Link to="/">Signup</Link>
        </p>
      </div>
    </>
  );
}

export default Login;