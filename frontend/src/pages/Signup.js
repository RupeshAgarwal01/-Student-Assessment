import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "../App.css";

function Signup() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {

    if (!name || !email || !password) {
      alert("Please fill all fields ❌");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/signup", {
        name,
        email,
        password
      });

      alert(res.data);
      navigate("/login");

    } catch {
      alert("Signup failed ❌");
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
        <h2>Signup</h2>

        <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
        <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
        <input type="password" placeholder="Password"
          onChange={(e) => setPassword(e.target.value)} />

        <button onClick={handleSignup}>Signup</button>

        <p>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </>
  );
}

export default Signup;