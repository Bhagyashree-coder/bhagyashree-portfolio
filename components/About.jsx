"use client";
import { useEffect, useRef } from "react";

export default function About() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.querySelectorAll(".animate-on-scroll").forEach((el, i) => {
              setTimeout(() => el.classList.add("visible"), i * 120);
            });
          }
        }),
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const traits = [
    { icon: "⚙️", title: "Systems Thinker", desc: "Designs full-stack systems end-to-end — from database schema to responsive UI, with clean layered architecture." },
    { icon: "📐", title: "Architecture-First", desc: "Prioritizes maintainable, structured code. Builds with separation of concerns, not just working solutions." },
    { icon: "🎯", title: "Problem Solver", desc: "Competed at Smart India Hackathon 2025, tackling real-world problem statements under pressure in a collaborative team environment." },
    { icon: "📚", title: "Continuous Learner", desc: "NPTEL Elite Certification in Java. Adds new tools — Tailwind CSS, data analytics — to every new project." },
  ];

  return (
    <section
      id="about"
      ref={ref}
      style={{ padding: "8rem 0", position: "relative" }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "6rem",
            alignItems: "start",
          }}
          className="about-grid"
        >
          {/* Left */}
          <div>
            <div className="animate-on-scroll section-label" style={{ marginBottom: "1rem" }}>
              01 — About
            </div>
            <h2
              className="animate-on-scroll"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2rem, 4vw, 3rem)",
                fontWeight: 700,
                lineHeight: 1.15,
                marginBottom: "1.5rem",
              }}
            >
              Engineering software
              <br />
              <span style={{ color: "var(--color-accent)" }}>with intent.</span>
            </h2>
            <p
              className="animate-on-scroll"
              style={{
                color: "var(--color-muted)",
                lineHeight: 1.9,
                fontSize: "1rem",
                marginBottom: "1.25rem",
              }}
            >
              I'm a third-year Information Technology student at Mauli Group of
              Institutions (SGPA 9.4), building web systems that solve real
              problems. My core stack is Java with JSP/Servlets, JDBC, and Oracle
              SQL — tools I've used to ship production-ready applications with full
              CRUD functionality, relational data models, and responsive UIs.
            </p>
            <p
              className="animate-on-scroll"
              style={{
                color: "var(--color-muted)",
                lineHeight: 1.9,
                fontSize: "1rem",
                marginBottom: "2rem",
              }}
            >
              I care about code that's readable 6 months later, systems that don't
              break under load, and interfaces that don't make users think. 
              Seeking internship opportunities where I can grow fast and contribute
              meaningfully from day one.
            </p>

            {/* Education card */}
            <div
              className="animate-on-scroll"
              style={{
                background: "var(--color-surface)",
                border: "1px solid var(--color-border)",
                borderRadius: "4px",
                padding: "1.25rem 1.5rem",
                borderLeft: "3px solid var(--color-accent)",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.68rem",
                  color: "var(--color-accent)",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  marginBottom: "0.5rem",
                }}
              >
                Education
              </div>
              <div
                style={{
                  fontWeight: 600,
                  fontSize: "0.95rem",
                  marginBottom: "0.25rem",
                }}
              >
                B.E. Information Technology
              </div>
              <div style={{ color: "var(--color-muted)", fontSize: "0.85rem" }}>
                Sant Gadge Baba Amravati University · 2023–2027
              </div>
              <div
                style={{
                  marginTop: "0.75rem",
                  display: "flex",
                  gap: "1.5rem",
                  flexWrap: "wrap",
                }}
              >
                {[
                  { label: "SGPA", val: "9.4" },
                  { label: "HSC", val: "77%" },
                  { label: "SSC", val: "86%" },
                ].map((s) => (
                  <div key={s.label}>
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        color: "var(--color-accent)",
                        fontWeight: 700,
                        fontSize: "1rem",
                      }}
                    >
                      {s.val}
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.65rem",
                        color: "var(--color-muted)",
                        marginLeft: "0.3rem",
                        letterSpacing: "0.08em",
                      }}
                    >
                      {s.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: trait cards */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "1rem",
            }}
          >
            {traits.map((t) => (
              <div
                key={t.title}
                className="animate-on-scroll card-hover"
                style={{
                  background: "var(--color-surface)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "4px",
                  padding: "1.5rem",
                }}
              >
                <div style={{ fontSize: "1.5rem", marginBottom: "0.75rem" }}>
                  {t.icon}
                </div>
                <div
                  style={{
                    fontWeight: 600,
                    fontSize: "0.9rem",
                    marginBottom: "0.5rem",
                  }}
                >
                  {t.title}
                </div>
                <div
                  style={{
                    color: "var(--color-muted)",
                    fontSize: "0.82rem",
                    lineHeight: 1.7,
                  }}
                >
                  {t.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
          }
        }
      `}</style>
    </section>
  );
}
