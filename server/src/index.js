const express = require("express");
const cors = require("cors");
require("dotenv").config();

const db = require("./db");
const authRoutes = require("./routes/auth");
const userRoutes = require("./routes/user");
const adminRoutes = require("./routes/admin");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: true, credentials: true }));
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "OLMS Backend API is running!" });
});

app.get("/api/health", async (req, res) => {
  try {
    await db.query("SELECT 1");
    res.json({ status: "ok", database: "MySQL connected!" });
  } catch (err) {
    res.status(500).json({ status: "error", error: err.message });
  }
});

app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/admin", adminRoutes);

app.use("/api/*", (req, res) => {
  res.status(404).json({ message: "API endpoint not found." });
});

// Localhost-এ চালানোর জন্য:
if (require.main === module) {
  app.listen(PORT, async () => {
    try {
      await db.query("SELECT NOW()");
      console.log(
        `✅ MySQL connected! Server running on http://localhost:${PORT}`,
      );
    } catch (err) {
      console.error("❌ MySQL Error:", err.message);
    }
  });
}

// Vercel Serverless-এর জন্য:
module.exports = app;
// v2
