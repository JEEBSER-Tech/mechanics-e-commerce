"use client";
import { useEffect, useState } from "react";

export default function AdminDashboard() {
  const [bookings, setBookings] = useState([]);
  const [mechanics, setMechanics] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    setLoading(true);
    try {
      const res = await fetch("/api/bookings");
      const b = await res.json();
      setBookings(b);

      const rm = await fetch("/api/mechanics");
      const m = await rm.json();
      setMechanics(m);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function assign(bookingId, mechanicId) {
    if (!mechanicId) return;
    const res = await fetch("/api/bookings/assign", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ bookingId, mechanicId }),
    });
    const data = await res.json();
    if (res.ok) {
      alert("Mechanic assigned");
      fetchData();
    } else {
      alert(data.message || "Failed");
    }
  }

  if (loading) return <p>Loading...</p>;

  return (
    <div className="container py-4">
      <h2>Admin Dashboard</h2>

      {bookings.length === 0 && <p>No bookings yet.</p>}

      {bookings.map((b) => (
        <div key={b._id} className="card p-3 mt-3">
          <div className="d-flex justify-content-between">
            <div>
              <h5>{b.name} — {b.carModel}</h5>
              <p>{b.problem}</p>
              <p>Status: <strong>{b.status}</strong></p>
              <p>Assigned: {b.assignedMechanic ? (b.assignedMechanic.name || "—") : "—"}</p>
            </div>

            <div style={{ minWidth: 220 }}>
              <select className="form-select mb-2" defaultValue="">
                <option value="">Select mechanic</option>
                {mechanics.filter(m => m.isAvailable).map(m => (
                  <option key={m._id} value={m._id}>
                    {m.name} ({m.phone})
                  </option>
                ))}
              </select>

              <button
                className="btn btn-primary w-100"
                onClick={async (e) => {
                  const select = e.target.previousSibling;
                  const mechId = select.value;
                  await assign(b._id, mechId);
                }}
              >
                Assign Mechanic
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
