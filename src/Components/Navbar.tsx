"use client";
import { useState } from "react";

const navLinks = ["Home", "Products", "Categories", "Brands", "Contact"];

const allProducts = [
  "Crystal Clear PPF Film",
  "LED Headlight Kit H4 6000K",
  "Android Touch Screen 9 inch",
  "Sport Steering Wheel Carbon",
  "Ultimate Liquid Wax 473ml",
  "RS Alloy Wheels 17 inch",
];

export default function Navbar() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const filtered = query.length > 1
    ? allProducts.filter(p => p.toLowerCase().includes(query.toLowerCase()))
    : [];

  return (
    <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000, padding: "0 48px", height: "64px", display: "flex", alignItems: "center", justifyContent: "space-between", background: "#050505", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
      <div style={{ fontFamily: "serif", fontSize: "26px", fontWeight: 900, letterSpacing: "4px", cursor: "pointer" }}>
        <span style={{ color: "#E03030" }}>AUTO</span>
        <span style={{ color: "#fff" }}>VIBE</span>
      </div>

      {searchOpen ? (
        <div style={{ display: "flex", alignItems: "center", gap: "8px", flex: 1, margin: "0 40px", position: "relative" }}>
          <input
            autoFocus
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search products..."
            style={{ flex: 1, background: "#111", border: "1px solid #E03030", color: "#fff", padding: "8px 16px", borderRadius: "6px", fontSize: "14px", outline: "none" }}
          />
          <button onClick={() => { setSearchOpen(false); setQuery(""); }} style={{ background: "transparent", border: "none", color: "#aaa", cursor: "pointer", fontSize: "20px" }}>✕</button>
          {filtered.length > 0 && (
            <div style={{ position: "absolute", top: "44px", left: 0, right: "40px", background: "#111", border: "1px solid #333", borderRadius: "8px", overflow: "hidden", zIndex: 100 }}>
              {filtered.map((p) => (
                <div key={p} style={{ padding: "12px 16px", color: "#fff", cursor: "pointer", fontSize: "14px", borderBottom: "1px solid #222" }}
                  onMouseEnter={e => (e.currentTarget.style.background = "#1a1a1a")}
                  onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
                >
                  {p}
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <ul style={{ display: "flex", gap: "36px", listStyle: "none" }}>
          {navLinks.map((l) => (
            <li key={l}><a href="#" style={{ color: "#aaa", textDecoration: "none", fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase" }}>{l}</a></li>
          ))}
        </ul>
      )}

      <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
        <button onClick={() => setSearchOpen(!searchOpen)} style={{ background: "transparent", border: "none", color: "#fff", cursor: "pointer", display: "flex", alignItems: "center" }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/>
            <path d="m21 21-4.35-4.35"/>
          </svg>
        </button>
        <button style={{ background: "#E03030", color: "#fff", border: "none", padding: "10px 28px", fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase", cursor: "pointer", fontWeight: 700 }}>Shop Now</button>
      </div>
    </nav>
  );
}