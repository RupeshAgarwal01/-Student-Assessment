import React, { useState } from "react";
import "../App.css";

function Contact() {
  const [msg, setMsg] = useState("");

  const handleSend = () => {
    if (!msg) {
      alert("Enter message ❌");
      return;
    }

    alert("Message Sent ✅");
  };

  return (
    <div className="main-container">

      <div className="top-navbar">
        <h2>Student Portfolio Hub</h2>
      </div>

      <div className="content-area">

        <div className="sidebar">
          <a href="/dashboard">Home</a>
          <a href="/profile">Profile</a>
          <a href="/projects">Projects</a>
          <a href="/resume">Resume</a>
          <a href="/contact">Contact</a>
        </div>

        <div className="dashboard">
          <h2>📞 Contact</h2>

          <textarea
            placeholder="Enter your message"
            onChange={(e) => setMsg(e.target.value)}
          />

          <button onClick={handleSend}>Send</button>
        </div>

      </div>
    </div>
  );
}

export default Contact;