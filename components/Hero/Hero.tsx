"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import DotField from "@/components/DotField/DotField";
import { LineReveal } from "@/components/LineReveal/LineReveal";
import styles from "./Hero.module.css";

const ROLES = [
  "CRM Integrator",
  "Full-Stack Dev",
  "Automation Builder",
  "Web Developer",
];

export const Hero: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const [hovering, setHovering] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setMounted(true));
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 3800);
    return () => {
      cancelAnimationFrame(raf);
      clearInterval(interval);
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = heroRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
    if (!hovering) setHovering(true);
  };

  const handlePointerLeave = () => {
    setHovering(false);
  };

  return (
    <section
      ref={heroRef}
      id="home"
      className={`${styles.hero} ${hovering ? styles.heroHover : ""}`}
      aria-label="Hero"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {/* Interactive WebGL2 DotField Layer */}
      <div className={styles.dotLayer} aria-hidden="true">
        <DotField
          gradientFrom="#080808"
          gradientTo="#6f8f9c"
          glowColor="#d95d39"
          dotRadius={1.3}
          dotSpacing={18}
          cursorRadius={240}
          bulgeStrength={0.55}
          glowRadius={160}
          glowIntensity={0.85}
          baseOpacity={0.28}
          opacity={0.75}
          lightMode
        />
      </div>

      {/* Circular Cursor-Hover Reveal Layer with Centered khushi-color.png */}
      <div className={styles.revealLayer} aria-hidden="true">
        <div className={styles.revealImageWrap}>
          <Image
            src="/hero/khushi-color.png"
            alt=""
            width={800}
            height={800}
            priority
            className={styles.revealImage}
          />
        </div>
      </div>

      {/* Cursor Center Dot + Subtle Swiss Ring */}
      <div className={styles.cursorDot} aria-hidden="true" />
      <div className={styles.cursorRing} aria-hidden="true" />

      {/* Subtle Interactive Hint */}
      <div className={styles.interactHint} aria-hidden="true">
        <span className={styles.interactDot} />
        <span>Move cursor to reveal &amp; curl</span>
      </div>
      <div className={styles.topBlock}>
        <div className={styles.badge}>
          <span className={styles.badgeDot} aria-hidden="true" />
          <span className={styles.roleViewport}>
            <span key={roleIndex} className={styles.roleText}>
              {ROLES[roleIndex]}
            </span>
          </span>
        </div>

        <LineReveal
          as="h1"
          lines={["KHUSHI", "MORADIYA"]}
          show={mounted}
          className={styles.headline}
        />
      </div>

      <div className={styles.bottomGrid}>
        <p className={styles.subheadline}>
          I build web apps and <em className={styles.italicAccent}>connect them</em> to
          <br />
          any CRM.
        </p>

        <div className={styles.support}>
          <LineReveal
            as="p"
            show={mounted}
            stagger={60}
            className={styles.copy}
            lines={[
              "Full-stack web developer with 2.5+ years of experience",
              "building web applications and integrating them with CRMs,",
              "lead platforms, messaging, automation and payments.",
              "Currently building a live CMS portal with Next.js,",
              "React.js, Node.js and MongoDB.",
            ]}
          />
          <Link href="#work" className={styles.cta}>
            View work <span aria-hidden="true">↘</span>
          </Link>
        </div>
      </div>
    </section>
  );
};
