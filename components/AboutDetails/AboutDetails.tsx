"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { LineReveal } from "@/components/LineReveal/LineReveal";
import { ImageReveal } from "@/components/ImageReveal/ImageReveal";
import styles from "./AboutDetails.module.css";

const METRICS = [
  { value: "2.5+", label: "Years experience" },
  { value: "20+", label: "CRMs integrated" },
  { value: "3", label: "Companies" },
];

export const AboutDetails: React.FC = () => {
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
      className={`${styles.section} ${visible ? styles.visible : ""}`}
      aria-label="About Us Details"
    >
      {/* Top Row: Left Square Portrait + Right Editorial Bio */}
      <div className={styles.topGrid}>
        <div className={`${styles.portraitWrap} ${styles.revealItem}`}>
          <span className={styles.orangeDot} aria-hidden="true" />
          <ImageReveal show={visible} className={styles.portraitBox}>
            <Image
              src="/hero/khushi-color.png"
              alt="Khushi Moradiya"
              width={260}
              height={260}
              className={styles.portraitImage}
            />
          </ImageReveal>
        </div>

        <div className={styles.bioWrap}>
          <LineReveal
            as="p"
            show={visible}
            className={styles.bio}
            lines={[
              "I am a full-stack web developer with 2.5+ years of experience. Most",
              "of my work lives where marketing meets engineering: lead capture from",
              "microsites, CRM and lead-platform integration via APIs and webhooks,",
              "UTM tracking and workflow automation.",
            ]}
          />
        </div>
      </div>

      {/* Bottom Row: 3-Column Metrics */}
      <div className={styles.metrics}>
        {METRICS.map((m, idx) => (
          <div
            key={m.label}
            className={`${styles.metricItem} ${styles.revealItem} ${styles[`delay${idx + 2}`]}`}
          >
            <span className={styles.metricValue}>{m.value}</span>
            <span className={styles.metricLabel}>{m.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
};
