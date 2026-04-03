import React, { useState } from "react";
import axios from "axios";   // ✅ ADD THIS
import "../App.css";

function Profile() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    skills: "",
    education: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    const { name, email, phone, skills, education } = form;

    if (!name || !email || !phone || !skills || !education) {
      alert("Fill all fields ❌");
      return;
    }

    try {
      // ✅ SEND DATA TO BACKEND
      await axios.post("http://localhost:5000/add-profile", form);

      alert("Profile Saved in DB ✅");

      // 👉 Go to Projects page
      window.location.href = "/projects";

    } catch (err) {
      console.error(err);
      alert("Error saving profile ❌");
    }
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
          <h2>👤 Full Profile</h2>

          <input name="name" placeholder="Name" onChange={handleChange} />
          <input name="email" placeholder="Email" onChange={handleChange} />
          <input name="phone" placeholder="Phone" onChange={handleChange} />
          <textarea name="skills" placeholder="Skills" onChange={handleChange} />
          <textarea name="education" placeholder="Education" onChange={handleChange} />

          <button onClick={handleSave}>Save & Next ➡️</button>
        </div>
      </div>
    </div>
  );
}

export default Profile;