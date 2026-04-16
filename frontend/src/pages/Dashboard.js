import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
export default function Dashboard() {
  const [status, setStatus] = useState("Not checked in");
  const nav = useNavigate();
  const token = localStorage.getItem("token");
  const handleAuthError = (data) => {
  if (data.message === "Token expired" || data.message === "No token") {
    alert("Session expired. Please login again.");
    localStorage.removeItem("token");
    window.location.href = "/";
  }
};
  const getStatus = async () => {
  const res = await fetch("http://localhost:5000/status", {
    headers: { Authorization: token }
  });
  const data = await res.json(); 
  handleAuthError(data); 
  setStatus(data.status); 
};
useEffect(() => {
  const timer = setTimeout(() => {
    alert("Session expired. Please login again.");
    localStorage.removeItem("token");
    window.location.href = "/";
  }, 15 * 60 * 1000);
  return () => clearTimeout(timer);
}, []);
  const handleCheckIn = async () => {
  const res = await fetch("http://localhost:5000/checkin", {
    method: "POST",
    headers: { Authorization: token }
  });
  const data = await res.json();
  handleAuthError(data);
  if (data.message) {
    alert(data.message); // shows error
  } else {
    alert("Checked in");
  }
  getStatus();
};
  const handleCheckOut = async () => {
  const res = await fetch("http://localhost:5000/checkout", {
    method: "POST",
    headers: { Authorization: token }
  });
  const data = await res.json(); 
  handleAuthError(data); 
  alert("Checked out");
  getStatus();
};
  return (
  <div style={{ padding: "20px" }}>
    <div className="container" style={{ width: "400px" }}>
      <h2>Dashboard</h2>
      <h3>Status: {status}</h3>
      <div className="button-group">
        <button
          onClick={handleCheckIn}
          disabled={status === "Checked in" || status === "Checked out"}
        >
          Check In
        </button>
        <button
          onClick={handleCheckOut}
          disabled={status !== "Checked in"}
        >
          Check Out
        </button>
      </div>
      <div className="button-group" style={{ marginTop: "15px" }}>
        <button onClick={() => nav("/timesheet")}>
          Timesheet
        </button>
        <button onClick={() => nav("/leave")}>
          Leave
        </button>
      </div>
    </div>
  </div>
);
}