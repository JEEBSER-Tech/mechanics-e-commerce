"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  return (
    <nav
      style={{
        padding: "15px",
        background: "#222",
        color: "#fff",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        position: "relative",
      }}
    >
      {/* LOGO */}
      <h2 style={{ margin: 0 }}>Mechanic App</h2>

      {/* DESKTOP MENU */}
      <div
        style={{
          display: "flex",
          gap: "25px",
          alignItems: "center",
        }}
        className="desktop-menu"
      >
        <Link href="/" style={linkStyle}>Home</Link>

        {/* Desktop Dropdown */}
        <div style={{ position: "relative" }}
          onMouseEnter={() => setServicesOpen(true)}
          onMouseLeave={() => setServicesOpen(false)}
        >
          <span style={{ ...linkStyle, cursor: "pointer" }}>Services ▾</span>

          {servicesOpen && (
            <div style={dropdownBox}>
              <Link href="/services" style={dropdownItem}>All Services</Link>
              <Link href="/services/brake-repair" style={dropdownItem}>Brake Repair</Link>
              <Link href="/services/engine-diagnosis" style={dropdownItem}>Engine Diagnosis</Link>
              <Link href="/services/oil-change" style={dropdownItem}>Oil Change</Link>
              <Link href="/services/battery-service" style={dropdownItem}>Battery Service</Link>
            </div>
          )}
        </div>

        <Link href="/booking" style={linkStyle}>Booking</Link>
        <Link href="/dashboard/admin" style={linkStyle}>Admin</Link>
        <Link href="/dashboard/customer" style={linkStyle}>Customer</Link>
        <Link href="/loginPage" style={linkStyle}>Login</Link>
        <Link href="/registerPage" style={linkStyle}>Register</Link>

      </div>

      {/* MOBILE HAMBURGER ICON */}
      <div
        className="mobile-menu-icon"
        onClick={() => setMenuOpen(!menuOpen)}
        style={{
          fontSize: "26px",
          cursor: "pointer",
          display: "none",
        }}
      >
        ☰
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div style={mobileMenu}>
          <Link href="/" style={mobileItem}>Home</Link>

          {/* Mobile Dropdown */}
          <div onClick={() => setServicesOpen(!servicesOpen)} style={mobileItem}>
            Services ▾
          </div>

          {servicesOpen && (
            <div style={{ paddingLeft: "20px" }}>
              <Link href="/services" style={mobileSubItem}>All Services</Link>
              <Link href="/services/brake-repair" style={mobileSubItem}>Brake Repair</Link>
              <Link href="/services/engine-diagnosis" style={mobileSubItem}>Engine Diagnosis</Link>
              <Link href="/services/oil-change" style={mobileSubItem}>Oil Change</Link>
              <Link href="/services/battery-service" style={mobileSubItem}>Battery Service</Link>
            </div>
          )}

          <Link href="/booking" style={mobileItem}>Booking</Link>
          <Link href="/dashboard/admin" style={mobileItem}>Admin</Link>
          <Link href="/dashboard/customer" style={mobileItem}>Customer</Link>
        </div>
      )}
    </nav>
  );
}


/* ==== SHARED STYLES ==== */
const linkStyle = {
  color: "#fff",
  textDecoration: "none",
};

const dropdownBox = {
  position: "absolute",
  top: "25px",
  left: 0,
  background: "#333",
  padding: "10px 0",
  borderRadius: "4px",
  minWidth: "180px",
  boxShadow: "0 4px 8px rgba(0,0,0,0.4)",
  zIndex: 1000,
};

const dropdownItem = {
  display: "block",
  padding: "10px 15px",
  color: "#fff",
  textDecoration: "none",
  borderBottom: "1px solid #444",
};

/* ==== MOBILE MENU STYLES ==== */
const mobileMenu = {
  position: "absolute",
  top: "60px",
  right: "0",
  background: "#222",
  width: "70%",
  padding: "15px",
  display: "flex",
  flexDirection: "column",
  gap: "10px",
  animation: "slideDown 0.3s ease",
};

const mobileItem = {
  padding: "10px 0",
  color: "#fff",
  textDecoration: "none",
  cursor: "pointer",
  borderBottom: "1px solid #444",
};

const mobileSubItem = {
  padding: "8px 0",
  color: "#bbb",
  textDecoration: "none",
  display: "block",
};
