"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import styles from "./Hero.module.css";

export function HeroDesktop() {
  const [firstLoad, setFirstLoad] = useState(false);

  useEffect(() => {
    const visited = sessionStorage.getItem("hero-visited");
    if (!visited) {
      setFirstLoad(true);
      sessionStorage.setItem("hero-visited", "1");
    }
  }, []);

  return (
    <section className={styles.hero}>
      <div className={styles.heroBg} />
      <div
        className={`${styles.heroContent} ${firstLoad ? "hero-first-load" : ""}`}
      >
        <div className="hero-tag">Exclusively Reddy Community · Est. 2000</div>
        <h1 className="hero-brand">
          Naveen Reddy
          <br />
          Marriage Bureau
        </h1>
        <p className="hero-h1">Where Sacred Traditions Meet Timeless Love</p>
        <p className="hero-h2">
          Hyderabad · Warangal · Karimnagar · and across India
        </p>
        <div className="hero-btns">
          <div className="hero-cta-wrap">
            <Link
              href="/signup"
              className="hero-cta primary"
              aria-label="Begin Your Journey"
            >
              Begin Your Journey
            </Link>
          </div>
        </div>
        <div className={`hero-trust ${styles.trustRow}`}>
          <div className={styles.trustPill}>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            Verified Profiles
          </div>
          <div className={styles.trustPill}>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0110 0v4" />
            </svg>
            100% Confidential
          </div>
          <div className={styles.trustPill}>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
            Est. 2000
          </div>
        </div>
      </div>
      <div className={styles.scrollHint}>
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="rgba(212,175,55,0.7)"
          strokeWidth="2"
        >
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </div>
    </section>
  );
}
