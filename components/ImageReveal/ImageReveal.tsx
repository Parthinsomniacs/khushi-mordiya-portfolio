"use client";

import React from "react";
import styles from "./ImageReveal.module.css";

export type ImageRevealProps = {
  /** Whether it is shown. */
  show: boolean;
  /** The picture. It should fill the frame. */
  children: React.ReactNode;
  /** Milliseconds for the wipe. */
  duration?: number;
  /** Milliseconds to cover it again. Keep it under the wipe. */
  exitDuration?: number;
  /** The curve of the wipe, as CSS. */
  easing?: string;
  /** The size the picture starts at, where 1 is its own size. */
  zoom?: number;
  /** The edge the opening starts from. */
  edge?: "bottom" | "top" | "left" | "right";
  /** Give the frame its size here. */
  className?: string;
};

const SHUT: Record<NonNullable<ImageRevealProps["edge"]>, string> = {
  bottom: "inset(100% 0 0 0)",
  top: "inset(0 0 100% 0)",
  left: "inset(0 100% 0 0)",
  right: "inset(0 0 0 100%)",
};

export const ImageReveal: React.FC<ImageRevealProps> = ({
  show,
  children,
  duration = 1400,
  exitDuration = 600,
  easing = "cubic-bezier(0.16, 1, 0.3, 1)",
  zoom = 1.25,
  edge = "bottom",
  className = "",
}) => {
  return (
    <div
      data-state={show ? "open" : "closed"}
      className={`${styles.reveal} ${className}`.trim()}
      style={
        {
          "--in": `${duration}ms`,
          "--settle": `${Math.round(duration * 1.3)}ms`,
          "--out": `${exitDuration}ms`,
          "--ease": easing,
          "--zoom": String(zoom),
          "--shut": SHUT[edge],
        } as React.CSSProperties
      }
    >
      <div className={styles.inner}>{children}</div>
    </div>
  );
};
