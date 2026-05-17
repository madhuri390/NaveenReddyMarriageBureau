'use client';
import { useEffect, useRef, useState } from 'react';
import styles from './StatsBar.module.css';

const STATS = [
  { n: 5000, suffix: '+', label: 'Happy Marriages' },
  { n: 25, suffix: '+', label: 'Years of Trust' },
  { n: 50000, suffix: '+', label: 'Members' },
  { n: 4, suffix: '', label: 'Branch Offices' },
  { n: 100, suffix: '%', label: 'Privacy Assured' },
];

function useCountUp(target: number, active: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start = 0;
    const step = Math.ceil(target / 60);
    const id = setInterval(() => {
      start = Math.min(start + step, target);
      setCount(start);
      if (start >= target) clearInterval(id);
    }, 16);
    return () => clearInterval(id);
  }, [active, target]);
  return count;
}

function StatItem({ n, suffix, label, delay }: { n: number; suffix: string; label: string; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const count = useCountUp(n, active);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setActive(true); obs.disconnect(); } }, { threshold: 0.4 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className={styles.item} style={{ transitionDelay: `${delay}ms` }}>
      <div className={styles.num}>
        {n >= 1000 ? `${Math.round(count / 1000)}k` : count}{suffix}
      </div>
      <div className={styles.label}>{label}</div>
    </div>
  );
}

export function StatsBar() {
  return (
    <div className={styles.bar}>
      {STATS.map((s, i) => (
        <StatItem key={s.label} {...s} delay={i * 80} />
      ))}
    </div>
  );
}
