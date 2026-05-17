'use client';
import { useEffect, useRef } from 'react';
import styles from './FeaturesSection.module.css';

const FEATURES = [
  {
    title: 'Complete Privacy',
    text: 'Contact details never shared without mutual interest and bureau approval.',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill="rgba(123,31,46,0.12)" stroke="#7B1F2E" strokeWidth="1.5" strokeLinejoin="round"/><path d="M9 12l2 2 4-4" stroke="#B8892A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
    ),
  },
  {
    title: '100% Verified',
    text: 'Every profile is personally screened by our bureau team before going live.',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><polygon points="12 2 14.4 7.8 20.5 8.5 16 12.8 17.2 19 12 15.9 6.8 19 8 12.8 3.5 8.5 9.6 7.8 12 2" fill="rgba(184,137,42,0.14)" stroke="#B8892A" strokeWidth="1.4" strokeLinejoin="round"/><path d="M9.5 12l2 2 4-4" stroke="#7B1F2E" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></svg>
    ),
  },
  {
    title: 'Community Exclusive',
    text: 'Exclusively for the Reddy community, ensuring cultural and traditional compatibility.',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" fill="rgba(123,31,46,0.1)" stroke="#7B1F2E" strokeWidth="1.5" strokeLinejoin="round"/><rect x="9" y="14" width="6" height="8" rx="0.5" fill="rgba(184,137,42,0.18)" stroke="#B8892A" strokeWidth="1.3"/></svg>
    ),
  },
  {
    title: 'Family Conversation',
    text: 'Once contact is approved, families connect through our secure bureau channel.',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" fill="rgba(123,31,46,0.1)" stroke="#7B1F2E" strokeWidth="1.5" strokeLinejoin="round"/><line x1="8" y1="9" x2="16" y2="9" stroke="#B8892A" strokeWidth="1.6" strokeLinecap="round"/><line x1="8" y1="12.5" x2="13" y2="12.5" stroke="#B8892A" strokeWidth="1.6" strokeLinecap="round"/></svg>
    ),
  },
  {
    title: 'NRI Profiles',
    text: 'Extensive database of NRI Reddy profiles from USA, UK, Canada, Australia and UAE.',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" fill="rgba(123,31,46,0.08)" stroke="#7B1F2E" strokeWidth="1.5"/><ellipse cx="12" cy="12" rx="3.5" ry="9" fill="rgba(184,137,42,0.12)" stroke="#B8892A" strokeWidth="1.3"/><line x1="3" y1="12" x2="21" y2="12" stroke="#7B1F2E" strokeWidth="1.3"/><line x1="3" y1="8" x2="21" y2="8" stroke="#B8892A" strokeWidth="0.9" strokeDasharray="2 3"/><line x1="3" y1="16" x2="21" y2="16" stroke="#B8892A" strokeWidth="0.9" strokeDasharray="2 3"/></svg>
    ),
  },
  {
    title: 'Personal Service',
    text: 'Dedicated relationship managers guide you through every step of your journey.',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="rgba(184,137,42,0.15)" stroke="#B8892A" strokeWidth="1.5" strokeLinejoin="round"/><polygon points="12 5.5 14.2 10 19 10.6 15.5 14 16.4 18.8 12 16.4 7.6 18.8 8.5 14 5 10.6 9.8 10 12 5.5" fill="rgba(123,31,46,0.1)"/></svg>
    ),
  },
];

export function FeaturesSection() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cards = gridRef.current?.querySelectorAll(`.${styles.outer}`);
    if (!cards) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add(styles.inView); obs.unobserve(e.target); } });
    }, { threshold: 0.12 });
    cards.forEach((c) => obs.observe(c));
    return () => obs.disconnect();
  }, []);

  return (
    <section className={styles.section}>
      <div className="sec-hd">
        <div className="orn-divider"><span>✦ &nbsp; &nbsp; ✦</span></div>
        <div className="sec-tag">Why Families Trust Us</div>
        <h2 className="sec-title">A Legacy of Honour Since 2000</h2>
        <div className="sec-sub">Serving the Reddy community with privacy, dignity and dedication</div>
      </div>
      <div className={styles.grid} ref={gridRef}>
        {FEATURES.map((f) => (
          <div key={f.title} className={styles.outer}>
            <div className={styles.card}>
              <div className={styles.iconWrap}>{f.icon}</div>
              <div className={styles.title}>{f.title}</div>
              <div className={styles.text}>{f.text}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
