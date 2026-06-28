"use client";
import { useEffect, useState } from "react";

const slides = [
  { title: "Upgrade Your Ride", subtitle: "Premium Car Accessories by AutoVibe", img: "/car1.jpg" },
  { title: "Light Up the Road", subtitle: "Custom Headlights & Taillights", img: "/car2.jpg" },
  { title: "Style Meets Performance", subtitle: "Rims • Wraps • PPF Protection", img: "/car3.jpg" },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{ position: "relative", width: "100%", height: "100vh", minHeight: "500px", overflow: "hidden" }}>
      {slides.map((slide, i) => (
        <div key={i} style={{ position: "absolute", inset: 0, backgroundImage: `url(${slide.img})`, backgroundSize: "cover", backgroundPosition: "center", opacity: i === current ? 1 : 0, transition: "opacity 1s ease-in-out" }}>
          <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.55)" }} />
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", padding: "0 5rem" }}>
            <div style={{ color: "white", maxWidth: "600px" }}>
              <h1 style={{ fontSize: "3.5rem", fontWeight: "bold", lineHeight: 1.2 }}>{slide.title}</h1>
              <p style={{ marginTop: "1rem", fontSize: "1.2rem", color: "#ccc" }}>{slide.subtitle}</p>
              <div style={{ marginTop: "1.5rem", display: "flex", gap: "1rem" }}>
                <button style={{ background: "#dc2626", color: "white", padding: "12px 28px", borderRadius: "10px", fontWeight: "600", border: "none", cursor: "pointer" }}>Shop Now</button>
                <button style={{ border: "1px solid rgba(255,255,255,0.4)", color: "white", padding: "12px 28px", borderRadius: "10px", background: "transparent", cursor: "pointer" }}>WhatsApp</button>
              </div>
            </div>
          </div>
        </div>
      ))}
      <div style={{ position: "absolute", bottom: "20px", width: "100%", display: "flex", justifyContent: "center", gap: "8px", zIndex: 10 }}>
        {slides.map((_, i) => (
          <button key={i} onClick={() => setCurrent(i)} style={{ width: i === current ? "24px" : "8px", height: "8px", borderRadius: "4px", background: i === current ? "#dc2626" : "rgba(255,255,255,0.5)", border: "none", cursor: "pointer", transition: "all 0.3s" }} />
        ))}
      </div>
    </div>
  );
}