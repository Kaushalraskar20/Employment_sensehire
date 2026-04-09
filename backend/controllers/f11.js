const fs = require("fs");
const path = require("path");

const usersPath = path.join(__dirname, "../data/users.json");
const candidatesPath = path.join(__dirname, "../data/candidates.json");

function readJSON(filePath) {
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

// LOGIN
exports.loginUser = (req, res) => {
  const { username, password } = req.body;

  const users = readJSON(usersPath);

  const user = users.find(
    u => u.username === username && u.password === password
  );

  if (!user) {
    return res.status(401).json({ error: "Invalid credentials" });
  }

  res.json(user);
};

// GET CANDIDATE
exports.getCandidateData = (req, res) => {
  const { id } = req.params;

  const candidates = readJSON(candidatesPath);

  const candidate = candidates.find(c => c.id === id);

  if (!candidate) {
    return res.status(404).json({ error: "Candidate not found" });
  }

  res.json(candidate);
};