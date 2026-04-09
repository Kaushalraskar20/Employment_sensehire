import { useState } from "react";
import "./f11.css";

export default function F11() {
  const [user, setUser] = useState(null);
  const [form, setForm] = useState({ username: "", password: "" });
  const [candidate, setCandidate] = useState(null);

  const handleLogin = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      const data = await res.json();

      if (data.error) {
        alert("Invalid login");
        return;
      }

      setUser(data);

      // fetch candidate data
      const candRes = await fetch(
        `http://localhost:5000/api/candidate/${data.id}`
      );
      const candData = await candRes.json();

      setCandidate(candData);

    } catch (err) {
      console.log(err);
    }
  };

  // LOGIN UI
  if (!user) {
    return (
      <div className="container loginBox">
        <h2>Login</h2>
        <input
          placeholder="Username"
          onChange={e => setForm({ ...form, username: e.target.value })}
        />
        <input
          type="password"
          placeholder="Password"
          onChange={e => setForm({ ...form, password: e.target.value })}
        />
        <button onClick={handleLogin}>Login</button>
      </div>
    );
  }

  // DASHBOARD UI
  return (
    <div className="container">
      <h2 className="title">Candidate Dashboard</h2>

      <h3>Welcome {user.username}</h3>

      {candidate && (
        <div className="card">
          <h4>Profile</h4>
          <p>Name: {candidate.name}</p>
          <p>Role: {candidate.role}</p>
        </div>
      )}

      <div className="jobs">
        <h3>Recommended Jobs</h3>

        <div className="card">
          Frontend Developer - Match Score: 85%
        </div>

        <div className="card">
          Backend Developer - Match Score: 78%
        </div>
      </div>
    </div>
  );
}