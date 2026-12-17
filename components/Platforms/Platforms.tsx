"use client";

import React, { useEffect, useRef, useState } from "react";
import { LineReveal } from "@/components/LineReveal/LineReveal";
import styles from "./Platforms.module.css";

interface PlatformItem {
  name: string;
  category: string;
  logoUrl?: string;
  monogram?: string;
}

const PLATFORMS: PlatformItem[] = [
  {
    name: "Salesforce",
    category: "Enterprise CRM",
    logoUrl: "/logos/salesforce.png",
  },
  {
    name: "Sell.Do",
    category: "Real Estate CRM",
    logoUrl: "/logos/sell-do.png",
  },
  {
    name: "Anarock",
    category: "PropTech & CRM",
    logoUrl: "/logos/anarock.png",
  },
  {
    name: "Zapier",
    category: "Workflow Automation",
    logoUrl: "/logos/zapier.svg",
  },
  {
    name: "Meta Lead Ads",
    category: "Lead Capture",
    logoUrl: "/logos/meta.svg",
  },
  {
    name: "Google Sheets",
    category: "Data & Sync",
    logoUrl: "/logos/sheets.png",
  },
  {
    name: "WhatsApp",
    category: "Messaging & OTP",
    logoUrl: "/logos/whatsapp.svg",
  },
  {
    name: "mFilterIt",
    category: "Ad Fraud & Attribution",
    logoUrl: "/logos/mfilterit.png",
  },
  {
    name: "MyGate",
    category: "Community & Lead Tech",
    logoUrl: "/logos/mygate.jpg",
  },
];

export const Platforms: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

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
      id="stack"
      className={`${styles.section} ${visible ? styles.visible : ""}`}
      aria-label="Platforms and brands I integrate"
    >
      <div className={styles.inner}>
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.eyebrowRow}>
            <span className={styles.orangeDot} aria-hidden="true" />
            <span className={styles.eyebrowText}>
              Platforms &amp; brands I integrate
            </span>
          </div>

          <LineReveal
            as="h2"
            show={visible}
            className={styles.headline}
            lines={[
              "Connected across CRMs,",
              "lead engines & payment rails.",
            ]}
          />
        </div>

        {/* 3x3 Architectural Grid of Platforms with Original Logos */}
        <div className={styles.grid}>
          {PLATFORMS.map((item, idx) => (
            <div
              key={item.name}
              className={styles.card}
              style={{ transitionDelay: `${0.08 + idx * 0.04}s` }}
            >
              <div className={styles.cardTop}>
                {item.logoUrl ? (
                  <img
                    src={item.logoUrl}
                    alt={`${item.name} logo`}
                    width={130}
                    height={44}
                    className={styles.brandLogo}
                    loading="lazy"
                  />
                ) : (
                  <span className={styles.monogram} aria-hidden="true">
                    {item.monogram}
                  </span>
                )}
                <span className={styles.category}>{item.category}</span>
              </div>
              <span className={styles.name}>{item.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
