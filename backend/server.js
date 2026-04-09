const express = require("express");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// ✅ Updated API (dynamic score)
app.get("/api/compatibility/:candidateId/:jobId", (req, res) => {
  const score = Math.floor(Math.random() * 40) + 60; // 60–100 range
  res.json({ score });
});
app.get("/api/jobs", (req, res) => {
  res.json([
    { title: "Frontend Developer", description: "React-based role" },
    { title: "Backend Developer", description: "Node.js role" }
  ]);
});

const f11Routes = require("./routes/f11-routes");

app.use("/api", f11Routes);
// Start server
app.listen(3001, () => {
  console.log("Server running on port 3001");
});