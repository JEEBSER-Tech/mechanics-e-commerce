"use client";
import { useEffect, useState } from "react";

export default function MechanicDashboard() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    fetchJobs();
  }, []);

  async function fetchJobs() {
    const res = await fetch("/api/bookings");
    const data = await res.json();
    // Ideally filter on server by mechanicId using session; here frontend filters after login
    // We expect next-auth session to expose user id; but for simplicity we fetch and filter by assignedMechanic
    // You can improve to fetch "/api/mechanics/myjobs"
    setJobs(data.filter(b => b.assignedMechanic)); // better server-side filtering recommended
  }

  async function updateStatus(id, status) {
    const res = await fetch(`/api/bookings/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      alert("Status updated");
      fetchJobs();
    } else {
      const data = await res.json();
      alert(data.message || "Failed");
    }
  }

  return (
    <div className="container py-4">
      <h2>Mechanic Dashboard</h2>

      {jobs.map(job => (
        <div key={job._id} className="card p-3 mt-3">
          <h5>{job.name} — {job.carModel}</h5>
          <p>{job.problem}</p>
          <p>Status: <strong>{job.status}</strong></p>

          <div className="d-flex gap-2">
            <button className="btn btn-sm btn-warning" onClick={() => updateStatus(job._id, "InProgress")}>Start</button>
            <button className="btn btn-sm btn-success" onClick={() => updateStatus(job._id, "Completed")}>Complete</button>
          </div>
        </div>
      ))}
    </div>
  );
}
