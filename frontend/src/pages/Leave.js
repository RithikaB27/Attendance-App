import { useEffect, useState } from "react";
export default function Leave() {
  const [leaves, setLeaves] = useState([]);
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [type, setType] = useState("Sick");
  const [reason, setReason] = useState("");
  const token = localStorage.getItem("token");
  const handleAuthError = (data) => {
    if (data.message === "Token expired" || data.message === "No token") {
      alert("Session expired");
      localStorage.removeItem("token");
      window.location.href = "/";
    }
  };
  const fetchLeaves = () => {
    fetch("http://localhost:5000/leaves", {
      headers: { Authorization: token }
    })
      .then(res => res.json())
      .then(data => {
        handleAuthError(data);
        setLeaves(data);
      });
  };
  const applyLeave = async () => {
    if (!start || !end || !reason) {
      alert("Please fill all fields");
      return;
    }
    const res = await fetch("http://localhost:5000/leave", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: token
      },
      body: JSON.stringify({
        startDate: start,
        endDate: end,
        type,
        reason
      })
    });
    const data = await res.json();
    handleAuthError(data);
    alert("Leave applied");
    setStart("");
    setEnd("");
    setReason("");
    fetchLeaves();
  };
  useEffect(() => {
    fetchLeaves();
  }, []);
  return (
    <div className="container">
      <h2>Apply Leave</h2>
      <input type="date" value={start} onChange={(e) => setStart(e.target.value)} />
      <input type="date" value={end} onChange={(e) => setEnd(e.target.value)} />
      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option value="Sick">Sick</option>
        <option value="Casual">Casual</option>
      </select>
      <input
        placeholder="Reason"
        value={reason}
        onChange={(e) => setReason(e.target.value)}
      />
      <button onClick={applyLeave}>Apply Leave</button>
      <h3>Leave Records</h3>
      <table>
        <thead>
          <tr>
            <th>Start</th>
            <th>End</th>
            <th>Type</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {leaves.map((l, i) => (
            <tr key={i}>
              <td>{new Date(l.startDate).toLocaleDateString()}</td>
              <td>{new Date(l.endDate).toLocaleDateString()}</td>
              <td>{l.type}</td>
              <td>{l.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}