import { useState, useEffect, useRef } from "react";

const PHOTOS = {
  restaurant: {
    hero: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&q=80",
    dish1: "https://images.unsplash.com/photo-1546549032-9571cd6b27df?w=600&q=80",
    dish2: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80",
    dish3: "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=600&q=80",
  },
  gym: {
    hero: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=900&q=80",
    training: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=80",
  },
  law: {
    office: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=900&q=80",
    attorney: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=600&q=80",
  },
  realestate: {
    hero: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=900&q=80",
    h1: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=400&q=75",
    h2: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&q=75",
    h3: "https://images.unsplash.com/photo-1598228723793-52759bba239c?w=400&q=75",
    h4: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=400&q=75",
  },
  salon: {
    hero: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=900&q=80",
    hair: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=500&q=80",
    nails: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=500&q=80",
    skin: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=500&q=80",
  },
};

const TRANSFORMATIONS = [
  { id: "restaurant", num: "01", industry: "Restaurant & Dining", name: "La Famiglia" },
  { id: "gym",        num: "02", industry: "Gym & Fitness",       name: "IronZone"    },
  { id: "law",        num: "03", industry: "Legal Services",      name: "Harrison & Assoc." },
  { id: "realestate", num: "04", industry: "Real Estate",         name: "Prime Realty" },
  { id: "salon",      num: "05", industry: "Beauty & Wellness",   name: "Blush Studio" },
];

/* ── useInView hook ── */
function useInView(threshold = 0.1) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

/* ── Counter animation ── */
function Counter({ to, suffix = "", visible }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!visible) return;
    let start = 0;
    const numeric = parseInt(to.toString().replace(/\D/g, "")) || 0;
    const step = Math.max(1, Math.floor(numeric / 40));
    const timer = setInterval(() => {
      start = Math.min(start + step, numeric);
      setVal(start);
      if (start >= numeric) clearInterval(timer);
    }, 30);
    return () => clearInterval(timer);
  }, [visible, to]);
  const display = typeof to === "string" && isNaN(to) ? to : val + suffix;
  return <span>{display}</span>;
}

/* ══════════════════════════════════════
   BEFORE DESIGNS
══════════════════════════════════════ */

