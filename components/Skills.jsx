"use client";
import { useEffect, useRef } from "react";

const skillGroups = [
  {
    category: "Languages",
    icon: "{ }",
    skills: [
      { name: "Java", level: 90 },
      { name: "C / C++", level: 80 },
      { name: "SQL", level: 85 },
      { name: "Python", level: 55 },
    ],
  },
  {
    category: "Web Stack",
    icon: "</>",
    skills: [
      { name: "JSP / Servlets", level: 88 },
      { name: "HTML / CSS", level: 85 },
      { name: "Tailwind CSS", level: 75 },
      { name: "JDBC", level: 82 },
    ],
  },
  {
    category: "Database",
    icon: "db",
    skills: [
      { name: "Oracle Database", level: 80 },
      { name: "SQL Queries", level: 85 },
    ],
  },
  {
    category: "Certifications",
    icon: "★",
    skills: [
      { name: "NPTEL Java (Elite)", level: 100 },
      { name: "C Programming", level: 100 },
      { name: "Intro to Data Analytics", level: 100 },
      { name: "Deloitte Data Simulation", level: 100 },
    ],
  },
];

function SkillBar({ name, level, delay }) {
  const barRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setTimeout(() => {
              if (barRef.current) {
                barRef.current.style.width = `${level}%`;
              }
            }, delay);
          }
        }),
      { threshold: 0.3 }
    );
    if (barRef.current?.parentElement) observer.observe(barRef.current.parentElement);
    return () => observer.disconnect();
  }, [level, delay]);

  return (
    <div style={{ marginBottom: "0.9rem" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "0.35rem",
          alignItems: "center",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.78rem",
            color: "var(--color-text)",
          }}
        >
          {name}
        </span>
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.65rem",
            color: "var(--color-muted)",
          }}
        >
          {level === 100 ? "Certified" : `${level}%`}
        </span>
      </div>
      <div
        style={{
          height: "3px",
          background: "var(--color-border)",
          borderRadius: "2px",
          overflow: "hidden",
        }}
      >
        <div
          ref={barRef}
          style={{
            height: "100%",
            width: "0%",
            background: level === 100
              ? "linear-gradient(90deg, #F59E0B, #FCD34D)"
              : "linear-gradient(90deg, #92400E, #F59E0B)",
            borderRadius: "2px",
            transition: "width 1s cubic-bezier(0.25, 1, 0.5, 1)",
          }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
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
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" ref={ref} style={{ padding: "8rem 0" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem" }}>
        {/* Header */}
        <div style={{ marginBottom: "4rem" }}>
          <div className="animate-on-scroll section-label" style={{ marginBottom: "1rem" }}>
            03 — Skills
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
            Tools of the{" "}
            <span style={{ color: "var(--color-accent)" }}>craft.</span>
          </h2>
        </div>

        {/* Skills grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {skillGroups.map((group, gi) => (
            <div
              key={group.category}
              className="animate-on-scroll card-hover"
              style={{
                background: "var(--color-surface)",
                border: "1px solid var(--color-border)",
                borderRadius: "4px",
                padding: "1.75rem",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.75rem",
                  marginBottom: "1.5rem",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.75rem",
                    color: "var(--color-accent)",
                    background: "rgba(245,158,11,0.1)",
                    border: "1px solid rgba(245,158,11,0.2)",
                    width: "36px",
                    height: "36px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: "4px",
                    flexShrink: 0,
                  }}
                >
                  {group.icon}
                </div>
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.72rem",
                    color: "var(--color-muted)",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                  }}
                >
                  {group.category}
                </span>
              </div>
              {group.skills.map((skill, si) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  delay={gi * 100 + si * 80}
                />
              ))}
            </div>
          ))}
        </div>

        {/* SIH callout */}
        <div
          className="animate-on-scroll"
          style={{
            marginTop: "3rem",
            background: "linear-gradient(135deg, rgba(146,64,14,0.12) 0%, rgba(245,158,11,0.05) 100%)",
            border: "1px solid rgba(245,158,11,0.2)",
            borderRadius: "6px",
            padding: "2rem 2.5rem",
            display: "flex",
            alignItems: "center",
            gap: "2rem",
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "3rem",
              fontWeight: 900,
              color: "var(--color-accent)",
              flexShrink: 0,
            }}
          >
            SIH
          </div>
          <div>
            <div
              style={{
                fontWeight: 600,
                fontSize: "1rem",
                marginBottom: "0.4rem",
              }}
            >
              Smart India Hackathon 2025 Participant
            </div>
            <div
              style={{
                color: "var(--color-muted)",
                fontSize: "0.88rem",
                lineHeight: 1.7,
              }}
            >
              Collaborated in a cross-functional team to engineer solutions for
              national-level problem statements — demonstrating rapid prototyping,
              teamwork under pressure, and end-to-end delivery within tight
              deadlines.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
