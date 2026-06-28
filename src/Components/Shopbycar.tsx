"use client";

const brands = [
  { name: "Toyota", logo: "/toyota.png" },
  { name: "Honda", logo: "/honda.png" },
  { name: "KIA", logo: "/kia.png" },
  { name: "Hyundai", logo: "/hyundai.png" },
  { name: "MG", logo: "/mg.png" },
  { name: "BMW", logo: "/bmw.png" },
  { name: "Mercedes", logo: "/mercedes.png" },
  { name: "Audi", logo: "/audi.png" },
];

export default function ShopByCar() {
  return (
    <section style={{ background: "#0a0a0a", color: "#fff", padding: "80px 48px" }}>
      <div style={{ fontSize: "11px", letterSpacing: "5px", textTransform: "uppercase", color: "#E03030", marginBottom: "12px", fontWeight: 600 }}>Find Parts By Brand</div>
      <h2 style={{ fontSize: "42px", fontWeight: "bold", marginBottom: "12px" }}>Shop By Car</h2>
      <p style={{ color: "#999", marginBottom: "40px" }}>Select your car brand to explore compatible accessories.</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "20px" }}>
        {brands.map((brand) => (
          <div
            key={brand.name}
            style={{ background: "#ffffff", border: "1px solid #2a2a2a", padding: "30px", textAlign: "center", borderRadius: "12px", cursor: "pointer", transition: "border-color 0.3s" }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = "#E03030")}
            onMouseLeave={e => (e.currentTarget.style.borderColor = "#2a2a2a")}
          >
            <img src={brand.logo} alt={brand.name} style={{ width: "160px", height: "110px", objectFit: "contain", display: "block", margin: "0 auto 12px" }} />
            <h3 style={{ fontSize: "14px", fontWeight: 600, letterSpacing: "1px" }}>{brand.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}