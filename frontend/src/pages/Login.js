import { useState } from "react";
import { useNavigate } from "react-router-dom";
export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const nav = useNavigate();
  const handleLogin = async () => {
    const res = await fetch("http://localhost:5000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ username, password })
    });
    const data = await res.json();
    if (data.token) {
      localStorage.setItem("token", data.token);
      nav("/dashboard");
    } else {
      alert(data.message || "Login failed");
    }
  };
return (
  <div className="container">
    <h2 style={{ marginBottom: "15px" }}>Login</h2>
    <input
      placeholder="Username"
      onChange={(e) => setUsername(e.target.value)}
    />
    <input
      type="password"
      placeholder="Password"
      onChange={(e) => setPassword(e.target.value)}
    />
    <button style={{ marginTop: "10px" }} onClick={handleLogin}>
      Login
    </button>
  </div>
);
}