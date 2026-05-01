"use client";
import { useEffect, useRef } from "react";

const projects = [
  {
    number: "01",
    title: "Expense Tracker Web App",
    tagline: "Full-stack financial management system with real-time filtering",
    description:
      "Architected and shipped a multi-user expense management platform with complete CRUD operations, dynamic filtering by date/category/amount, and a fully responsive UI. Engineered the Oracle DB schema to optimize query performance and minimize redundant joins across 5+ expense categories.",
    impact: [
      "Reduced data retrieval time with optimized SQL joins",
      "3-axis filtering (date, category, amount) for instant results",
      "Responsive layout across mobile, tablet, and desktop",
    ],
    stack: ["Java", "JSP", "Servlets", "JDBC", "Oracle SQL", "Tailwind CSS"],
    github: "https://github.com/Bhagyashree-coder",
    featured: true,
    gradient: "linear-gradient(135deg, rgba(146,64,14,0.15) 0%, transparent 60%)",
  },
  {
    number: "02",
    title: "Employee Salary Slip Generator",
    tagline: "Automated payroll processing with dynamic PDF-style output",
    description:
      "Built a JSP-based payroll module that automates salary computation — handling gross pay, allowances, deductions, and net salary — eliminating manual calculation errors. Server-side Servlet logic processes employee inputs and generates structured, printable salary slips on the fly.",
    impact: [
      "Automated salary calculations: base + HRA + deductions → net",
      "Dynamic slip generation without page reload",
      "Validates all edge cases: zero deductions, multi-tier salaries",
    ],
    stack: ["Java", "JSP", "Servlets", "HTML", "CSS"],
    github: "https://github.com/Bhagyashree-coder",
    featured: true,
    gradient: "linear-gradient(135deg, rgba(245,158,11,0.08) 0%, transparent 60%)",
  },
];

export default function Projects() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.querySelectorAll(".animate-on-scroll").forEach((el, i) => {
              setTimeout(() => el.classList.add("visible"), i * 150);
            });
          }
        }),
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="projects"
      ref={ref}
      style={{
        padding: "8rem 0",
        background:
          "linear-gradient(180deg, transparent 0%, rgba(28,25,23,0.5) 50%, transparent 100%)",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem" }}>
        {/* Header */}
        <div style={{ marginBottom: "4rem" }}>
          <div className="animate-on-scroll section-label" style={{ marginBottom: "1rem" }}>
            02 — Featured Work
          </div>
          <h2
            className="animate-on-scroll"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 700,
              lineHeight: 1.15,
            }}
          >
            Projects that
            <span style={{ color: "var(--color-accent)" }}> ship.</span>
          </h2>
        </div>

        {/* Project cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
          {projects.map((p) => (
            <div
              key={p.number}
              className="animate-on-scroll card-hover"
              style={{
                background: `var(--color-surface), ${p.gradient}`,
                backgroundColor: "var(--color-surface)",
                border: "1px solid var(--color-border)",
                borderRadius: "6px",
                padding: "2.5rem",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Gradient overlay */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: p.gradient,
                  pointerEvents: "none",
                }}
              />

              <div
                style={{
                  position: "relative",
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "3rem",
                  alignItems: "start",
                }}
                className="project-grid"
              >
                {/* Left side */}
                <div>
                  <div
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.7rem",
                      color: "var(--color-accent)",
                      letterSpacing: "0.1em",
                      marginBottom: "0.75rem",
                    }}
                  >
                    {p.number} · Featured
                  </div>
                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "1.75rem",
                      fontWeight: 700,
                      marginBottom: "0.5rem",
                      lineHeight: 1.2,
                    }}
                  >
                    {p.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.78rem",
                      color: "var(--color-accent)",
                      marginBottom: "1.25rem",
                      letterSpacing: "0.03em",
                    }}
                  >
                    {p.tagline}
                  </p>
                  <p
                    style={{
                      color: "var(--color-muted)",
                      fontSize: "0.9rem",
                      lineHeight: 1.8,
                      marginBottom: "1.5rem",
                    }}
                  >
                    {p.description}
                  </p>

                  {/* Stack tags */}
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "0.5rem",
                      marginBottom: "1.5rem",
                    }}
                  >
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "0.68rem",
                          padding: "0.25rem 0.7rem",
                          background: "rgba(245,158,11,0.08)",
                          border: "1px solid rgba(245,158,11,0.2)",
                          borderRadius: "2px",
                          color: "var(--color-accent)",
                          letterSpacing: "0.05em",
                        }}
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.4rem",
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.72rem",
                      color: "var(--color-text)",
                      textDecoration: "none",
                      border: "1px solid var(--color-border)",
                      padding: "0.5rem 1rem",
                      borderRadius: "2px",
                      transition: "all 0.2s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = "var(--color-accent)";
                      e.currentTarget.style.color = "var(--color-accent)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "var(--color-border)";
                      e.currentTarget.style.color = "var(--color-text)";
                    }}
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                    </svg>
                    View on GitHub
                  </a>
                </div>

                {/* Right side: Impact list */}
                <div>
                  <div
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.68rem",
                      color: "var(--color-muted)",
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      marginBottom: "1rem",
                      paddingBottom: "0.5rem",
                      borderBottom: "1px solid var(--color-border)",
                    }}
                  >
                    Key Engineering Decisions
                  </div>
                  <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                    {p.impact.map((item) => (
                      <li
                        key={item}
                        style={{
                          display: "flex",
                          alignItems: "flex-start",
                          gap: "0.75rem",
                          fontSize: "0.88rem",
                          color: "var(--color-muted)",
                          lineHeight: 1.7,
                        }}
                      >
                        <span
                          style={{
                            color: "var(--color-accent)",
                            marginTop: "0.15rem",
                            flexShrink: 0,
                            fontSize: "0.7rem",
                          }}
                        >
                          ▸
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>

                  {/* Code snippet decoration */}
                  <div
                    style={{
                      marginTop: "2rem",
                      background: "rgba(12,10,9,0.6)",
                      border: "1px solid var(--color-border)",
                      borderRadius: "4px",
                      padding: "1rem 1.25rem",
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.72rem",
                      lineHeight: 1.8,
                      color: "var(--color-muted)",
                    }}
                  >
                    <div style={{ color: "#6B7280", marginBottom: "0.25rem" }}>// stack</div>
                    <div>
                      <span style={{ color: "#F59E0B" }}>const</span>{" "}
                      <span style={{ color: "#E7E5E4" }}>tech</span>{" "}
                      <span style={{ color: "#6B7280" }}>=</span>{" "}
                      <span style={{ color: "#6EE7B7" }}>[{p.stack.slice(0, 3).map(s => `"${s}"`).join(", ")}]</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* More on GitHub link */}
        <div
          className="animate-on-scroll"
          style={{ marginTop: "2.5rem", textAlign: "center" }}
        >
          <a
            href="https://github.com/Bhagyashree-coder"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.78rem",
              color: "var(--color-muted)",
              textDecoration: "none",
              letterSpacing: "0.08em",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              transition: "color 0.2s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-accent)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-muted)")}
          >
            More on GitHub
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
            </svg>
          </a>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .project-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
        }
      `}</style>
    </section>
  );
}
