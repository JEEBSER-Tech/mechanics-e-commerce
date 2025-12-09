"use client";

import { useState } from "react";

export default function BookingPage() {
  const [formData, setFormData] = useState({
    name: "",
    carModel: "",
    problem: "",
  });

  const [msg, setMsg] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    if (res.ok) {
      setMsg("Booking submitted!");
      setFormData({ name: "", carModel: "", problem: "" });
    } else {
      setMsg("Failed to submit booking.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-3">
      <h3>Book a Mechanic</h3>

      <input
        name="name"
        className="form-control mb-3"
        placeholder="Your Name"
        value={formData.name}
        onChange={handleChange}
      />

      <input
        name="carModel"
        className="form-control mb-3"
        placeholder="Car Model"
        value={formData.carModel}
        onChange={handleChange}
      />

      <textarea
        name="problem"
        className="form-control mb-3"
        placeholder="Describe your problem"
        value={formData.problem}
        onChange={handleChange}
      />

      <button className="btn btn-primary w-100">Submit</button>

      {msg && <p className="mt-3">{msg}</p>}
    </form>
  );
}
