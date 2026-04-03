import React from "react";
//import "../App.css";

function Home() {
  return (
    <div className="main-container">

      {/* 🔥 TOP NAVBAR */}
      <div className="top-navbar">
        <h2>Student Portfolio Hub</h2>
      </div>

      <div className="content-area">

        {/* 🔥 SIDEBAR */}
        <div className="sidebar">
          <a href="/dashboard">Home</a>
          <a href="/profile">Profile</a>
          <a href="/projects">Projects</a>
          <a href="/resume">Resume</a>
          <a href="/contact">Contact</a>
        </div>

        {/* 🔥 MAIN CONTENT */}
        <div className="dashboard">

          <h1>Welcome to Dashboard 👋</h1>

          <div className="card-container">

            {/* 👤 PROFILE CARD */}
            <a href="/profile" className="card-link">
              <div className="card">
                <h3>👤 Profile</h3>
                <p>Manage your personal details</p>
              </div>
            </a>

            {/* 💼 PROJECTS CARD */}
            <a href="/projects" className="card-link">
              <div className="card">
                <h3>💼 Projects</h3>
                <p>Showcase your work</p>
              </div>
            </a>

            {/* 📄 RESUME CARD */}
            <a href="/resume" className="card-link">
              <div className="card">
                <h3>📄 Resume</h3>
                <p>Build your resume</p>
              </div>
            </a>

            {/* 📞 CONTACT CARD */}
            <a href="/contact" className="card-link">
              <div className="card">
                <h3>📞 Contact</h3>
                <p>Connect with others</p>
              </div>
            </a>

          </div>

        </div>
      </div>
    </div>
  );
}

export default Home;