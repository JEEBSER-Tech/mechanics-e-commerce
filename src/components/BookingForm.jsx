"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function BookingForm() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", carModel: "", problem: "", phone: "", email: "" });
  const [msg, setMsg] = useState("");

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setMsg("Booking submitted!");
        setForm({ name: "", carModel: "", problem: "", phone: "", email: "" });
        setTimeout(() => router.push("/"), 1000);
      } else {
        const d = await res.json();
        setMsg(d.message || "Failed to submit");
      }
    } catch (err) {
      setMsg("Network error");
    }
  };

  return (
    <form onSubmit={onSubmit} className="p-4 bg-dark text-light rounded-3 mt-4">
      <h3>Book a Service</h3>
      {msg && <p className="text-warning">{msg}</p>}
      <input name="name" value={form.name} onChange={onChange} placeholder="Name" className="form-control mb-2" required />
      <input name="carModel" value={form.carModel} onChange={onChange} placeholder="Car Model" className="form-control mb-2" required />
      <textarea name="problem" value={form.problem} onChange={onChange} placeholder="Problem" className="form-control mb-2" required />
      <input name="phone" value={form.phone} onChange={onChange} placeholder="Phone" className="form-control mb-2" />
      <input name="email" value={form.email} onChange={onChange} placeholder="Email" className="form-control mb-2" />
      <button className="btn btn-primary w-100">Submit Booking</button>
    </form>
  );
}