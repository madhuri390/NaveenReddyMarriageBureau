import Link from 'next/link';
import { SiteFooter } from '@/components/layout/SiteFooter';
import styles from './membership.module.css';

export const metadata = { title: 'Membership | Reddy Elite Matrimony' };

const TIERS = [
  {
    icon: '👑',
    tier: 'VIP',
    price: '₹15,000',
    period: 'per year',
    features: [
      'Full profile visibility',
      'Browse verified profiles',
      'Express interest',
      'Bureau matchmaking',
      'Post-engagement: ₹1,50,000/person',
    ],
    featured: false,
  },
  {
    icon: '💎',
    tier: 'VVIP',
    price: '₹30,000',
    period: 'per year',
    features: [
      'All Elite benefits',
      'White-glove service',
      'Background verification',
      'Assisted shortlisting',
      'Post-engagement: ₹10,00,000/person',
    ],
    featured: true,
  },
  {
    icon: '🔱',
    tier: 'ELITE',
    price: '₹1,00,000',
    period: 'per year',
    features: [
      'All VIP benefits',
      'Priority search results',
      'Dedicated manager',
      'NRI profile access',
      'Post-engagement: ₹3,00,000/person',
    ],
    featured: false,
  },
];

export default function MembershipPage() {
  return (
    <div className={styles.page}>
      <div className="signup-hero">
        <div className="sh-text">
          <h1 className="sh-title">Membership Plans</h1>
          <div className="sh-bc">Home | Membership</div>
        </div>
      </div>

      <div className="sec-hd">
        <div className="sec-tag">Choose Your Plan</div>
        <h2 className="sec-title">Invest in Your Future</h2>
        <div className="sec-sub">Select the membership that reflects your aspirations</div>
      </div>

      <div className={styles.memCards}>
        {TIERS.map(({ icon, tier, price, period, features, featured }) => (
          <div key={tier} className={`${styles.shineWrap} ${featured ? styles.featured : ''}`}>
            <div className={styles.memCard}>
              <div className={styles.memIcon}>{icon}</div>
              <div className={styles.memTier}>{tier}</div>
              <div className={styles.memPrice}>{price}</div>
              <div className={styles.memPeriod}>{period}</div>
              <div className={styles.memFeats}>
                {features.map((f, i) => (
                  <span key={f}>
                    <span className={styles.memCheck}>✓</span> {f}
                    {i < features.length - 1 && <br />}
                  </span>
                ))}
              </div>
              <Link
                href="/signup"
                className="btn-prim"
                style={
                  featured
                    ? { background: 'linear-gradient(135deg,var(--gold),var(--primary))', color: '#fff' }
                    : undefined
                }
                aria-label={`Join ${tier === 'ELITE' ? 'Elite' : tier}`}
              >
                Join {tier === 'ELITE' ? 'Elite' : tier}
              </Link>
            </div>
          </div>
        ))}
      </div>

      <SiteFooter />
    </div>
  );
}
