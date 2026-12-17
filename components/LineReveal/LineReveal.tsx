"use client";

import React, { useEffect, useRef, useState } from "react";
import styles from "./LineReveal.module.css";

export type LineRevealProps = {
  /** The headline or copy, one entry per line. */
  lines: string[];
  /** Optional controlled visibility. If omitted, reveals automatically on scroll into view. */
  show?: boolean;
  as?: "h1" | "h2" | "h3" | "p" | "div";
  /** Milliseconds each line takes to rise. */
  duration?: number;
  /** Milliseconds each line takes to leave. */
  exitDuration?: number;
  /** Milliseconds between one line setting off and the next. */
  stagger?: number;
  /** The curve of the rise, as CSS. */
  easing?: string;
  className?: string;
};

export const LineReveal: React.FC<LineRevealProps> = ({
  lines,
  show,
  as: Tag = "h2",
  duration = 1100,
  exitDuration = 500,
  stagger = 90,
  easing = "cubic-bezier(0.16, 1, 0.3, 1)",
  className = "",
}) => {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (show !== undefined) return;
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [show]);

  const isOpen = show !== undefined ? show : inView;

  return (
    <Tag
      ref={ref as React.RefObject<never>}
      className={className}
      style={
        {
          "--in": `${duration}ms`,
          "--out": `${exitDuration}ms`,
          "--ease": easing,
        } as React.CSSProperties
      }
    >
      {lines.map((line, i) => {
        const delay = isOpen
          ? i * stagger
          : (lines.length - 1 - i) * Math.min(stagger, 40);

        return (
          <span key={i} className={styles.mask}>
            <span
              data-state={isOpen ? "open" : "closed"}
              className={styles.line}
              style={{ transitionDelay: `${delay}ms` }}
            >
              {line}
              {i < lines.length - 1 ? " " : ""}
            </span>
          </span>
        );
      })}
    </Tag>
  );
};
