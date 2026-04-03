const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const User = require("./models/User");
const Profile = require("./models/Profile");
const Project = require("./models/Project");

const app = express();

app.use(express.json());
app.use(cors());

/* ✅ MongoDB Connection */
mongoose.connect("mongodb://127.0.0.1:27017/student_portfolio")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

/* ================= SIGNUP ================= */
app.post("/signup", async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.send("All fields are required ❌");
  }

  try {
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.send("User already exists ⚠️");
    }

    const newUser = new User({ name, email, password });
    await newUser.save();

    res.send("Signup Successful ✅");

  } catch (err) {
    res.send("Error in Signup ❌");
  }
});

/* ================= LOGIN ================= */
app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.send("All fields are required ❌");
  }

  try {
    const user = await User.findOne({ email, password });

    if (user) {
      res.send("Login Successful");
    } else {
      res.send("Invalid Credentials ❌");
    }

  } catch (err) {
    res.send("Error in Login ❌");
  }
});
app.post("/add-profile", async (req, res) => {
  try {
    const data = new Profile(req.body);
    await data.save();
    res.send("Profile Saved");
  } catch (err) {
    console.log(err);
    res.status(500).send("Error");
  }
});

app.post("/add-project", async (req, res) => {
  try {
    const data = new Project(req.body);
    await data.save();
    res.send("Project Saved");
  } catch (err) {
    console.log(err);
    res.status(500).send("Error");
  }
});

/* SERVER */
app.listen(5000, () => {
  console.log("Server running on port 5000");
});