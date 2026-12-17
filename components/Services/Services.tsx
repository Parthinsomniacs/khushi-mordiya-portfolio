"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { LineReveal } from "@/components/LineReveal/LineReveal";
import styles from "./Services.module.css";

const SERVICES = [
  {
    num: "01",
    title: "Full-stack web apps",
    stack: "Next.js, React.js, Node.js, MongoDB",
    focus: "End-to-end front end, back end & database architecture",
    descriptionLines: [
      "Next.js and React.js front ends with",
      "Node.js and PHP back ends, backed by",
      "MongoDB and MySQL — built end to end.",
    ],
    image: "/still-life-graphic-design-office.jpg",
  },
  {
    num: "02",
    title: "CRM & lead automation",
    stack: "Salesforce, HubSpot, Zapier, Webhooks",
    focus: "Microsite lead capture, API sync & UTM attribution",
    descriptionLines: [
      "Lead capture from microsites synced to",
      "Salesforce, HubSpot, Sell.Do and more via",
      "APIs, webhooks and Zapier — with UTM tracking.",
    ],
    image: "/crm.jpg",
  },
  {
    num: "03",
    title: "Chatbots & payments",
    stack: "WhatsApp, AI Chatbot, Razorpay",
    focus: "Automated messaging, OTP flows & payment gateways",
    descriptionLines: [
      "AI chatbot integration, WhatsApp and",
      "OTP messaging, and Razorpay payment",
      "gateway built into web applications.",
    ],
    image: "/payment-chatbot.jpg",
  },
];

export const Services: React.FC = () => {
  const [active, setActive] = useState(0);
  const [revealOpen, setRevealOpen] = useState(false);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.index);
            if (!Number.isNaN(idx)) setActive(idx);
          }
        });
      },
      { rootMargin: "-40% 0px -40% 0px", threshold: 0 }
    );

    itemRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    setRevealOpen(false);
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => setRevealOpen(true));
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [active]);

  const current = SERVICES[active];

  return (
    <section id="service" className={styles.section} aria-label="Services">
      {/* Left 50%: Sticky Editorial Pane */}
      <div className={styles.leftPane}>
        <div className={styles.topMeta}>
          <div className={styles.eyebrowRow}>
            <span className={styles.orangeDot} aria-hidden="true" />
            <span className={styles.eyebrowText}>What I do</span>
          </div>

          <div className={styles.counterLabel}>{current.num} / 03</div>
        </div>

        <div className={styles.bottomContent}>
          <LineReveal
            key={`title-${active}`}
            as="h2"
            show={revealOpen}
            className={styles.title}
            lines={[current.title]}
          />

          <div className={styles.specTable}>
            <div className={styles.specRow}>
              <LineReveal
                key={`stack-lbl-${active}`}
                as="div"
                show={revealOpen}
                className={styles.specLabel}
                lines={["Stack"]}
              />
              <LineReveal
                key={`stack-${active}`}
                as="div"
                show={revealOpen}
                className={styles.specValue}
                lines={[current.stack]}
              />
            </div>
            <div className={styles.specRow}>
              <LineReveal
                key={`focus-lbl-${active}`}
                as="div"
                show={revealOpen}
                className={styles.specLabel}
                lines={["You get"]}
              />
              <LineReveal
                key={`focus-${active}`}
                as="div"
                show={revealOpen}
                className={styles.specValue}
                lines={[current.focus]}
              />
            </div>
          </div>

          <LineReveal
            key={`desc-${active}`}
            as="p"
            show={revealOpen}
            stagger={75}
            className={styles.description}
            lines={current.descriptionLines}
          />
        </div>
      </div>

      {/* Right 50%: Vertically Scrolling Image Stack */}
      <div className={styles.rightPane}>
        {SERVICES.map((s, idx) => (
          <div
            key={s.num}
            ref={(el) => {
              itemRefs.current[idx] = el;
            }}
            data-index={idx}
            className={styles.imageCard}
          >
            <Image
              src={s.image}
              alt={s.title}
              width={818}
              height={1227}
              className={styles.paneImage}
            />
          </div>
        ))}
      </div>
    </section>
  );
};
