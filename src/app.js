const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes= require("./routes/authRouter");
const profileRoutes=require("./routes/profileRouter")
const dashboardRoutes=require("./routes/dashboardRouter");
const universityRoutes = require('./routes/universityRouter');
const aiCounsellorRoutes = require('./routes/aiCounsellorRouter');
const aiChatRoutes = require("./routes/aiChatRouter")

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api", universityRoutes);
app.use("/api/ai", aiCounsellorRoutes);
app.use("/api/ai",aiChatRoutes);

app.get("/", (req, res) => {
  res.send("AI Counsellor Backend is running");
});

module.exports = app;