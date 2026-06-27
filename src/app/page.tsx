"use client";
import { useEffect, useState } from "react";

const navLinks = ["Home", "Products", "Categories", "Brands", "Contact"];
const stats = [{ num: "500", label: "Products" }, { num: "12K", label: "Happy Customers" }, { num: "50", label: "Top Brands" }, { num: "8", label: "Years Experience" }];
const categories = [{ icon: "🔧", name: "Performance", count: 142 }, { icon: "💡", name: "Lighting", count: 98 }, { icon: "🛡️", name: "Protection", count: 75 }, { icon: "🎧", name: "Audio & Tech", count: 110 }, { icon: "🪑", name: "Interior", count: 89 }, { icon: "🧴", name: "Car Care", count: 64 }, { icon: "🏎️", name: "Exterior Styling", count: 121 }, { icon: "🔩", name: "Wheels & Tyres", count: 53 }];
const products = [
  { brand: "3M", name: "Crystal Clear PPF Film", price: "PKR 18,500", old: "PKR 24,000", badge: "Best Seller", rating: 5, reviews: 128, icon: "🚗", desc: "Professional-grade paint protection film that shields your car from scratches, stone chips, and UV damage. Self-healing technology restores minor scratches automatically.", features: ["Self-healing technology", "UV resistant", "10 year warranty", "Crystal clear finish"], images: ["🚗", "🛡️", "✨"] },
  { brand: "Osram", name: "LED Headlight Kit H4 6000K", price: "PKR 6,200", old: "PKR 8,500", badge: "New", rating: 4, reviews: 74, icon: "💡", desc: "Ultra-bright 6000K white LED headlight kit for superior night visibility. Direct plug-and-play replacement with 300% more brightness.", features: ["6000K cool white", "300% brighter", "Plug & play", "50,000 hour lifespan"], images: ["💡", "🔦", "🌟"] },
  { brand: "Pioneer", name: "Android Touch Screen 9 inch", price: "PKR 32,000", old: null, badge: null, rating: 5, reviews: 201, icon: "🔊", desc: "9-inch HD touchscreen Android head unit with built-in GPS, Bluetooth, WiFi. Supports CarPlay and Android Auto for seamless smartphone integration.", features: ["9 inch HD display", "Android Auto & CarPlay", "Built-in GPS", "4K video playback"], images: ["🔊", "📱", "🗺️"] },
  { brand: "Nardi", name: "Sport Steering Wheel Carbon", price: "PKR 14,000", old: "PKR 19,000", badge: "Sale", rating: 4, reviews: 43, icon: "🪑", desc: "Premium sport steering wheel with real carbon fiber accents and genuine leather grip. Ergonomic design reduces driver fatigue.", features: ["Real carbon fiber", "Genuine leather grip", "350mm diameter", "Universal fitment"], images: ["🪑", "🏎️", "⚡"] },
  { brand: "Meguiar's", name: "Ultimate Liquid Wax 473ml", price: "PKR 3,800", old: null, badge: null, rating: 5, reviews: 319, icon: "🧴", desc: "Professional-grade liquid wax providing up to 12 months of protection. Synthetic polymer formula creates brilliant shine while repelling water and UV rays.", features: ["12 month protection", "Water repellent", "UV protection", "Easy application"], images: ["🧴", "✨", "🚗"] },
  { brand: "BBS", name: "RS Alloy Wheels 17 inch", price: "PKR 95,000", old: null, badge: "Hot", rating: 5, reviews: 57, icon: "🔩", desc: "Iconic BBS RS multi-piece alloy wheels in classic silver finish. Lightweight forged construction reduces unsprung weight for improved handling.", features: ["Forged aluminum", "17 inch diameter", "Set of 4 wheels", "Includes center caps"], images: ["🔩", "🏎️", "⚙️"] },
];

type Product = typeof products[0];

function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const obs = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }), { threshold: 0.1 });
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

