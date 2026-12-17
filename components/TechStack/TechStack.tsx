"use client";

import React, { useEffect, useRef, useState } from "react";
import { LineReveal } from "@/components/LineReveal/LineReveal";
import styles from "./TechStack.module.css";

interface TechItem {
  name: string;
  icon: React.ReactNode;
}

const PRIMARY_TECH: TechItem[] = [
  {
    name: "React.js",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  {
    name: "Next.js",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9.5" />
        <path d="M9 15.5V8.5l7.5 9.5" />
        <path d="M15 8.5v4" />
      </svg>
    ),
  },
  {
    name: "JavaScript",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3.5" y="3.5" width="17" height="17" rx="2.5" />
        <path d="M10.5 14.5v2a1.5 1.5 0 0 1-3 0" />
        <path d="M16.5 13.5c0-.8-.7-1.3-1.6-1.3s-1.5.5-1.5 1.2c0 1.6 3.2.8 3.2 2.6 0 .8-.7 1.4-1.7 1.4s-1.7-.5-1.7-1.3" />
      </svg>
    ),
  },
];

const SECONDARY_TECH: TechItem[] = [
  {
    name: "Node.js",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2.5 20 7v10l-8 4.5L4 17V7l8-4.5Z" />
        <path d="M12 8v8" />
      </svg>
    ),
  },
  {
    name: "PHP",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="12" rx="9.5" ry="5.5" />
        <path d="M7.5 14V10h1.8a1.2 1.2 0 0 1 0 2.4H7.5" />
        <path d="M12 10v4M14.5 14V10h1.8a1.2 1.2 0 0 1 0 2.4h-1.8" />
      </svg>
    ),
  },
  {
    name: "MongoDB",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3c3.5 3.5 5 6.8 5 10a5 5 0 0 1-10 0c0-3.2 1.5-6.5 5-10Z" />
        <path d="M12 12v9" />
      </svg>
    ),
  },
  {
    name: "MySQL",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="6.5" rx="7" ry="3" />
        <path d="M5 6.5v5c0 1.66 3.13 3 7 3s7-1.34 7-3v-5" />
        <path d="M5 11.5v5c0 1.66 3.13 3 7 3s7-1.34 7-3v-5" />
      </svg>
    ),
  },
  {
    name: "HTML",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3Z" />
        <path d="M8 8h8l-.5 4H9l.3 3 2.7.8 2.7-.8.2-2" />
      </svg>
    ),
  },
  {
    name: "CSS",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 4 4 20h16L12 4Z" />
      </svg>
    ),
  },
  {
    name: "Razorpay",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.5 3 6 14h6l-2.5 7L19 10h-6l1.5-7Z" />
      </svg>
    ),
  },
];

const INTEGRATIONS_TECH: TechItem[] = [
  {
    name: "Salesforce",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17.5 19H7a4 4 0 0 1-.5-7.97A5.5 5.5 0 0 1 17 9.5a4.5 4.5 0 0 1 .5 9.5Z" />
      </svg>
    ),
  },
  {
    name: "HubSpot",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="15" cy="12" r="3" />
        <circle cx="6" cy="8" r="1.8" />
        <circle cx="6" cy="16" r="1.8" />
        <path d="M7.6 9 12.2 10.8M7.6 15l4.6-1.8M15 9V5" />
      </svg>
    ),
  },
  {
    name: "LeadSquared",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <path d="M9 9v6h6" />
      </svg>
    ),
  },
  {
    name: "Sell.Do",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5Z" />
      </svg>
    ),
  },
  {
    name: "Anarock",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3 3 20h18L12 3Z" />
        <path d="M8.5 14h7" />
      </svg>
    ),
  },
  {
    name: "Totality",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="8" />
        <path d="M8 9h8M12 9v7" />
      </svg>
    ),
  },
  {
    name: "Zapier",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4" />
      </svg>
    ),
  },
  {
    name: "WhatsApp",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.6-5.2A8.5 8.5 0 1 1 21 11.5Z" />
      </svg>
    ),
  },
];

export const TechStack: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [activeName, setActiveName] = useState("React.js");

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`${styles.section} ${visible ? styles.visible : ""}`}
      aria-label="My Tech Stack"
    >
      <div className={styles.header}>
        <LineReveal
          as="h2"
          show={visible}
          className={styles.headline}
          lines={["MY TECH STACK"]}
        />
      </div>

      {/* Row 1: 3 Large Feature Cells */}
      <div className={styles.primaryGrid}>
        {PRIMARY_TECH.map((item, idx) => {
          const isActive = activeName === item.name;
          return (
            <button
              key={item.name}
              type="button"
              onMouseEnter={() => setActiveName(item.name)}
              onClick={() => setActiveName(item.name)}
              style={{ transitionDelay: `${idx * 70}ms` }}
              className={`${styles.primaryCell} ${isActive ? styles.activeCell : ""}`}
              aria-label={item.name}
            >
              <span className={styles.primaryIcon} aria-hidden="true">
                {item.icon}
              </span>
              <span className={styles.cellLabel}>{item.name}</span>
            </button>
          );
        })}
      </div>

      {/* Row 2: 7 Compact Cells */}
      <div className={styles.secondaryGrid}>
        {SECONDARY_TECH.map((item, idx) => {
          const isActive = activeName === item.name;
          return (
            <button
              key={item.name}
              type="button"
              onMouseEnter={() => setActiveName(item.name)}
              onClick={() => setActiveName(item.name)}
              style={{ transitionDelay: `${180 + idx * 45}ms` }}
              className={`${styles.secondaryCell} ${isActive ? styles.activeCell : ""}`}
              aria-label={item.name}
            >
              <span className={styles.secondaryIcon} aria-hidden="true">
                {item.icon}
              </span>
              <span className={styles.cellLabel}>{item.name}</span>
            </button>
          );
        })}
      </div>

      {/* Row 3: 8 Integrations Cells */}
      <div className={styles.integrationsGrid}>
        {INTEGRATIONS_TECH.map((item, idx) => {
          const isActive = activeName === item.name;
          return (
            <button
              key={item.name}
              type="button"
              onMouseEnter={() => setActiveName(item.name)}
              onClick={() => setActiveName(item.name)}
              style={{ transitionDelay: `${420 + idx * 40}ms` }}
              className={`${styles.secondaryCell} ${isActive ? styles.activeCell : ""}`}
              aria-label={item.name}
            >
              <span className={styles.secondaryIcon} aria-hidden="true">
                {item.icon}
              </span>
              <span className={styles.cellLabel}>{item.name}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
};
