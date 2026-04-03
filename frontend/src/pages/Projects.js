import React, { useState } from "react";
import axios from "axios";   // ✅ ADD THIS
import "../App.css";

function Projects() {
  const [project, setProject] = useState("");
  const [list, setList] = useState([]);

  const addProject = async () => {
    if (!project) {
      alert("Enter project ❌");
      return;
    }

    try {
      // ✅ SEND TO BACKEND (MongoDB)
      await axios.post("http://localhost:5000/add-project", {
        title: project
      });

      // ✅ Update UI
      setList([...list, project]);
      setProject("");

      alert("Project Saved in DB ✅");

    } catch (err) {
      console.error(err);
      alert("Error saving project ❌");
    }
  };

  const goNext = () => {
    if (list.length === 0) {
      alert("Add at least one project ❌");
      return;
    }

    window.location.href = "/resume";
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
          <h2>💼 Projects</h2>

          <input
            value={project}
            placeholder="Project name"
            onChange={(e) => setProject(e.target.value)}
          />

          <button onClick={addProject}>Add</button>

          <ul>
            {list.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </ul>

          <button onClick={goNext}>Next ➡️ Resume</button>
        </div>
      </div>
    </div>
  );
}

export default Projects;