function ProductModal({ product, onClose }: { product: Product; onClose: () => void }) {
  const [activeImg, setActiveImg] = useState(0);
  const [added, setAdded] = useState(false);
  useEffect(() => { document.body.style.overflow = "hidden"; return () => { document.body.style.overflow = ""; }; }, []);
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 9999, display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }} onClick={onClose}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.85)", backdropFilter: "blur(8px)" }} />
      <div style={{ position: "relative", background: "#111", width: "100%", maxWidth: "900px", maxHeight: "90vh", overflow: "auto", animation: "modalIn 0.3s ease" }} onClick={e => e.stopPropagation()}>
        <button onClick={onClose} style={{ position: "absolute", top: "20px", right: "20px", background: "#1a1a1a", color: "#fff", border: "none", width: "36px", height: "36px", fontSize: "18px", cursor: "pointer", zIndex: 10 }}>✕</button>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
          <div style={{ background: "#ffffff", padding: "40px" }}>
            <div style={{ height: "280px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "120px", background: "#0f0f0f", marginBottom: "16px", position: "relative" }}>
              {product.images[activeImg]}
              {product.badge && <div style={{ position: "absolute", top: "16px", left: "16px", background: "#E03030", color: "#fff", fontSize: "10px", letterSpacing: "2px", textTransform: "uppercase", padding: "4px 12px", fontWeight: 700 }}>{product.badge}</div>}
            </div>
            <div style={{ display: "flex", gap: "8px" }}>
              {product.images.map((img, i) => (
                <div key={i} onClick={() => setActiveImg(i)} style={{ flex: 1, height: "72px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "32px", background: activeImg === i ? "#1a1a1a" : "#0f0f0f", border: activeImg === i ? "2px solid #E03030" : "2px solid transparent", cursor: "pointer", transition: "all 0.2s" }}>{img}</div>
              ))}
            </div>
          </div>
          <div style={{ padding: "40px" }}>
            <div style={{ fontSize: "10px", letterSpacing: "3px", textTransform: "uppercase", color: "#E03030", marginBottom: "8px" }}>{product.brand}</div>
            <h2 style={{ fontFamily: "serif", fontSize: "28px", fontWeight: 900, color: "#fff", marginBottom: "16px", lineHeight: 1.2 }}>{product.name}</h2>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "20px" }}>
              <span style={{ color: "#f5c518", fontSize: "16px" }}>{"★".repeat(product.rating)}{"☆".repeat(5 - product.rating)}</span>
              <span style={{ color: "#555", fontSize: "13px" }}>({product.reviews} reviews)</span>
            </div>
            <div style={{ marginBottom: "24px", paddingBottom: "24px", borderBottom: "1px solid #1a1a1a" }}>
              <span style={{ fontFamily: "serif", fontSize: "32px", fontWeight: 900, color: "#fff" }}>{product.price}</span>
              {product.old && <span style={{ fontSize: "16px", color: "#444", textDecoration: "line-through", marginLeft: "12px" }}>{product.old}</span>}
            </div>
            <p style={{ fontSize: "13px", color: "#666", lineHeight: 1.8, marginBottom: "24px" }}>{product.desc}</p>
            <div style={{ marginBottom: "32px" }}>
              <div style={{ fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase", color: "#888", marginBottom: "12px" }}>Key Features</div>
              {product.features.map((f, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
                  <div style={{ width: "6px", height: "6px", background: "#E03030", flexShrink: 0 }} />
                  <span style={{ fontSize: "13px", color: "#bbb" }}>{f}</span>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: "12px" }}>
              <button onClick={() => { setAdded(true); setTimeout(() => setAdded(false), 2000); }} style={{ flex: 1, background: added ? "#1a6b1a" : "#E03030", color: "#fff", border: "none", padding: "14px", fontSize: "12px", letterSpacing: "2px", textTransform: "uppercase", cursor: "pointer", fontWeight: 700, transition: "all 0.3s" }}>{added ? "✓ Added!" : "Add to Cart"}</button>
              <button style={{ flex: 1, background: "transparent", color: "#fff", border: "1px solid #333", padding: "14px", fontSize: "12px", letterSpacing: "2px", textTransform: "uppercase", cursor: "pointer", fontWeight: 600 }} onMouseEnter={e => { e.currentTarget.style.borderColor = "#E03030"; e.currentTarget.style.color = "#E03030"; }} onMouseLeave={e => { e.currentTarget.style.borderColor = "#333"; e.currentTarget.style.color = "#fff"; }} onClick={() => { window.open('https://wa.me/923019789464?text=Hi! I am interested in: ' + product.name); window.open('https://wa.me/923224925123?text=Hi! I am interested in: ' + product.name); }}>WhatsApp Order</button>
            </div>
          </div>
        </div>
      </div>
      <style>{`@keyframes modalIn { from { opacity:0; transform:scale(0.95) translateY(20px); } to { opacity:1; transform:scale(1) translateY(0); } } .reveal { opacity:0; transform:translateY(30px); transition:opacity 0.7s ease,transform 0.7s ease; } .reveal.visible { opacity:1; transform:translateY(0); }`}</style>
    </div>
  );
}

function Navbar() {
  return (
    <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000, padding: "0 48px", height: "64px", display: "flex", alignItems: "center", justifyContent: "space-between", background: "rgba(10,10,10,0.98)", borderBottom: "1px solid #1e1e1e" }}>
      <div style={{ fontFamily: "serif", fontSize: "26px", fontWeight: 900, letterSpacing: "4px", cursor: "pointer" }}><span style={{ color: "#E03030" }}>AUTO</span><span style={{ color: "#fff" }}>VIBE</span></div>
      <ul style={{ display: "flex", gap: "36px", listStyle: "none" }}>{navLinks.map((l) => (<li key={l}><a href="#" style={{ color: "#888", textDecoration: "none", fontSize: "12px", letterSpacing: "2px", textTransform: "uppercase", fontWeight: 500 }} onMouseEnter={e => (e.currentTarget.style.color = "#fff")} onMouseLeave={e => (e.currentTarget.style.color = "#888")}>{l}</a></li>))}</ul>
      <button style={{ background: "#E03030", color: "#fff", border: "none", padding: "10px 28px", fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase", cursor: "pointer", fontWeight: 700 }} onMouseEnter={e => (e.currentTarget.style.background = "#B01010")} onMouseLeave={e => (e.currentTarget.style.background = "#E03030")}>Shop Now</button>
    </nav>
  );
}

function Hero() {
  return (
    <section style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 48px", paddingTop: "80px", position: "relative", overflow: "hidden", backgroundImage: "url('https://images.unsplash.com/photo-1624085568108-36410cfe4d24?w=1920&q=80')", backgroundSize: "cover", backgroundPosition: "center" }}>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.55) 60%, rgba(20,0,0,0.75) 100%)" }} />
      <div style={{ position: "absolute", right: "-20px", top: "50%", transform: "translateY(-50%)", fontFamily: "serif", fontSize: "220px", fontWeight: 900, color: "rgba(255,255,255,0.03)", letterSpacing: "-10px", pointerEvents: "none", userSelect: "none", lineHeight: 1 }}>AUTO</div>
      <div style={{ position: "relative", zIndex: 2, maxWidth: "800px" }}>
        <div style={{ fontSize: "11px", letterSpacing: "5px", textTransform: "uppercase", color: "#E03030", marginBottom: "20px", fontWeight: 600 }}>Pakistan&apos;s Premier Car Accessories</div>
        <h1 style={{ fontFamily: "serif", fontSize: "clamp(60px, 10vw, 110px)", lineHeight: 0.88, fontWeight: 900, marginBottom: "32px" }}>
          <span style={{ display: "block", color: "#fff" }}>ELEVATE</span>
          <span style={{ display: "block", color: "#E03030" }}>YOUR</span>
          <span style={{ display: "block", WebkitTextStroke: "1px #888", color: "transparent" }}>DRIVE</span>
        </h1>
        <p style={{ fontSize: "15px", color: "#aaa", maxWidth: "420px", lineHeight: 1.9, fontWeight: 300, marginBottom: "44px" }}>Performance parts, premium styling, and professional protection — everything your car deserves.</p>
        <div style={{ display: "flex", gap: "16px", marginBottom: "72px" }}>
          <button style={{ background: "#E03030", color: "#fff", border: "none", padding: "16px 40px", fontSize: "12px", letterSpacing: "2px", textTransform: "uppercase", cursor: "pointer", fontWeight: 700 }} onMouseEnter={e => (e.currentTarget.style.background = "#B01010")} onMouseLeave={e => (e.currentTarget.style.background = "#E03030")}>Explore Products</button>
          <button style={{ background: "transparent", color: "#fff", border: "1px solid rgba(255,255,255,0.3)", padding: "16px 40px", fontSize: "12px", letterSpacing: "2px", textTransform: "uppercase", cursor: "pointer", fontWeight: 600 }} onMouseEnter={e => { e.currentTarget.style.borderColor = "#E03030"; e.currentTarget.style.color = "#E03030"; }} onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.3)"; e.currentTarget.style.color = "#fff"; }}>View Catalog</button>
        </div>
        <div style={{ display: "flex", gap: "48px", borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "40px" }}>
          {stats.map((s) => (<div key={s.label}><div style={{ fontFamily: "serif", fontSize: "36px", fontWeight: 900, color: "#fff", lineHeight: 1 }}>{s.num}<span style={{ color: "#E03030" }}>+</span></div><div style={{ fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase", color: "#888", marginTop: "6px" }}>{s.label}</div></div>))}
        </div>
      </div>
      <div style={{ position: "absolute", bottom: "40px", left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
        <span style={{ fontSize: "10px", letterSpacing: "3px", color: "#aaa", textTransform: "uppercase" }}>Scroll</span>
        <div style={{ width: "1px", height: "40px", background: "linear-gradient(to bottom, #E03030, transparent)" }} />
      </div>
    </section>
  );
}

function Categories() {
  return (
    <section style={{ padding: "100px 48px", background: "#0a0a0a" }}>
      <div className="reveal" style={{ marginBottom: "48px" }}>
        <div style={{ fontSize: "11px", letterSpacing: "4px", textTransform: "uppercase", color: "#E03030", marginBottom: "12px" }}>Browse by Type</div>
        <h2 style={{ fontFamily: "serif", fontSize: "52px", fontWeight: 900 }}>Shop Categories</h2>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "2px", background: "#111" }}>
        {categories.map((c) => (<div key={c.name} className="reveal" style={{ background: "#0f0f0f", padding: "36px 28px", cursor: "pointer", position: "relative", transition: "background 0.3s", borderBottom: "2px solid transparent" }} onMouseEnter={e => { e.currentTarget.style.background = "#141414"; e.currentTarget.style.borderBottomColor = "#E03030"; }} onMouseLeave={e => { e.currentTarget.style.background = "#0f0f0f"; e.currentTarget.style.borderBottomColor = "transparent"; }}><div style={{ fontSize: "36px", marginBottom: "16px" }}>{c.icon}</div><div style={{ fontFamily: "serif", fontSize: "20px", fontWeight: 700, color: "#fff" }}>{c.name}</div><div style={{ fontSize: "12px", color: "#555", marginTop: "6px" }}>{c.count} products</div><div style={{ position: "absolute", top: "28px", right: "24px", color: "#E03030", fontSize: "18px" }}>→</div></div>))}
      </div>
    </section>
  );
}

function Products({ onSelect }: { onSelect: (p: Product) => void }) {
  return (
    <section style={{ padding: "0 48px 100px" }}>
      <div className="reveal" style={{ marginBottom: "48px" }}>
        <div style={{ fontSize: "11px", letterSpacing: "4px", textTransform: "uppercase", color: "#E03030", marginBottom: "12px" }}>Handpicked for You</div>
        <h2 style={{ fontFamily: "serif", fontSize: "52px", fontWeight: 900 }}>Featured Products</h2>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "2px", background: "#111" }}>
        {products.map((p, i) => (
          <div key={i} className="reveal" style={{ background: "#0f0f0f", cursor: "pointer", transition: "background 0.3s" }} onMouseEnter={e => (e.currentTarget.style.background = "#141414")} onMouseLeave={e => (e.currentTarget.style.background = "#0f0f0f")} onClick={() => onSelect(p)}>
            <div style={{ height: "200px", background: "#0a0a0a", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "72px", position: "relative", borderBottom: "1px solid #1a1a1a" }}>
              {p.icon}
              {p.badge && <div style={{ position: "absolute", top: "16px", left: "16px", background: "#E03030", color: "#fff", fontSize: "10px", letterSpacing: "2px", textTransform: "uppercase", padding: "4px 12px", fontWeight: 700 }}>{p.badge}</div>}
            </div>
            <div style={{ padding: "24px" }}>
              <div style={{ fontSize: "10px", letterSpacing: "3px", textTransform: "uppercase", color: "#E03030", marginBottom: "8px" }}>{p.brand}</div>
              <div style={{ fontSize: "15px", fontWeight: 500, color: "#eee", marginBottom: "12px" }}>{p.name}</div>
              <div style={{ fontFamily: "serif", fontSize: "22px", fontWeight: 700, color: "#fff" }}>{p.price}{p.old && <span style={{ fontSize: "13px", color: "#444", textDecoration: "line-through", marginLeft: "10px", fontFamily: "sans-serif", fontWeight: 400 }}>{p.old}</span>}</div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "20px", paddingTop: "16px", borderTop: "1px solid #1a1a1a" }}>
                <span style={{ fontSize: "13px", color: "#f5c518" }}>{"★".repeat(p.rating)}{"☆".repeat(5 - p.rating)}<span style={{ color: "#555", marginLeft: "6px" }}>({p.reviews})</span></span>
                <button style={{ background: "#E03030", color: "#fff", border: "none", padding: "8px 20px", fontSize: "11px", letterSpacing: "1px", textTransform: "uppercase", cursor: "pointer", fontWeight: 700 }} onClick={e => { e.stopPropagation(); onSelect(p); }} onMouseEnter={e => (e.currentTarget.style.background = "#B01010")} onMouseLeave={e => (e.currentTarget.style.background = "#E03030")}>View Details</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Banner() {
  return (
    <div className="reveal" style={{ margin: "0 48px", background: "#E03030", padding: "52px 48px", display: "flex", alignItems: "center", justifyContent: "space-between", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", right: "-40px", top: "50%", transform: "translateY(-50%)", fontFamily: "serif", fontSize: "160px", fontWeight: 900, color: "rgba(0,0,0,0.1)", pointerEvents: "none" }}>SALE</div>
      <div style={{ position: "relative", zIndex: 1 }}>
        <div style={{ fontFamily: "serif", fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 900, color: "#fff" }}>Flat 20% Off on All Interior Accessories</div>
        <div style={{ fontSize: "14px", color: "rgba(255,255,255,0.7)", marginTop: "10px" }}>Limited time offer — Use code <strong style={{ color: "#fff", letterSpacing: "2px" }}>VIBE20</strong> at checkout</div>
      </div>
      <button style={{ background: "#fff", color: "#E03030", border: "none", padding: "16px 40px", fontSize: "12px", letterSpacing: "2px", textTransform: "uppercase", cursor: "pointer", fontWeight: 800, flexShrink: 0, marginLeft: "32px" }} onMouseEnter={e => { e.currentTarget.style.background = "#0A0A0A"; e.currentTarget.style.color = "#fff"; }} onMouseLeave={e => { e.currentTarget.style.background = "#fff"; e.currentTarget.style.color = "#E03030"; }}>Shop the Sale</button>
    </div>
  );
}

function WhyUs() {
  const whyUs = [{ num: "01", title: "100% Genuine Products", desc: "Every product sourced directly from authorized distributors. No fakes, no compromise." }, { num: "02", title: "Fast Nationwide Delivery", desc: "Lahore, Karachi, Islamabad delivered across Pakistan within 2 to 4 working days." }, { num: "03", title: "Expert Guidance", desc: "Real advice from people who actually use the products they sell." }, { num: "04", title: "Easy Returns", desc: "Not satisfied? Return within 7 days. No questions, no hassle." }];
  return (
    <section style={{ padding: "100px 48px" }}>
      <div className="reveal" style={{ marginBottom: "48px" }}>
        <div style={{ fontSize: "11px", letterSpacing: "4px", textTransform: "uppercase", color: "#E03030", marginBottom: "12px" }}>Why Choose Us</div>
        <h2 style={{ fontFamily: "serif", fontSize: "52px", fontWeight: 900 }}>The AutoVibe Advantage</h2>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "2px", background: "#111" }}>
        {whyUs.map((w) => (<div key={w.num} className="reveal" style={{ background: "#0f0f0f", padding: "40px 28px" }}><div style={{ fontFamily: "serif", fontSize: "56px", fontWeight: 900, color: "#1a1a1a", lineHeight: 1 }}>{w.num}</div><div style={{ fontSize: "15px", fontWeight: 600, color: "#fff", margin: "12px 0 10px" }}>{w.title}</div><div style={{ fontSize: "13px", color: "#555", lineHeight: 1.8 }}>{w.desc}</div></div>))}
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);
  return (
    <section style={{ padding: "100px 48px", background: "#0a0a0a" }}>
      <div className="reveal" style={{ marginBottom: "48px" }}>
        <div style={{ fontSize: "11px", letterSpacing: "4px", textTransform: "uppercase", color: "#E03030", marginBottom: "12px" }}>Get In Touch</div>
        <h2 style={{ fontFamily: "serif", fontSize: "52px", fontWeight: 900, color: "#fff" }}>Contact Us</h2>
      </div>
      <div style={{ maxWidth: "500px" }}>
        <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Your Name" style={{ width: "100%", background: "#111", border: "1px solid #222", color: "#fff", padding: "14px 16px", fontSize: "14px", outline: "none", marginBottom: "16px", display: "block" }} />
        <input value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} placeholder="Phone Number" style={{ width: "100%", background: "#111", border: "1px solid #222", color: "#fff", padding: "14px 16px", fontSize: "14px", outline: "none", marginBottom: "16px", display: "block" }} />
        <textarea value={form.message} onChange={e => setForm({...form, message: e.target.value})} placeholder="Your Message..." rows={4} style={{ width: "100%", background: "#111", border: "1px solid #222", color: "#fff", padding: "14px 16px", fontSize: "14px", outline: "none", resize: "none", marginBottom: "16px", display: "block" }} />
        <button onClick={() => { if(form.name && form.message) { window.open(`https://wa.me/923019789464?text=Name: ${form.name}%0APhone: ${form.phone}%0AMessage: ${form.message}`); setSent(true); setTimeout(() => setSent(false), 3000); }}} style={{ width: "100%", background: sent ? "#1a6b1a" : "#E03030", color: "#fff", border: "none", padding: "16px", fontSize: "12px", letterSpacing: "2px", textTransform: "uppercase", cursor: "pointer", fontWeight: 700 }}>{sent ? "✓ Sent!" : "Send Message"}</button>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{ background: "#050505", padding: "64px 48px 32px", borderTop: "1px solid #111" }}>
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: "48px", marginBottom: "48px" }}>
        <div>
          <div style={{ fontFamily: "serif", fontSize: "30px", fontWeight: 900, letterSpacing: "4px", marginBottom: "16px" }}><span style={{ color: "#E03030" }}>AUTO</span><span style={{ color: "#fff" }}>VIBE</span></div>
          <p style={{ fontSize: "13px", color: "#444", lineHeight: 1.9, maxWidth: "260px" }}>Pakistan&apos;s premier destination for genuine car accessories. Trusted by enthusiasts since 2016.</p>
        </div>
        {[{ title: "Shop", links: ["All Products", "New Arrivals", "Best Sellers", "Sale", "Brands"] }, { title: "Support", links: ["Track Order", "Returns", "FAQ", "Contact Us", "WhatsApp"] }, { title: "Company", links: ["About Us", "Blog", "Careers", "Privacy Policy", "Terms"] }].map((col) => (<div key={col.title}><div style={{ fontSize: "11px", letterSpacing: "3px", textTransform: "uppercase", color: "#fff", marginBottom: "20px", fontWeight: 600 }}>{col.title}</div><ul style={{ listStyle: "none" }}>{col.links.map((l) => (<li key={l} style={{ marginBottom: "10px" }}><a href="#" style={{ fontSize: "13px", color: "#444", textDecoration: "none" }} onMouseEnter={e => (e.currentTarget.style.color = "#E03030")} onMouseLeave={e => (e.currentTarget.style.color = "#444")}>{l}</a></li>))}</ul></div>))}
      </div>
      <div style={{ borderTop: "1px solid #111", paddingTop: "24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontSize: "12px", color: "#333" }}>2026 AutoVibe. All rights reserved.</div>
        <div style={{ display: "flex", gap: "12px" }}>
          {["FB", "IG", "YT", "TW"].map((s) => (<div key={s} style={{ width: "36px", height: "36px", border: "1px solid #1a1a1a", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "11px", color: "#444", cursor: "pointer", fontWeight: 600 }} onMouseEnter={e => { e.currentTarget.style.borderColor = "#E03030"; e.currentTarget.style.color = "#E03030"; }} onMouseLeave={e => { e.currentTarget.style.borderColor = "#1a1a1a"; e.currentTarget.style.color = "#444"; }}>{s}</div>))}
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  const [selected, setSelected] = useState<Product | null>(null);
  useScrollReveal();
  return (
    <main style={{ background: "#050505", minHeight: "100vh" }}>
      <Navbar />
      <Hero />
      <Categories />
      <Products onSelect={setSelected} />
      <Banner />
      <WhyUs />
      <Contact />
      <Footer />
      <a href="https://wa.me/923019789464" target="_blank" style={{ position: "fixed", bottom: "30px", right: "30px", width: "60px", height: "60px", background: "#25D366", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 9998, boxShadow: "0 4px 20px rgba(37,211,102,0.4)", textDecoration: "none", fontSize: "28px" }}><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" fill="white"><path d="M16 0C7.163 0 0 7.163 0 16c0 2.833.736 5.494 2.027 7.807L0 32l8.385-2.027A15.93 15.93 0 0016 32c8.837 0 16-7.163 16-16S24.837 0 16 0zm0 29.333a13.27 13.27 0 01-6.771-1.854l-.486-.29-5.026 1.215 1.238-4.899-.317-.503A13.267 13.267 0 012.667 16C2.667 8.636 8.636 2.667 16 2.667S29.333 8.636 29.333 16 23.364 29.333 16 29.333zm7.307-9.907c-.4-.2-2.368-1.168-2.735-1.302-.367-.133-.634-.2-.9.2-.267.4-1.034 1.302-1.268 1.569-.233.267-.467.3-.867.1-.4-.2-1.688-.623-3.215-1.986-1.188-1.06-1.99-2.37-2.224-2.77-.233-.4-.025-.616.175-.816.18-.18.4-.467.6-.7.2-.233.267-.4.4-.667.133-.267.067-.5-.033-.7-.1-.2-.9-2.168-1.234-2.968-.325-.78-.655-.673-.9-.686-.233-.011-.5-.013-.767-.013s-.7.1-1.067.5c-.367.4-1.4 1.368-1.4 3.334s1.433 3.868 1.633 4.134c.2.267 2.82 4.307 6.832 6.04.955.412 1.7.658 2.282.842.958.305 1.831.262 2.52.159.769-.114 2.368-.968 2.702-1.902.333-.934.333-1.734.233-1.902-.1-.167-.367-.267-.767-.467z"/></svg></a>
{selected && <ProductModal product={selected} onClose={() => setSelected(null)} />}
    </main>
  );
}