function RestaurantBefore() {
  return (
    <div style={{ background: "#f5ede0", display: "flex", flexDirection: "column", height: "100%", fontFamily: "Arial, sans-serif" }}>
      <div style={{ background: "#5c2d0a", padding: "10px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ color: "#f5d09a", fontSize: 13, fontWeight: "bold", fontFamily: "Georgia, serif", letterSpacing: 1 }}>La Famiglia Ristorante</span>
        <div style={{ display: "flex", gap: 10 }}>
          {["Home","Menu","About","Contact"].map(l => <span key={l} style={{ color: "rgba(245,208,154,.5)", fontSize: 8 }}>{l}</span>)}
        </div>
      </div>
      <div style={{ position: "relative", height: 140, overflow: "hidden" }}>
        <img src={PHOTOS.restaurant.hero} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(.6)" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(rgba(0,0,0,.2),rgba(92,45,10,.7))", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <h2 style={{ fontFamily: "Georgia", fontSize: 18, color: "#f5d09a", textAlign: "center" }}>Welcome to Our Restaurant!</h2>
        </div>
      </div>
      <div style={{ padding: "14px 18px", flex: 1 }}>
        <p style={{ fontSize: 8.5, color: "#7a5c3a", lineHeight: 1.7, marginBottom: 12 }}>We serve authentic Italian food made with fresh ingredients. Come visit us today!</p>
        <div style={{ display: "flex", gap: 10 }}>
          {[["Our Story","Founded in 1998, serving the community for 25+ years."],["Hours","Mon–Thu 11–9\nFri–Sat 11–11"],["Location","123 Main St\n(555) 123-4567"]].map(([h,t]) => (
            <div key={h} style={{ flex: 1, background: "#fff", border: "1px solid #e0d0b8", padding: 8, borderRadius: 2 }}>
              <div style={{ fontSize: 8, color: "#5c2d0a", fontFamily: "Georgia", borderBottom: "1px solid #e0d0b8", paddingBottom: 4, marginBottom: 4, letterSpacing: 1, textTransform: "uppercase" }}>{h}</div>
              <div style={{ fontSize: 7.5, color: "#999", lineHeight: 1.5, whiteSpace: "pre-line" }}>{t}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ background: "#3d1a04", padding: 8, textAlign: "center", fontSize: 7, color: "rgba(255,255,255,.25)" }}>© 2024 La Famiglia | All Rights Reserved</div>
    </div>
  );
}

function GymBefore() {
  return (
    <div style={{ background: "#e8e8e8", display: "flex", flexDirection: "column", height: "100%", fontFamily: "Arial, sans-serif" }}>
      <div style={{ background: "#111", padding: "10px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ color: "#fff", fontSize: 14, fontWeight: 900, letterSpacing: 2 }}>IRON ZONE GYM</span>
        <div style={{ display: "flex", gap: 10 }}>
          {["Home","Classes","Pricing","Contact"].map(l => <span key={l} style={{ color: "rgba(255,255,255,.35)", fontSize: 8 }}>{l}</span>)}
        </div>
      </div>
      <div style={{ background: "#cc0000", padding: "6px", textAlign: "center", fontSize: 9, fontWeight: 700, color: "#fff", letterSpacing: 1 }}>🔥 LIMITED TIME: 50% OFF First Month!</div>
      <div style={{ position: "relative", height: 100, overflow: "hidden" }}>
        <img src={PHOTOS.gym.hero} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(.5) grayscale(.4)" }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,.3)" }}>
          <h2 style={{ color: "#fff", fontSize: 22, fontWeight: 900, letterSpacing: 3, textTransform: "uppercase" }}>GET FIT TODAY!</h2>
        </div>
      </div>
      <div style={{ display: "flex", gap: 8, padding: 12, flex: 1, background: "#e8e8e8" }}>
        {[["BASIC","$29",false],["STANDARD","$49",true],["PREMIUM","$79",false]].map(([n,p,b]) => (
          <div key={n} style={{ flex: 1, background: "#fff", border: `2px solid ${b?"#cc0000":"#ddd"}`, borderRadius: 3, padding: 10, textAlign: "center" }}>
            <div style={{ fontSize: 8, fontWeight: 700, color: "#333", textTransform: "uppercase", marginBottom: 4, letterSpacing: 1 }}>{n}</div>
            <div style={{ fontSize: 28, fontWeight: 900, color: "#cc0000", lineHeight: 1 }}>{p}</div>
            <div style={{ fontSize: 7, color: "#aaa" }}>/month</div>
            <button style={{ display: "block", width: "100%", background: "#cc0000", color: "#fff", border: "none", padding: "6px", fontSize: 8, fontWeight: 700, marginTop: 8, borderRadius: 2, cursor: "pointer", textTransform: "uppercase", letterSpacing: 1 }}>Sign Up</button>
          </div>
        ))}
      </div>
      <div style={{ background: "#111", padding: 8, textAlign: "center", fontSize: 7, color: "#555" }}>© Iron Zone Gym 2024 | 456 Fitness Blvd</div>
    </div>
  );
}

function LawBefore() {
  return (
    <div style={{ background: "#ede8dc", display: "flex", flexDirection: "column", height: "100%", fontFamily: "Arial, sans-serif" }}>
      <div style={{ background: "#1b2142", padding: "11px 18px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ color: "#c4a24a", fontSize: 11, fontWeight: "bold", letterSpacing: 2, textTransform: "uppercase", fontFamily: "Georgia" }}>HARRISON & ASSOCIATES</span>
        <div style={{ display: "flex", gap: 10 }}>
          {["Home","About","Practice","Contact"].map(l => <span key={l} style={{ color: "rgba(255,255,255,.3)", fontSize: 8 }}>{l}</span>)}
        </div>
      </div>
      <div style={{ position: "relative", height: 110, overflow: "hidden" }}>
        <img src={PHOTOS.law.office} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(.35) saturate(.5)" }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", padding: "0 20px", background: "linear-gradient(90deg,rgba(27,33,66,.9),rgba(27,33,66,.4))" }}>
          <div>
            <div style={{ color: "#fff", fontSize: 14, fontFamily: "Georgia" }}>Experienced. Trusted. Dedicated.</div>
            <div style={{ color: "#bbb", fontSize: 8, marginTop: 3 }}>Providing legal services since 1985</div>
          </div>
        </div>
      </div>
      <div style={{ padding: "14px 18px", flex: 1 }}>
        <p style={{ fontSize: 8, color: "#666", lineHeight: 1.7, marginBottom: 10 }}>Welcome to Harrison & Associates. We are a full-service law firm dedicated to providing comprehensive legal solutions across all practice areas.</p>
        <div style={{ display: "flex", gap: 6 }}>
          {["Personal Injury","Family Law","Business Law","Estate Planning"].map(s => (
            <div key={s} style={{ flex: 1, background: "#1b2142", color: "#c4a24a", padding: "8px 4px", textAlign: "center", fontSize: 7.5, borderRadius: 2, fontFamily: "Georgia" }}>{s}</div>
          ))}
        </div>
      </div>
      <div style={{ background: "#1b2142", padding: "8px 18px", display: "flex", justifyContent: "space-between", fontSize: 7, color: "rgba(255,255,255,.25)" }}>
        <span>© 2024 Harrison & Associates</span><span>(555) 234-5678</span>
      </div>
    </div>
  );
}

function RealEstateBefore() {
  return (
    <div style={{ background: "#fff", display: "flex", flexDirection: "column", height: "100%", fontFamily: "Arial, sans-serif" }}>
      <div style={{ background: "#005580", padding: "10px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ color: "#fff", fontSize: 12, fontWeight: "bold" }}>Prime Realty Group</span>
        <div style={{ display: "flex", gap: 10 }}>
          {["Buy","Sell","Rent","Agents"].map(l => <span key={l} style={{ color: "rgba(255,255,255,.45)", fontSize: 8 }}>{l}</span>)}
        </div>
      </div>
      <div style={{ position: "relative", height: 90, overflow: "hidden" }}>
        <img src={PHOTOS.realestate.hero} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(.45)" }} />
        <div style={{ position: "absolute", inset: 0, background: "rgba(0,85,128,.55)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <h2 style={{ color: "#fff", fontSize: 15, fontWeight: "bold" }}>Find Your Dream Home Today!</h2>
        </div>
      </div>
      <div style={{ background: "#fff", padding: "8px 12px", display: "flex", gap: 6, borderBottom: "2px solid #005580" }}>
        <input placeholder="Search city, zip or address..." style={{ flex: 1, border: "1px solid #ccc", padding: "4px 8px", fontSize: 8, borderRadius: 2, fontFamily: "Arial" }} />
        <button style={{ background: "#005580", color: "#fff", border: "none", padding: "4px 10px", fontSize: 8, borderRadius: 2, cursor: "pointer" }}>Search</button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, padding: 10, flex: 1, background: "#f5f5f5" }}>
        {[
          [PHOTOS.realestate.h1,"$485,000","123 Oak St · 3bd/2ba"],
          [PHOTOS.realestate.h2,"$620,000","456 Elm Ave · 4bd/3ba"],
          [PHOTOS.realestate.h3,"$395,000","789 Pine Rd · 2bd/2ba"],
          [PHOTOS.realestate.h4,"$750,000","101 Maple Dr · 5bd"],
        ].map(([img,price,addr]) => (
          <div key={addr} style={{ background: "#fff", border: "1px solid #ddd", borderRadius: 3, overflow: "hidden" }}>
            <div style={{ height: 55, overflow: "hidden" }}><img src={img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} /></div>
            <div style={{ padding: "6px 8px" }}>
              <div style={{ fontSize: 11, fontWeight: "bold", color: "#005580" }}>{price}</div>
              <div style={{ fontSize: 7, color: "#888", marginTop: 1 }}>{addr}</div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ background: "#333", padding: 8, textAlign: "center", fontSize: 7, color: "#777" }}>© 2024 Prime Realty Group | Equal Housing</div>
    </div>
  );
}

function SalonBefore() {
  return (
    <div style={{ background: "#fce8f0", display: "flex", flexDirection: "column", height: "100%", fontFamily: "Arial, sans-serif" }}>
      <div style={{ background: "#b03a6a", padding: "10px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ color: "#fff", fontSize: 14, fontWeight: "bold", fontFamily: "Georgia", fontStyle: "italic" }}>Blush Beauty Salon</span>
        <div style={{ display: "flex", gap: 10 }}>
          {["Home","Services","Gallery","Book"].map(l => <span key={l} style={{ color: "rgba(255,255,255,.6)", fontSize: 8 }}>{l}</span>)}
        </div>
      </div>
      <div style={{ position: "relative", height: 120, overflow: "hidden" }}>
        <img src={PHOTOS.salon.hero} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(.55)" }} />
        <div style={{ position: "absolute", inset: 0, background: "rgba(176,58,106,.35)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <h2 style={{ color: "#fff", fontSize: 17, fontFamily: "Georgia", fontStyle: "italic" }}>Welcome to Blush Beauty!</h2>
        </div>
      </div>
      <div style={{ padding: "12px 16px", flex: 1 }}>
        <p style={{ fontSize: 8, color: "#a06080", lineHeight: 1.6, marginBottom: 10 }}>Your one-stop beauty destination for hair, nails, and skincare. Book your appointment today!</p>
        <div style={{ display: "flex", gap: 8 }}>
          {[
            [PHOTOS.salon.hair,"Hair Styling","From $45"],
            [PHOTOS.salon.nails,"Nail Art","From $25"],
            [PHOTOS.salon.skin,"Skincare","From $65"],
          ].map(([img,name,price]) => (
            <div key={name} style={{ flex: 1, background: "#fff", border: "1px solid #f0c0d8", borderRadius: 8, padding: 10, textAlign: "center" }}>
              <div style={{ width: "100%", height: 44, borderRadius: 4, overflow: "hidden", marginBottom: 6 }}>
                <img src={img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
              <div style={{ fontSize: 8, fontWeight: "bold", color: "#b03a6a", marginBottom: 2 }}>{name}</div>
              <div style={{ fontSize: 7, color: "#ccc" }}>{price}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ background: "#b03a6a", padding: 8, textAlign: "center", fontSize: 7, color: "rgba(255,255,255,.55)" }}>© 2024 Blush Beauty Salon | (555) 456-7890</div>
    </div>
  );
}

/* ══════════════════════════════════════
   AFTER DESIGNS
══════════════════════════════════════ */

function RestaurantAfter({ visible }) {
  return (
    <div style={{ background: "#080500", display: "flex", flexDirection: "column", height: "100%", fontFamily: "'Inter', sans-serif", overflow: "hidden" }}>
      {/* Nav */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 22px", borderBottom: "1px solid rgba(212,168,83,.1)", background: "rgba(8,5,0,.7)", backdropFilter: "blur(20px)", zIndex: 10 }}>
        <span style={{ fontFamily: "Georgia, serif", fontSize: 20, fontStyle: "italic", color: "#d4a853", letterSpacing: .5 }}>La Famiglia</span>
        <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
          {["Menu","Story","Events"].map(l => <span key={l} style={{ color: "rgba(245,235,200,.25)", fontSize: 8, letterSpacing: 2.5, textTransform: "uppercase" }}>{l}</span>)}
          <span style={{ background: "rgba(212,168,83,.1)", border: "1px solid rgba(212,168,83,.3)", color: "#d4a853", fontSize: 8, letterSpacing: 2, textTransform: "uppercase", padding: "6px 14px", borderRadius: 2 }}>Reserve</span>
        </div>
      </div>
      {/* Body */}
      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1.1fr .9fr", overflow: "hidden" }}>
        {/* Left */}
        <div style={{ position: "relative", overflow: "hidden" }}>
          <img src={PHOTOS.restaurant.hero} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(.5)", transform: visible ? "scale(1)" : "scale(1.08)", transition: "transform 1.4s cubic-bezier(.16,1,.3,1)" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg,rgba(8,5,0,.9) 0%,rgba(60,30,5,.35) 60%,transparent 100%)" }} />
          <div style={{ position: "absolute", inset: 0, padding: 28, display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
            <div style={{ fontSize: 8, letterSpacing: 4, textTransform: "uppercase", color: "rgba(212,168,83,.5)", marginBottom: 10, opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(16px)", transition: "all .7s .3s" }}>Authentic Italian · Est. 1998</div>
            <div style={{ fontFamily: "Georgia, serif", fontSize: 50, fontWeight: 700, lineHeight: .88, color: "#fff", marginBottom: 16, letterSpacing: -1, opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(24px)", transition: "all .8s .45s" }}>
              Taste the<br /><em style={{ fontStyle: "italic", color: "#d4a853" }}>Art of</em><br />Tradition
            </div>
            <div style={{ fontSize: 9.5, color: "rgba(245,240,220,.35)", lineHeight: 1.75, maxWidth: 220, marginBottom: 20, opacity: visible ? 1 : 0, transition: "all .7s .6s" }}>Three generations of recipes served with the finest Italian ingredients.</div>
            <div style={{ display: "flex", alignItems: "center", gap: 14, opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(12px)", transition: "all .7s .75s" }}>
              <button style={{ background: "#d4a853", color: "#080500", fontSize: 8, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", padding: "11px 20px", borderRadius: 3, cursor: "pointer", border: "none", fontFamily: "inherit" }}>Reserve a Table</button>
              <span style={{ fontSize: 8, color: "rgba(212,168,83,.4)", letterSpacing: 1.5, textTransform: "uppercase" }}>View Menu →</span>
            </div>
          </div>
        </div>
        {/* Right — stacked dishes */}
        <div style={{ display: "flex", flexDirection: "column", borderLeft: "1px solid rgba(212,168,83,.08)" }}>
          {[
            [PHOTOS.restaurant.dish1, "Handmade Pasta", "Tagliatelle al Ragù", "$28"],
            [PHOTOS.restaurant.dish2, "Wood-Fired",     "Margherita Verace",   "$22"],
            [PHOTOS.restaurant.dish3, "Chef's Dessert", "Tiramisu Classico",   "$14"],
          ].map(([img, cat, name, price], i) => (
            <div key={name} style={{ flex: 1, position: "relative", overflow: "hidden", borderBottom: i < 2 ? "1px solid rgba(212,168,83,.08)" : "none" }}>
              <img src={img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(.5) saturate(1.1)", transform: visible ? "scale(1)" : "scale(1.06)", transition: `transform 1.4s ${.2 + i * .15}s cubic-bezier(.16,1,.3,1)` }} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg,rgba(8,5,0,.88),rgba(8,5,0,.12))" }} />
              <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", padding: "14px 18px", opacity: visible ? 1 : 0, transform: visible ? "translateX(0)" : "translateX(-12px)", transition: `all .7s ${.5 + i * .15}s` }}>
                <div style={{ fontSize: 7, letterSpacing: 3, textTransform: "uppercase", color: "rgba(212,168,83,.45)", marginBottom: 3 }}>{cat}</div>
                <div style={{ fontFamily: "Georgia, serif", fontSize: 17, fontWeight: 600, color: "#fff", marginBottom: 2 }}>{name}</div>
                <div style={{ fontFamily: "Georgia, serif", fontSize: 22, fontStyle: "italic", color: "#d4a853", lineHeight: 1 }}>{price}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function GymAfter({ visible }) {
  return (
    <div style={{ background: "#020209", display: "flex", flexDirection: "column", height: "100%", fontFamily: "'Inter', sans-serif", overflow: "hidden", position: "relative" }}>
      {/* BG */}
      <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
        <img src={PHOTOS.gym.hero} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(.18) saturate(.5)" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg,rgba(2,2,9,.97) 0%,rgba(0,255,140,.03) 50%,rgba(2,2,9,.92) 100%)" }} />
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(0,255,140,.04) 1px,transparent 1px)", backgroundSize: "22px 22px" }} />
      </div>
      {/* Nav */}
      <div style={{ position: "relative", zIndex: 10, display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 22px", background: "rgba(2,2,9,.5)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(0,255,140,.06)" }}>
        <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 17, fontWeight: 800, color: "#00ff8c", letterSpacing: 3, textTransform: "uppercase" }}>IRONZONE</span>
        <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
          {["Programs","Coaches","Schedule"].map(l => <span key={l} style={{ color: "rgba(255,255,255,.2)", fontSize: 8, letterSpacing: 2, textTransform: "uppercase" }}>{l}</span>)}
          <span style={{ background: "rgba(0,255,140,.1)", border: "1px solid rgba(0,255,140,.28)", color: "#00ff8c", fontSize: 8, letterSpacing: 2, textTransform: "uppercase", padding: "6px 16px", borderRadius: 2 }}>Join Now</span>
        </div>
      </div>
      {/* Body */}
      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", position: "relative", zIndex: 2 }}>
        <div style={{ padding: "26px 22px", display: "flex", flexDirection: "column", justifyContent: "center", borderRight: "1px solid rgba(0,255,140,.05)" }}>
          <div style={{ fontSize: 9, letterSpacing: 5, textTransform: "uppercase", color: "rgba(0,255,140,.5)", marginBottom: 14, display: "flex", alignItems: "center", gap: 8, opacity: visible ? 1 : 0, transition: "all .7s .3s" }}>
            <span style={{ display: "inline-block", width: 22, height: 1, background: "rgba(0,255,140,.35)" }} />
            Elite Performance Club
          </div>
          <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 48, fontWeight: 800, lineHeight: .88, color: "#fff", marginBottom: 18, letterSpacing: -1.5, opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(24px)", transition: "all .8s .45s" }}>
            Forge<br />Your<br /><span style={{ color: "#00ff8c" }}>Best Self</span>
          </div>
          <div style={{ fontSize: 9.5, color: "rgba(255,255,255,.28)", lineHeight: 1.8, marginBottom: 24, maxWidth: 240, opacity: visible ? 1 : 0, transition: "all .7s .6s" }}>Train harder. Recover smarter. Transform completely.</div>
          <button style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#00ff8c", color: "#020209", fontSize: 9, fontWeight: 800, letterSpacing: 2, textTransform: "uppercase", padding: "12px 22px", borderRadius: 3, cursor: "pointer", border: "none", fontFamily: "inherit", boxShadow: "0 0 40px rgba(0,255,140,.2)", opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(12px)", transition: "all .7s .75s" }}>
            Start Free Trial →
          </button>
        </div>
        <div style={{ position: "relative", overflow: "hidden" }}>
          <img src={PHOTOS.gym.training} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", filter: "brightness(.3) saturate(.7)", transform: visible ? "scale(1)" : "scale(1.08)", transition: "transform 1.4s .2s cubic-bezier(.16,1,.3,1)" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right,rgba(2,2,9,.8),rgba(2,2,9,.15))" }} />
          <div style={{ position: "absolute", inset: 0, display: "grid", gridTemplateColumns: "1fr 1fr", gridTemplateRows: "1fr 1fr", gap: 1, background: "rgba(0,255,140,.04)" }}>
            {[["500+","Members",false],["30+","Weekly Classes",true],["24/7","Access",true],["12","Elite Coaches",false]].map(([n,l,hl], i) => (
              <div key={l} style={{ background: hl ? "rgba(0,255,140,.07)" : "rgba(2,2,9,.45)", backdropFilter: "blur(8px)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 16, opacity: visible ? 1 : 0, transform: visible ? "scale(1)" : "scale(.9)", transition: `all .6s ${.6 + i * .1}s` }}>
                <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 30, fontWeight: 800, color: hl ? "#fff" : "#00ff8c", lineHeight: 1, marginBottom: 3 }}>
                  {visible ? n : "0"}
                </div>
                <div style={{ fontSize: 7.5, letterSpacing: 2, textTransform: "uppercase", color: "rgba(255,255,255,.22)" }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Plans */}
      <div style={{ position: "relative", zIndex: 2, display: "flex", borderTop: "1px solid rgba(0,255,140,.06)" }}>
        {[["Starter","$29",false],["Pro — Most Popular","$49",true],["Elite","$79",false]].map(([name,price,feat]) => (
          <div key={name} style={{ flex: 1, padding: "13px 18px", borderRight: "1px solid rgba(0,255,140,.06)", background: feat ? "rgba(0,255,140,.04)" : "transparent" }}>
            <div style={{ fontSize: 7.5, letterSpacing: 2, textTransform: "uppercase", color: "rgba(255,255,255,.22)", marginBottom: 3 }}>{name}</div>
            <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 24, fontWeight: 800, color: feat ? "#fff" : "#00ff8c" }}>{price}</div>
            <div style={{ fontSize: 7.5, color: "rgba(255,255,255,.18)", marginTop: 1 }}>/month</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function LawAfter({ visible }) {
  return (
    <div style={{ background: "#040302", display: "flex", flexDirection: "column", height: "100%", fontFamily: "'Inter', sans-serif", overflow: "hidden" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 22px", borderBottom: "1px solid rgba(196,162,74,.08)", zIndex: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 16, height: 16, background: "#c4a24a", clipPath: "polygon(50% 0%,100% 100%,0% 100%)" }} />
          <span style={{ fontFamily: "Georgia, serif", fontSize: 15, fontWeight: 700, letterSpacing: 4, textTransform: "uppercase", color: "#fff" }}>HARRISON</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          {["Practice","Team","Cases"].map(l => <span key={l} style={{ color: "rgba(255,255,255,.2)", fontSize: 8, letterSpacing: 2, textTransform: "uppercase" }}>{l}</span>)}
          <span style={{ background: "rgba(196,162,74,.1)", border: "1px solid rgba(196,162,74,.3)", color: "#c4a24a", fontSize: 8, letterSpacing: 2, textTransform: "uppercase", padding: "7px 14px", borderRadius: 2 }}>Free Consultation</span>
        </div>
      </div>
      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", overflow: "hidden" }}>
        <div style={{ position: "relative", overflow: "hidden" }}>
          <img src={PHOTOS.law.office} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(.22) saturate(.4)", transform: visible ? "scale(1)" : "scale(1.06)", transition: "transform 1.4s cubic-bezier(.16,1,.3,1)" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg,rgba(4,3,2,.98) 0%,rgba(4,3,2,.6) 60%,rgba(4,3,2,.2) 100%)" }} />
          <div style={{ position: "absolute", inset: 0, padding: 26, display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <div style={{ fontSize: 8, letterSpacing: 5, textTransform: "uppercase", color: "rgba(196,162,74,.4)", marginBottom: 18, opacity: visible ? 1 : 0, transition: "all .7s .3s" }}>Est. 1985 · Chicago, Illinois</div>
            <div style={{ fontFamily: "Georgia, serif", fontSize: 48, fontWeight: 700, lineHeight: .9, color: "#fff", marginBottom: 22, letterSpacing: -1, opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(24px)", transition: "all .8s .45s" }}>
              Justice<br />Demands<br /><em style={{ fontStyle: "italic", color: "#c4a24a" }}>Excellence</em>
            </div>
            <div style={{ width: 56, height: 2, background: "linear-gradient(90deg,#c4a24a,transparent)", marginBottom: 18, borderRadius: 2, opacity: visible ? 1 : 0, transition: "all .7s .65s" }} />
            <div style={{ fontFamily: "Georgia, serif", fontSize: 12.5, fontStyle: "italic", color: "rgba(255,255,255,.3)", lineHeight: 1.85, borderLeft: "2px solid rgba(196,162,74,.2)", paddingLeft: 16, maxWidth: 260, opacity: visible ? 1 : 0, transition: "all .7s .75s" }}>
              We don't just practice law — we fight for the outcomes our clients deserve, with 35 years of courtroom mastery.
            </div>
          </div>
        </div>
        <div style={{ borderLeft: "1px solid rgba(196,162,74,.08)", display: "flex", flexDirection: "column" }}>
          <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
            <img src={PHOTOS.law.attorney} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(.28) saturate(.5)", transform: visible ? "scale(1)" : "scale(1.06)", transition: "transform 1.4s .2s cubic-bezier(.16,1,.3,1)" }} />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(rgba(4,3,2,.45),rgba(4,3,2,.85))", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 20, textAlign: "center" }}>
              <div style={{ fontFamily: "Georgia, serif", fontSize: 80, fontWeight: 700, color: "#c4a24a", lineHeight: 1, marginBottom: 4, opacity: visible ? 1 : 0, transform: visible ? "scale(1)" : "scale(.8)", transition: "all .8s .5s" }}>
                35
              </div>
              <div style={{ fontSize: 8, letterSpacing: 3, textTransform: "uppercase", color: "rgba(255,255,255,.25)" }}>Years of Practice</div>
              <div style={{ fontSize: 7.5, color: "rgba(196,162,74,.4)", marginTop: 4 }}>Est. Chicago, 1985</div>
            </div>
          </div>
          <div style={{ display: "flex", borderTop: "1px solid rgba(196,162,74,.06)" }}>
            {[["⚖️","Injury"],["👨‍👩‍👧","Family"],["🏢","Business"]].map(([icon, name]) => (
              <div key={name} style={{ flex: 1, padding: "10px 14px", borderRight: "1px solid rgba(196,162,74,.06)", textAlign: "center" }}>
                <div style={{ fontSize: 14, marginBottom: 3 }}>{icon}</div>
                <div style={{ fontSize: 7.5, fontWeight: 600, color: "rgba(196,162,74,.65)", letterSpacing: 1, textTransform: "uppercase" }}>{name}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div style={{ display: "flex", borderTop: "1px solid rgba(196,162,74,.08)" }}>
        {[["1,200+","Cases Won"],["98%","Client Satisfaction"],["$0","Fee Until You Win"]].map(([n,l], i) => (
          <div key={l} style={{ flex: 1, padding: "12px 18px", borderRight: i < 2 ? "1px solid rgba(196,162,74,.08)" : "none", opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(14px)", transition: `all .6s ${.7 + i * .1}s` }}>
            <div style={{ fontFamily: "Georgia, serif", fontSize: 24, fontWeight: 700, color: "#c4a24a", lineHeight: 1, marginBottom: 2 }}>{n}</div>
            <div style={{ fontSize: 7.5, color: "rgba(255,255,255,.22)", letterSpacing: 1.5, textTransform: "uppercase" }}>{l}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function RealEstateAfter({ visible }) {
  return (
    <div style={{ background: "#020810", display: "flex", flexDirection: "column", height: "100%", fontFamily: "'Inter', sans-serif", overflow: "hidden" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "15px 20px", background: "rgba(2,8,16,.8)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(91,156,245,.08)", zIndex: 10 }}>
        <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 14, fontWeight: 800, color: "#fff" }}>PRIME<span style={{ color: "#5b9cf5" }}>.</span>REALTY</span>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          {["Listings","Sell","Agents"].map(l => <span key={l} style={{ color: "rgba(255,255,255,.2)", fontSize: 8, letterSpacing: 2, textTransform: "uppercase" }}>{l}</span>)}
          <span style={{ background: "rgba(91,156,245,.1)", border: "1px solid rgba(91,156,245,.25)", color: "#5b9cf5", fontSize: 8, letterSpacing: 1.5, textTransform: "uppercase", padding: "6px 14px", borderRadius: 3 }}>List Property</span>
        </div>
      </div>
      <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
        <img src={PHOTOS.realestate.hero} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", filter: "brightness(.28) saturate(.7)", transform: visible ? "scale(1)" : "scale(1.06)", transition: "transform 1.6s cubic-bezier(.16,1,.3,1)" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(160deg,rgba(2,8,16,1) 0%,rgba(2,8,16,.75) 40%,rgba(2,8,16,.4) 100%)" }} />
        <div style={{ position: "absolute", inset: 0, padding: "18px 20px", display: "flex", flexDirection: "column", zIndex: 2 }}>
          <div style={{ fontSize: 8, letterSpacing: 4, textTransform: "uppercase", color: "rgba(91,156,245,.55)", marginBottom: 7, opacity: visible ? 1 : 0, transition: "all .7s .3s" }}>Premium Properties · Since 2004</div>
          <div style={{ fontFamily: "Georgia, serif", fontSize: 40, fontWeight: 700, fontStyle: "italic", color: "#fff", lineHeight: .92, marginBottom: 14, opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)", transition: "all .8s .45s" }}>
            Find Where<br />You <span style={{ color: "#5b9cf5", fontStyle: "normal" }}>Belong</span>
          </div>
          <div style={{ display: "flex", background: "rgba(255,255,255,.04)", border: "1px solid rgba(91,156,245,.18)", borderRadius: 8, overflow: "hidden", backdropFilter: "blur(16px)", marginBottom: 9, opacity: visible ? 1 : 0, transition: "all .7s .6s" }}>
            <input placeholder="City, neighborhood, or zip code..." style={{ background: "none", border: "none", color: "#fff", fontSize: 9, padding: "9px 14px", flex: 1, outline: "none", fontFamily: "inherit" }} />
            <div style={{ background: "linear-gradient(135deg,#5b9cf5,#3b7df0)", color: "#fff", fontSize: 8, fontWeight: 700, padding: "9px 16px", cursor: "pointer", letterSpacing: 1 }}>Search</div>
          </div>
          <div style={{ display: "flex", gap: 5, marginBottom: 12, opacity: visible ? 1 : 0, transition: "all .7s .7s" }}>
            {["All Homes","For Sale","For Rent","New Build"].map((f,i) => (
              <span key={f} style={{ background: i===0 ? "rgba(91,156,245,.1)" : "rgba(255,255,255,.04)", border: `1px solid ${i===0 ? "rgba(91,156,245,.28)" : "rgba(255,255,255,.07)"}`, color: i===0 ? "#5b9cf5" : "rgba(255,255,255,.3)", fontSize: 7, letterSpacing: 1, textTransform: "uppercase", padding: "4px 10px", borderRadius: 100 }}>{f}</span>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            {[
              [PHOTOS.realestate.h1,"$485K","123 Oak Street, Chicago","3 bed","2 bath","1,840 sqft",true],
              [PHOTOS.realestate.h2,"$620K","456 Elm Ave, Lincoln Park","4 bed","3 bath","2,200 sqft",false],
              [PHOTOS.realestate.h3,"$395K","789 Pine Rd, Wicker Park","2 bed","2 bath","1,120 sqft",false],
              [PHOTOS.realestate.h4,"$750K","101 Maple Dr, Gold Coast","5 bed","4 bath","3,400 sqft",false],
            ].map(([img,price,addr,b,ba,sqft,feat], i) => (
              <div key={addr} style={{ background: feat ? "rgba(91,156,245,.05)" : "rgba(255,255,255,.025)", border: `1px solid ${feat ? "rgba(91,156,245,.22)" : "rgba(91,156,245,.07)"}`, borderRadius: 10, overflow: "hidden", position: "relative", opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(16px)", transition: `all .6s ${.65 + i * .1}s` }}>
                {feat && <div style={{ position: "absolute", top: 7, right: 7, zIndex: 5, background: "#5b9cf5", color: "#fff", fontSize: 7, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", padding: "3px 8px", borderRadius: 100 }}>Featured</div>}
                <div style={{ height: 60, overflow: "hidden" }}><img src={img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(.7)" }} /></div>
                <div style={{ padding: "7px 9px" }}>
                  <div style={{ fontFamily: "Georgia, serif", fontSize: 19, fontWeight: 700, color: "#5b9cf5", lineHeight: 1, marginBottom: 2 }}>{price}</div>
                  <div style={{ fontSize: 7, color: "rgba(255,255,255,.28)", marginBottom: 4 }}>{addr}</div>
                  <div style={{ display: "flex", gap: 5 }}>
                    {[b,ba,sqft].map(m => <span key={m} style={{ fontSize: 7, color: "rgba(91,156,245,.45)", background: "rgba(91,156,245,.07)", borderRadius: 4, padding: "2px 6px" }}>{m}</span>)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div style={{ borderTop: "1px solid rgba(91,156,245,.08)", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 20px" }}>
        <span style={{ fontSize: 9, color: "rgba(255,255,255,.22)" }}><span style={{ color: "#5b9cf5", fontWeight: 600 }}>247</span> properties available</span>
        <span style={{ fontSize: 8, color: "#5b9cf5", letterSpacing: 1.5, textTransform: "uppercase" }}>View All Listings →</span>
      </div>
    </div>
  );
}

function SalonAfter({ visible }) {
  return (
    <div style={{ background: "#06020a", display: "flex", flexDirection: "column", height: "100%", fontFamily: "'Inter', sans-serif", overflow: "hidden" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 22px", background: "rgba(6,2,10,.75)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(232,110,180,.07)", zIndex: 10 }}>
        <span style={{ fontFamily: "Georgia, serif", fontSize: 20, fontStyle: "italic", color: "#fff" }}><span style={{ color: "#e86eb4" }}>Blush</span> Studio</span>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          {["Services","Gallery","Artists"].map(l => <span key={l} style={{ color: "rgba(255,255,255,.2)", fontSize: 8, letterSpacing: 2, textTransform: "uppercase" }}>{l}</span>)}
          <button style={{ background: "rgba(232,110,180,.1)", border: "1px solid rgba(232,110,180,.3)", color: "#e86eb4", fontSize: 8, letterSpacing: 2, textTransform: "uppercase", padding: "7px 14px", borderRadius: 2, cursor: "pointer", fontFamily: "inherit" }}>Book Now</button>
        </div>
      </div>
      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1.05fr .95fr", overflow: "hidden" }}>
        <div style={{ position: "relative", overflow: "hidden" }}>
          <img src={PHOTOS.salon.hero} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(.4) saturate(.9)", transform: visible ? "scale(1)" : "scale(1.07)", transition: "transform 1.4s cubic-bezier(.16,1,.3,1)" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg,rgba(6,2,10,.97) 0%,rgba(6,2,10,.5) 60%,transparent 100%)" }} />
          <div style={{ position: "absolute", inset: 0, padding: 28, display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
            <div style={{ fontSize: 8, letterSpacing: 5, textTransform: "uppercase", color: "rgba(232,110,180,.45)", marginBottom: 14, display: "flex", alignItems: "center", gap: 8, opacity: visible ? 1 : 0, transition: "all .7s .3s" }}>
              Luxury Beauty Studio
              <span style={{ flex: 1, height: 1, background: "rgba(232,110,180,.12)", display: "inline-block" }} />
            </div>
            <div style={{ fontFamily: "Georgia, serif", fontSize: 48, fontWeight: 700, fontStyle: "italic", lineHeight: .88, color: "#fff", marginBottom: 16, letterSpacing: -1, opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(24px)", transition: "all .8s .45s" }}>
              Your Most<br /><span style={{ color: "#e86eb4", fontStyle: "normal" }}>Radiant</span><br />Self Awaits
            </div>
            <div style={{ fontSize: 9.5, color: "rgba(255,255,255,.28)", lineHeight: 1.75, marginBottom: 22, maxWidth: 230, opacity: visible ? 1 : 0, transition: "all .7s .6s" }}>Expert artists. Luxury products. An experience crafted entirely around you.</div>
            <button style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "linear-gradient(135deg,#e86eb4,#c050a0)", color: "#fff", fontSize: 9, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", padding: "12px 22px", borderRadius: 100, cursor: "pointer", border: "none", fontFamily: "inherit", boxShadow: "0 8px 40px rgba(232,110,180,.28)", width: "fit-content", opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(12px)", transition: "all .7s .75s" }}>
              Book a Session
            </button>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", borderLeft: "1px solid rgba(232,110,180,.06)" }}>
          {[
            [PHOTOS.salon.hair,"Hair & Color","$45"],
            [PHOTOS.salon.nails,"Nail Artistry","$25"],
            [PHOTOS.salon.skin,"Skincare Ritual","$65"],
          ].map(([img,name,price], i) => (
            <div key={name} style={{ flex: 1, position: "relative", overflow: "hidden", borderBottom: i < 2 ? "1px solid rgba(232,110,180,.07)" : "none" }}>
              <img src={img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(.35) saturate(1.1)", transform: visible ? "scale(1)" : "scale(1.06)", transition: `transform 1.4s ${.2 + i * .15}s cubic-bezier(.16,1,.3,1)` }} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg,rgba(6,2,10,.9),rgba(6,2,10,.12))" }} />
              <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", padding: "14px 18px", opacity: visible ? 1 : 0, transform: visible ? "translateX(0)" : "translateX(-12px)", transition: `all .7s ${.5 + i * .15}s` }}>
                <div style={{ fontFamily: "Georgia, serif", fontSize: 17, fontWeight: 600, color: "#fff", marginBottom: 3 }}>{name}</div>
                <div style={{ fontSize: 7, letterSpacing: 2, textTransform: "uppercase", color: "rgba(232,110,180,.4)", marginBottom: 2 }}>from</div>
                <div style={{ fontFamily: "Georgia, serif", fontSize: 22, fontStyle: "italic", color: "#e86eb4", lineHeight: 1 }}>{price}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const AFTER_MAP = { restaurant: RestaurantAfter, gym: GymAfter, law: LawAfter, realestate: RealEstateAfter, salon: SalonAfter };
const BEFORE_MAP = { restaurant: RestaurantBefore, gym: GymBefore, law: LawBefore, realestate: RealEstateBefore, salon: SalonBefore };

/* ── Comparison Section ── */
function CompSection({ t }) {
  const [ref, visible] = useInView(0.07);
  const Before = BEFORE_MAP[t.id];
  const After = AFTER_MAP[t.id];
  return (
    <section ref={ref} style={{
      padding: "110px 48px", borderTop: "1px solid rgba(245,245,240,.06)", position: "relative",
      opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(60px)",
      transition: "opacity .9s cubic-bezier(.16,1,.3,1), transform .9s cubic-bezier(.16,1,.3,1)",
    }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 60% 60% at 50% 50%,rgba(34,197,94,.03),transparent 70%)", pointerEvents: "none" }} />
      {/* Header */}
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 52, maxWidth: 1260, marginLeft: "auto", marginRight: "auto" }}>
        <div style={{ fontFamily: "Georgia, serif", fontSize: 110, fontWeight: 700, color: "transparent", WebkitTextStroke: "1px rgba(34,197,94,.12)", lineHeight: .85, letterSpacing: -4 }}>{t.num}</div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: 3, textTransform: "uppercase", color: "#22c55e", marginBottom: 8 }}>{t.industry}</div>
          <div style={{ fontFamily: "Georgia, serif", fontSize: "clamp(36px,5vw,64px)", fontWeight: 700, fontStyle: "italic", color: "#f5f5f0", lineHeight: 1 }}>{t.name}</div>
        </div>
      </div>
      {/* Comp */}
      <div style={{ maxWidth: 1260, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 52px 1fr", borderRadius: 20, overflow: "hidden", boxShadow: "0 0 0 1px rgba(245,245,240,.06), 0 80px 160px rgba(0,0,0,.9)", height: 520 }}>
        {/* Before */}
        <div style={{ position: "relative", overflow: "hidden" }}>
          <span style={{ position: "absolute", top: 14, left: 14, zIndex: 20, fontSize: 9, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase", padding: "5px 12px", borderRadius: 100, background: "rgba(7,7,10,.75)", color: "rgba(245,245,240,.35)", border: "1px solid rgba(245,245,240,.1)", backdropFilter: "blur(8px)" }}>Before</span>
          <Before />
        </div>
        {/* Divider */}
        <div style={{ width: 52, background: "#07070a", borderLeft: "1px solid rgba(245,245,240,.06)", borderRight: "1px solid rgba(245,245,240,.06)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
          <div style={{ position: "absolute", top: 0, bottom: 0, left: "50%", width: 1, background: "linear-gradient(transparent,rgba(34,197,94,.25),transparent)" }} />
          <div style={{ width: 34, height: 34, background: "#07070a", border: "1px solid rgba(34,197,94,.3)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 8, fontWeight: 700, color: "#22c55e", letterSpacing: 1, zIndex: 2, boxShadow: "0 0 20px rgba(34,197,94,.15)" }}>VS</div>
        </div>
        {/* After */}
        <div style={{ position: "relative", overflow: "hidden" }}>
          <span style={{ position: "absolute", top: 14, left: 14, zIndex: 20, fontSize: 9, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase", padding: "5px 12px", borderRadius: 100, background: "#22c55e", color: "#07070a" }}>After</span>
          <After visible={visible} />
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════
   HERO
══════════════════════════════════════ */
function Hero() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { const t = setTimeout(() => setMounted(true), 80); return () => clearTimeout(t); }, []);
  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", position: "relative", overflow: "hidden", padding: "0 32px" }}>
      {/* rings */}
      {[700,560,400].map((s,i) => (
        <div key={s} style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: s, height: s, borderRadius: "50%", border: `1px solid rgba(34,197,94,${.05 - i*.01})`, pointerEvents: "none", animation: `ringPulse ${3 + i * .8}s ease-in-out infinite`, animationDelay: `${i * .4}s` }} />
      ))}
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-58%)", width: 600, height: 500, background: "radial-gradient(ellipse,rgba(34,197,94,.07),transparent 65%)", pointerEvents: "none" }} />
      {/* content */}
      <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: 3, textTransform: "uppercase", color: "#22c55e", marginBottom: 32, display: "flex", alignItems: "center", gap: 10, opacity: mounted ? 1 : 0, transition: "opacity .8s .2s" }}>
        <span style={{ display: "inline-block", width: 40, height: 1, background: "linear-gradient(90deg,transparent,#22c55e)" }} />
        Web Design Transformations
        <span style={{ display: "inline-block", width: 40, height: 1, background: "linear-gradient(90deg,#22c55e,transparent)" }} />
      </div>
      <div style={{ marginBottom: 24 }}>
        <span style={{ display: "block", fontFamily: "Georgia, serif", fontSize: "clamp(80px,12vw,160px)", fontWeight: 700, lineHeight: .88, letterSpacing: -2, color: "transparent", WebkitTextStroke: "1px rgba(245,245,240,.08)", opacity: mounted ? 1 : 0, transform: mounted ? "translateY(0)" : "translateY(30px)", transition: "all .9s .4s" }}>BEFORE</span>
        <span style={{ display: "block", fontFamily: "Georgia, serif", fontSize: "clamp(80px,12vw,160px)", fontWeight: 700, lineHeight: .88, fontStyle: "italic", letterSpacing: -2, opacity: mounted ? 1 : 0, transform: mounted ? "translateY(0)" : "translateY(30px)", transition: "all .9s .55s" }}>& After</span>
        <span style={{ display: "block", fontFamily: "Georgia, serif", fontSize: "clamp(80px,12vw,160px)", fontWeight: 700, lineHeight: .88, color: "#22c55e", letterSpacing: -2, opacity: mounted ? 1 : 0, transition: "all .9s .7s" }}>.</span>
      </div>
      <p style={{ fontSize: 15, fontWeight: 300, color: "#4a4a47", lineHeight: 1.8, maxWidth: 420, opacity: mounted ? 1 : 0, transition: "opacity .8s .85s" }}>
        Five industries. One standard. See what it looks like when your website finally matches your ambition.
      </p>
      {/* scroll */}
      <div style={{ position: "absolute", bottom: 36, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 10, opacity: mounted ? 1 : 0, transition: "opacity .8s 1.2s" }}>
        <span style={{ fontSize: 9, letterSpacing: 3, textTransform: "uppercase", color: "#4a4a47", animation: "bob 2.5s ease-in-out infinite" }}>Scroll</span>
        <div style={{ width: 1, height: 48, background: "linear-gradient(#22c55e,transparent)", animation: "bob 2.5s ease-in-out infinite" }} />
      </div>
    </div>
  );
}

/* ══════════════════════════════════════
   ROOT
══════════════════════════════════════ */
export default function AedifyTransformations() {
  return (
    <div style={{ background: "#07070a", color: "#f5f5f0", minHeight: "100vh", overflowX: "hidden", fontFamily: "'Inter', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes glow { 0%,100% { box-shadow: 0 0 8px #22c55e; } 50% { box-shadow: 0 0 22px #22c55e, 0 0 44px rgba(34,197,94,.4); } }
        @keyframes bob { 0%,100% { opacity:.4; transform:translateY(0); } 50% { opacity:1; transform:translateY(6px); } }
        @keyframes ringPulse { 0%,100% { opacity:.6; transform:translate(-50%,-50%) scale(1); } 50% { opacity:1; transform:translate(-50%,-50%) scale(1.02); } }
        body::after { content:''; position:fixed; inset:0; pointer-events:none; z-index:9999; opacity:.22;
          background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.18'/%3E%3C/svg%3E"); }
        input { color: white; }
        input::placeholder { color: rgba(255,255,255,.2); }
      `}</style>

      {/* NAV */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 500, height: 60, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 48px", background: "rgba(7,7,10,.85)", backdropFilter: "blur(24px)", borderBottom: "1px solid rgba(245,245,240,.06)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
          <div style={{ width: 8, height: 8, background: "#22c55e", borderRadius: "50%", animation: "glow 2.4s ease-in-out infinite" }} />
          <span style={{ fontFamily: "Georgia, serif", fontSize: 18, fontWeight: 700 }}>Aedify <em style={{ fontStyle: "normal", color: "#4a4a47", fontWeight: 400 }}>Labs</em></span>
        </div>
        <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: 2.5, textTransform: "uppercase", color: "#22c55e", background: "rgba(34,197,94,.12)", border: "1px solid rgba(34,197,94,.2)", borderRadius: 100, padding: "5px 14px" }}>Transformations</span>
      </nav>

      <div style={{ paddingTop: 60 }}>
        <Hero />
        {TRANSFORMATIONS.map(t => <CompSection key={t.id} t={t} />)}
      </div>

      {/* FOOTER */}
      <footer style={{ padding: "100px 48px", textAlign: "center", borderTop: "1px solid rgba(245,245,240,.06)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", bottom: 0, left: "50%", transform: "translateX(-50%)", width: 900, height: 400, background: "radial-gradient(ellipse,rgba(34,197,94,.06),transparent 65%)", pointerEvents: "none" }} />
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, marginBottom: 18 }}>
          <div style={{ width: 10, height: 10, background: "#22c55e", borderRadius: "50%", boxShadow: "0 0 20px #22c55e" }} />
          <span style={{ fontFamily: "Georgia, serif", fontSize: 26, fontWeight: 700 }}>Aedify <em style={{ fontStyle: "normal", color: "#4a4a47", fontWeight: 400 }}>Labs</em></span>
        </div>
        <p style={{ fontSize: 13, fontWeight: 300, color: "#4a4a47", marginBottom: 36 }}>Ready to transform your website?</p>
        <a href="#" style={{ display: "inline-flex", alignItems: "center", gap: 10, background: "#22c55e", color: "#07070a", fontSize: 13, fontWeight: 700, padding: "15px 36px", borderRadius: 100, textDecoration: "none", boxShadow: "0 0 60px rgba(34,197,94,.25)", letterSpacing: .5 }}>
          Start Your Transformation →
        </a>
        <p style={{ fontSize: 10, letterSpacing: 2.5, textTransform: "uppercase", color: "#4a4a47", marginTop: 52, opacity: .35 }}>© 2026 Aedify Labs · All Rights Reserved</p>
      </footer>
    </div>
  );
}