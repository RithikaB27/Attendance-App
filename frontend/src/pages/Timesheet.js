import { useEffect, useState } from "react";
export default function Timesheet() {
  const [records, setRecords] = useState([]);
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const token = localStorage.getItem("token");
  const handleAuthError = (data) => {
    if (data.message === "Token expired" || data.message === "No token") {
      alert("Session expired");
      localStorage.removeItem("token");
      window.location.href = "/";
    }
  };
  useEffect(() => {
    fetch("http://localhost:5000/records", {
      headers: { Authorization: token }
    })
      .then(res => res.json())
      .then(data => {
        handleAuthError(data);
        setRecords(data);
      });
  }, []);
  return (
    <div className="container">
  <h2>Timesheet</h2>
  <input type="date" onChange={(e) => setFromDate(e.target.value)} />
  <input type="date" onChange={(e) => setToDate(e.target.value)} />
      <br /><br />
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Date</th>
            <th>Check In</th>
            <th>Check Out</th>
            <th>Total Hours</th>
          </tr>
        </thead>
        <tbody>
          {records
            .filter(r => {
              if (!fromDate || !toDate) return true;

              const recordDate = new Date(r.checkIn)
                .toISOString()
                .split("T")[0];
              return recordDate >= fromDate && recordDate <= toDate;
            })
            .map((r, i) => (
              <tr key={i}>
                <td>{new Date(r.checkIn).toLocaleDateString()}</td>
                <td>
                  {r.checkIn && new Date(r.checkIn).toLocaleTimeString()}
                </td>
                <td>
                  {r.checkOut && new Date(r.checkOut).toLocaleTimeString()}
                </td>
                <td>
                  {r.checkIn && r.checkOut
                    ? ((new Date(r.checkOut) - new Date(r.checkIn)) / (1000 * 60 * 60)).toFixed(2)
                    : "-"
                  }
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}