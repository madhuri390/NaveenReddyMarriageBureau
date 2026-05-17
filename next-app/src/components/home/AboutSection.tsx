import Image from 'next/image';
import styles from './AboutSection.module.css';

export function AboutSection() {
  return (
    <section className={styles.section}>
      <div className="sec-hd">
        <div className="sec-tag">Our Legacy</div>
        <h2 className="sec-title">Making Happy Marriages Since 2000</h2>
      </div>
      <div className={styles.wrap}>
        <div className={styles.text}>
          <p>Naveen Reddy Marriage Bureau was established in 2000 in Hyderabad, Telangana, with a single sacred mission — to facilitate blessed unions within the Reddy community with honour, trust and absolute privacy.</p>
          <p>For over two decades, we have been the most trusted name in Reddy matrimony. Our personalised, high-touch approach to matchmaking sets us apart from digital platforms.</p>
          <p>Every profile is personally verified. Every match is made with care. Every union we facilitate carries our name and honour.</p>
          <p><strong style={{ color: 'var(--crimson)' }}>One Network, Four Branches:</strong> All profiles registered at any branch — Somajiguda, Kothapet, Warangal or Karimnagar — are accessible through every branch.</p>
        </div>
        <div className={styles.ornament}>
          <div className={styles.circle}>
            <Image src="/assets/Logo-transparent.webp" alt="NRMB" width={150} height={150} style={{ borderRadius: '50%' }} />
          </div>
        </div>
      </div>
    </section>
  );
}
