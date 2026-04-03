import React from "react";
import "../App.css";

function Resume() {
  const profile = JSON.parse(localStorage.getItem("profile"));
  const projects = JSON.parse(localStorage.getItem("projects"));

  const downloadResume = () => {
    const content = `
Name: ${profile?.name}
Email: ${profile?.email}
Phone: ${profile?.phone}

Skills:
${profile?.skills}

Education:
${profile?.education}

Projects:
${projects?.join(", ")}
`;

    const blob = new Blob([content], { type: "text/plain" });
    const link = document.createElement("a");

    link.href = URL.createObjectURL(blob);
    link.download = "resume.txt";
    link.click();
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
          <h2>📄 Resume Preview</h2>

          {profile && (
            <div className="resume-box">
              <p><b>Name:</b> {profile.name}</p>
              <p><b>Email:</b> {profile.email}</p>
              <p><b>Phone:</b> {profile.phone}</p>
              <p><b>Skills:</b> {profile.skills}</p>
              <p><b>Education:</b> {profile.education}</p>
              <p><b>Projects:</b> {projects?.join(", ")}</p>
            </div>
          )}

          <button onClick={downloadResume}>Download Resume</button>
        </div>
      </div>
    </div>
  );
}

export default Resume;