import Image from 'next/image';
import { SiteFooter } from '@/components/layout/SiteFooter';
import styles from './about.module.css';

export const metadata = { title: 'About Us | Reddy Elite Matrimony' };

export default function AboutPage() {
  return (
    <div className={styles.page}>
      <div className="signup-hero">
        <div className="sh-text">
          <h1 className="sh-title">About Us</h1>
          <div className="sh-bc">Home | About</div>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.intro}>
          <div className={styles.introText}>
            <div className={styles.atTitle}>Our Story</div>
            <h2 className={styles.atH}>Making Happy Marriages Since 2000</h2>
            <p className={styles.para}>
              Naveen Reddy Marriage Bureau was established in 2000 in Hyderabad, Telangana, with a single sacred mission — to facilitate blessed unions within the Reddy community with honour, trust and absolute privacy.
            </p>
            <p className={styles.para}>
              For over two decades, we have been the most trusted name in Reddy matrimony. Our personalised, high-touch approach to matchmaking sets us apart from digital platforms.
            </p>
            <p className={styles.para}>
              Every profile is personally verified. Every match is made with care. Every union we facilitate carries our name and honour.
            </p>
            <p className={styles.para}>
              <strong style={{ color: 'var(--crimson)' }}>One Network, Four Branches:</strong> All profiles registered at any branch — Somajiguda, Kothapet, Warangal or Karimnagar — are accessible through every branch. You can visit any office closest to you, regardless of where your profile was registered. Our entire member database is unified throughout Telangana.
            </p>
          </div>
          <div className={styles.aboutOrnament}>
            <div className={styles.ornCircle}>
              <Image src="/assets/Logo-transparent.webp" alt="NRMB" width={150} height={150} className={styles.ornImg} />
            </div>
          </div>
        </div>

        <div className={styles.stats}>
          {[
            { num: '5,000+', lbl: 'Happy Couples' },
            { num: '15+', lbl: 'Years Experience' },
            { num: '3', lbl: 'Branch Offices' },
            { num: '100%', lbl: 'Verified Profiles' },
          ].map(({ num, lbl }) => (
            <div key={lbl} className={styles.statCard}>
              <div className={styles.statNum}>{num}</div>
              <div className={styles.statLbl}>{lbl}</div>
            </div>
          ))}
        </div>

        <div className={styles.values}>
          <div className="sec-hd">
            <div className="sec-tag">Our Values</div>
            <h2 className="sec-title">What We Stand For</h2>
          </div>
          <div className={styles.valueGrid}>
            {[
              { icon: '🔐', title: 'Privacy First', text: 'Contact details shared only after mutual interest and bureau approval.' },
              { icon: '✓', title: 'Verified Profiles', text: 'Every member is manually reviewed and verified by our team.' },
              { icon: '💎', title: 'Premium Service', text: 'Dedicated matchmakers who understand your family and expectations.' },
              { icon: '🕉', title: 'Community Values', text: 'Deep respect for Reddy traditions while embracing modern compatibility.' },
            ].map(({ icon, title, text }) => (
              <div key={title} className={styles.valueCard}>
                <div className={styles.valueIcon}>{icon}</div>
                <div className={styles.valueTitle}>{title}</div>
                <div className={styles.valueTxt}>{text}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <SiteFooter />
    </div>
  );
}
