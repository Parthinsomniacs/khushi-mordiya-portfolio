"use client";

import React, { useEffect, useRef } from "react";
import styles from "./About.module.css";

export const About: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    let rafId = 0;

    const updateProgress = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const travel = Math.max(1, el.offsetHeight - vh);
      // Stays sticky from rect.top === 0 until rect.top === -travel
      const raw = rect.top <= 0 ? -rect.top / travel : 0;
      const progress = Math.min(1, Math.max(0, raw));
      el.style.setProperty("--p", progress.toFixed(4));
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={trackRef} id="about" className={styles.aboutTrack}>
      <section className={styles.about} aria-label="About Us">
      {/* Subtle 8-column architectural grid lines for dark background */}
      <div className={styles.gridLines} aria-hidden="true">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className={styles.gridCol} />
        ))}
      </div>

      {/* Top-left micro-label */}
      <div className={styles.topRow}>
        <span className={styles.metaLabel}>( 23&apos; &ndash; present )</span>
      </div>

      {/* Center composition: Scroll-scaled Video + Left/Right Scroll-linked Title */}
      <div className={styles.centerStage}>
        <div className={styles.videoFrame}>
          <video
            className={styles.centerVideo}
            autoPlay
            loop
            muted
            playsInline
            src="/Abstract_nodes_connecting_to_CRM_26dcdc7f.mp4"
          />
        </div>

        <h2 className={styles.title}>
          <span className={styles.titleLeft}>I connect the web</span>
          <span className={styles.titleRight}>
            to the <em className={styles.italicAccent}>CRM.</em>
          </span>
        </h2>
      </div>
      </section>
    </div>
  );
};
