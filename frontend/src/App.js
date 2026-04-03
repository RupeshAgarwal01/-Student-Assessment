import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";

import Profile from "./pages/Profile";
import Projects from "./pages/Projects";
import Resume from "./pages/Resume";
import Contact from "./pages/Contact";

function App() {
  return (
    <Routes>

      {/* 🔐 AUTH ROUTES */}
      <Route path="/" element={<Signup />} />
      <Route path="/login" element={<Login />} />

      {/* 🏠 MAIN PAGES */}
      <Route path="/dashboard" element={<Home />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/resume" element={<Resume />} />
      <Route path="/contact" element={<Contact />} />

    </Routes>
  );
}

export default App;