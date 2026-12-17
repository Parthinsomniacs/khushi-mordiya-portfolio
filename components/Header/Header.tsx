"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./Header.module.css";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Service", href: "#service" },
  { label: "Stack", href: "#stack" },
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const Header: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        {/* Column 1: Logo */}
        <div className={styles.brandCol}>
          <Link href="/" className={styles.brand} aria-label="Home">
            <Image
              src="/logo.webp"
              alt="Logo"
              width={180}
              height={48}
              priority
              className={styles.logoImage}
            />
          </Link>
        </div>

        {/* Columns 2–6: Grid-aligned Swiss Navigation */}
        {NAV_LINKS.map((item) => (
          <div key={item.label} className={styles.navCol}>
            <Link href={item.href} className={styles.navLink}>
              <span className={styles.tick} aria-hidden="true" />
              {item.label}
            </Link>
          </div>
        ))}

        {/* Mobile: Compact Menu Trigger */}
        <button
          type="button"
          className={styles.menuButton}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </div>

      {/* Thin architectural bottom hairline */}
      <div className={styles.hairline} aria-hidden="true" />

      {/* Mobile Minimalist Menu */}
      {menuOpen && (
        <nav id="mobile-nav" className={styles.mobileNav} aria-label="Mobile Navigation">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={styles.mobileLink}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
};
