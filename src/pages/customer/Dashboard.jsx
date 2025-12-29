// src/pages/customer/Dashboard.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import NavbarCustomer from "../../components/NavbarCustomer";
import { DndContext, closestCenter } from "@dnd-kit/core";
import { SortableContext, useSortable, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {motion} from "framer-motion";
import "../../styles/customer-dashboard.css";
import NavbarDealer from "../../components/NavbarDealer";

/* A small SortableCard implementation using @dnd-kit/sortable */
function SortableCard({ id, children }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    cursor: "grab"
  };
  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      {children}
    </div>
  );
}

function SortableTrips() {
  const [items, setItems] = useState([
    "Paris FR",
    "Goa IN",
    "Dubai AE",
    "Tokyo JP",
    "Bali ID"
  ]);

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = items.indexOf(active.id);
    const newIndex = items.indexOf(over.id);
    const updated = [...items];
    const [removed] = updated.splice(oldIndex, 1);
    updated.splice(newIndex, 0, removed);
    setItems(updated);
  };

  return (
    <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <SortableContext items={items} strategy={verticalListSortingStrategy}>
        <div className="recent-trips-row">
          {items.slice(0, 3).map((place) => (
            <SortableCard key={place} id={place}>
              <article className="card recent-trip-card">
                <div className="recent-trip-body">
                  <h3>{place}</h3>
                  <p className="muted">Drag to reorder</p>
                  <div style={{ marginTop: 12 }}>
                    <button className="btn ghost">Open</button>
                  </div>
                </div>
              </article>
            </SortableCard>
          ))}
        </div>
      </SortableContext>
    </DndContext>
  );
}

export default function CustDashboard() {
  const navigate = useNavigate();
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "dark");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="page-shell">
      <NavbarCustomer/>
      <motion.div
        key={theme}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.35 }}
      >
        <main>
        {/* HERO */}
        <section id="memories" style={{ padding: "72px 6vw 40px" }}>
          <h1 style={{ fontSize: "clamp(2.2rem,6vw,4rem)", margin: "8px 0 12px" }}>Travel Memories</h1>
          <p className="muted">Your journeys, beautifully stored.</p>
        </section>

        {/* RECENT TRIPS */}
        <section id="recent-trips" style={{ padding: "20px 6vw 40px" }}>
          <h2>Recent Trips</h2>
          <SortableTrips />
        </section>

        {/* SERVICES */}
        <section id="services" style={{ padding: "20px 6vw 80px" }}>
          <h2>Services</h2>
          <div
            className="services-list"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px,1fr))",
              gap: 16
            }}
          >
            <div className="service-card card">
              <div className="service-top"><div className="service-emoji">🗺️</div><div><strong>Memory Map</strong><div className="muted">Visualize trips</div></div></div>
              <div style={{ marginTop: 12, display: "flex", justifyContent: "flex-end", gap: 8 }}>
                <button className="btn ghost" onClick={() => navigate("/map")}>Open</button>
              </div>
            </div>

            <div className="service-card card">
              <div className="service-top"><div className="service-emoji">☁️</div><div><strong>Cloud Backup</strong><div className="muted">Store photos & files</div></div></div>
              <div style={{ marginTop: 12, display: "flex", justifyContent: "flex-end", gap: 8 }}>
                <button className="btn ghost" onClick={() => navigate("/backup")}>Open</button>
              </div>
            </div>

            <div className="service-card card">
              <div className="service-top"><div className="service-emoji">🧭</div><div><strong>Trip Planner</strong><div className="muted">Plan your trips</div></div></div>
              <div style={{ marginTop: 12, display: "flex", justifyContent: "flex-end", gap: 8 }}>
                <button className="btn ghost" onClick={() => navigate("/planner")}>Open</button>
              </div>
            </div>
          </div>
        </section>
        {/* PRICING */}
<section
  id="pricing"
  style={{
    padding: "80px 6vw",
    background: "linear-gradient(180deg, rgba(255,255,255,0.02), transparent)"
  }}
>
  <h2 style={{ marginBottom: 8 }}>Pricing</h2>
  <p className="muted" style={{ marginBottom: 28 }}>
    Choose a plan that fits your travel style
  </p>

  <div className="pricing-grid">
    <PricingCard
      title="Free"
      price="₹0"
      pros={[
        "Basic trip planning",
        "Limited services"
      ]}
      cons={[
        // ❌ limitations here
        "No premium support",
        "Ads included"
      ]}
    />

    <PricingCard
      title="Pro"
      price="₹499 / month"
      pros={[
        // ✅ advantages here
        "Unlimited trips",
        "Priority support",
        "No ads"
      ]}
      cons={[
        // ❌ trade-offs here
        "Monthly subscription"
      ]}
      highlighted
    />
  </div>
</section>
      </main>
      </motion.div>
    </div>
  );
}

function PricingCard({ title, price, pros, cons, highlighted }) {
  return (
    <div className={`pricing-card ${highlighted ? "highlighted" : ""}`}>
      <h3>{title}</h3>
      <div className="price">{price}</div>

      <div className="pricing-cols">
        <ul className="pros">
          {/* ✅ PROS GO HERE */}
          {pros.map((p, i) => <li key={i}>✔ {p}</li>)}
        </ul>

        <ul className="cons">
          {/* ❌ CONS GO HERE */}
          {cons.map((c, i) => <li key={i}>✖ {c}</li>)}
        </ul>
      </div>

      <button className={`btn ${highlighted ? "primary" : "ghost"}`}>
        {highlighted ? "Upgrade" : "Get started"}
      </button>
    </div>
  );
}

