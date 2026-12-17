"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import styles from "./FooterReveal.module.css";

export interface FooterRevealProps {
  revealHeight?: number;
  parallax?: number;
  wordmark?: string;
  speed?: number;
  influence?: number;
  radius?: number;
  children?: React.ReactNode;
}

function Spark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.spark}>
      <path d="M12 0c1.2 7 4 9.8 12 12-8 2.2-10.8 5-12 12-1.2-7-4-9.8-12-12 8-2.2 10.8-5 12-12Z" />
    </svg>
  );
}

export const FooterReveal: React.FC<FooterRevealProps> = ({
  revealHeight = 860,
  parallax = 70,
  wordmark = "KHUSHI MORADIYA",
  speed = 55,
  influence = 0.5,
  radius = 36,
  children,
}) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const pageRef = useRef<HTMLDivElement>(null);
  const footRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const shadeRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [room, setRoom] = useState(0);
  const [units, setUnits] = useState(3);
  const motionRef = useRef({ last: -1, speed: 0, dir: 1, x: 0 });

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const fit = () => {
      setRoom(window.innerHeight);
      const unit = trackRef.current?.firstElementChild as HTMLElement | null;
      if (unit && unit.offsetWidth > 0) {
        setUnits(Math.min(12, Math.ceil(el.offsetWidth / unit.offsetWidth) + 1));
      }
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    window.addEventListener("resize", fit);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", fit);
    };
  }, [wordmark]);

  useEffect(() => {
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    if (reduced) return;

    let rafId = 0;
    let lastTime = performance.now();

    const frame = (now: number) => {
      const delta = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const sheet = pageRef.current;
      const footEl = footRef.current;
      if (sheet && footEl && delta > 0) {
        const at = window.scrollY;
        const bottom = window.innerHeight;
        const m = motionRef.current;
        const raw = m.last < 0 ? 0 : (at - m.last) / delta;
        m.last = at;
        m.speed += (raw - m.speed) * Math.min(1, delta * 7);
        if (Math.abs(m.speed) > 24) m.dir = m.speed > 0 ? 1 : -1;

        const shown = Math.min(
          1,
          Math.max(0, (bottom - sheet.getBoundingClientRect().bottom) / Math.max(footEl.offsetHeight, 1))
        );
        const ease = 1 - (1 - shown) * (1 - shown);

        if (innerRef.current) {
          innerRef.current.style.transform = `translate3d(0, ${((1 - ease) * parallax).toFixed(2)}px, 0)`;
        }
        if (shadeRef.current) {
          shadeRef.current.style.opacity = ((1 - ease) * 0.55).toFixed(3);
        }

        const row = trackRef.current;
        const unit = row?.firstElementChild as HTMLElement | null;
        if (row && unit && unit.offsetWidth > 0) {
          const width = unit.offsetWidth;
          m.x += (m.dir * speed + m.speed * influence) * delta;
          m.x = ((m.x % width) + width) % width;
          row.style.transform = `translate3d(${(-m.x).toFixed(2)}px, 0, 0)`;
        }
      }

      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafId);
  }, [parallax, speed, influence]);

  const height = room ? Math.min(revealHeight, room) : revealHeight;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div ref={rootRef} id="contact" className={styles.root}>
      <div
        ref={pageRef}
        className={styles.page}
        style={{ borderRadius: `0 0 ${radius}px ${radius}px` }}
      >
        {children}
      </div>

      <footer
        ref={footRef}
        className={styles.footer}
        style={{ height, marginTop: -radius, paddingTop: radius }}
      >
        <div ref={innerRef} className={styles.inner}>
          <div className={styles.contentSlot}>
            {/* Top CTA */}
            <div className={styles.ctaBlock}>
              <h2 className={styles.ctaTitle}>
                Let&apos;s build something
                <br />
                that <em className={styles.ctaAccent}>works.</em>
              </h2>
              <a href="mailto:moradiyakhushi28@gmail.com" className={styles.ctaBtn}>
                Start a project <span aria-hidden="true">&#8599;</span>
              </a>
            </div>

            {/* 4 Columns */}
            <div className={styles.cols}>
              <div className={styles.col}>
                <div className={styles.brandName}>
                  Khushi<span className={styles.brandDot}>.</span>
                </div>
                <p className={styles.brandBio}>
                  Web Developer building web apps that connect to any CRM.
                </p>
                <span className={styles.brandMeta}>
                  2.5+ years &bull; 20+ CRMs integrated
                </span>
                <div className={styles.pills}>
                  <span className={styles.pill}>AVAILABLE FOR WORK</span>
                  <span className={styles.pill}>REMOTE / ON-SITE</span>
                </div>
              </div>

              <div className={styles.col}>
                <span className={styles.colTitle}>Explore</span>
                <Link href="#home" className={styles.colLink}>Home</Link>
                <Link href="#service" className={styles.colLink}>Services</Link>
                <Link href="#stack" className={styles.colLink}>Tech Stack</Link>
                <Link href="#work" className={styles.colLink}>Work</Link>
                <Link href="#experience" className={styles.colLink}>Experience</Link>
              </div>

              <div className={styles.col}>
                <span className={styles.colTitle}>What I do</span>
                <Link href="#service" className={styles.colLink}>CRM Integration</Link>
                <Link href="#service" className={styles.colLink}>Lead Automation</Link>
                <Link href="#service" className={styles.colLink}>Full-Stack Apps</Link>
                <Link href="#service" className={styles.colLink}>WhatsApp &amp; Payments</Link>
                <Link href="#about" className={styles.colLink}>About me</Link>
              </div>

              <div className={styles.col}>
                <span className={styles.colTitle}>Contact &amp; Support</span>
                <span className={styles.colLink}>Bhavnagar, Gujarat</span>
                <a href="mailto:moradiyakhushi28@gmail.com" className={styles.colLink}>
                  moradiyakhushi28@gmail.com
                </a>
              </div>
            </div>

            {/* Bottom Bar */}
            <div className={styles.bottomBar}>
              <span>&copy; 2026 Khushi Moradiya. All rights reserved.</span>
              <button type="button" onClick={scrollToTop} className={styles.backTop}>
                BACK TO TOP <span aria-hidden="true">&#8593;</span>
              </button>
            </div>
          </div>

          {/* Scrolling Wordmark */}
          {wordmark && (
            <div aria-hidden="true" className={styles.wordmarkWrap}>
              <div ref={trackRef} className={styles.wordmarkTrack}>
                {Array.from({ length: units }, (_, i) => (
                  <span key={i} className={styles.wordmarkUnit}>
                    <span>{wordmark}</span>
                    <Spark />
                    <span className={styles.wordmarkOutline}>{wordmark}</span>
                    <Spark />
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <div ref={shadeRef} aria-hidden="true" className={styles.shade} />
      </footer>
    </div>
  );
};
