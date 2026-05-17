'use client';
import { useStore } from '@/store/useStore';
import { SiteFooter } from '@/components/layout/SiteFooter';
import styles from './contact.module.css';

export default function ContactPage() {
  const { showToast } = useStore();

  return (
    <div className={styles.page}>
      <div className="signup-hero">
        <div className="sh-text">
          <h1 className="sh-title">Contact Us</h1>
          <div className="sh-bc">Home | Contact</div>
        </div>
      </div>

      <div className={styles.content}>
        <div className="sec-hd">
          <div className="sec-tag">Get in Touch</div>
          <h2 className="sec-title">We Are Here for You</h2>
        </div>

        <div className={styles.grid}>
          <div
            className={styles.infoCard}
            style={{ cursor: 'pointer' }}
            onClick={() => window.open('https://maps.app.goo.gl/GBsdFySAJ2pNANFw9?g_st=iw', '_blank')}
          >
            <div className={styles.infoIcon}>📍</div>
            <div className={styles.infoTitle}>Head Office</div>
            <div className={styles.infoVal}>
              G-6 Amruthaville, Opp. Yashoda Hospital,<br />Somajiguda, Hyderabad — 500 082
            </div>
            <div className={styles.tapLink}>Tap to open maps →</div>
          </div>

          <div className={styles.infoCard}>
            <div className={styles.infoIcon}>📞</div>
            <div className={styles.infoTitle}>Phone &amp; Mobile</div>
            <a href="tel:+917207999985" className={styles.infoVal}>+91 72079 99985</a>
            <a href="tel:+919848221166" className={styles.infoVal}>+91 98482 21166</a>
          </div>

          <div
            className={styles.infoCard}
            style={{ cursor: 'pointer' }}
            onClick={() => { window.location.href = 'mailto:naveenreddy0033@yahoo.com'; }}
          >
            <div className={styles.infoIcon}>✉</div>
            <div className={styles.infoTitle}>Email</div>
            <div className={styles.infoVal}>naveenreddy0033@yahoo.com</div>
          </div>

          <a className={styles.infoCard} href="/branches" style={{ cursor: 'pointer', textDecoration: 'none' }}>
            <div className={styles.infoIcon}>🗺</div>
            <div className={styles.infoTitle}>All Branch Offices</div>
            <div className={styles.infoVal} style={{ color: 'var(--crimson)', fontWeight: 500 }}>
              Somajiguda · Kothapet<br />Warangal · Karimnagar
            </div>
            <div className={styles.tapLink}>Tap to view maps →</div>
          </a>

          <div className={styles.infoCard}>
            <div className={styles.infoIcon}>🕐</div>
            <div className={styles.infoTitle}>Working Hours</div>
            <div className={styles.infoVal}>
              Mon–Sun: 10:00 AM – 6:30 PM<br />
              <em style={{ color: 'var(--gold2)' }}>Tuesday: Weekly Off</em>
            </div>
          </div>

          <div className={styles.infoCard}>
            <div className={styles.infoIcon}>👤</div>
            <div className={styles.infoTitle}>Head of Bureau</div>
            <div className={styles.infoVal}>Mr. Naveen Reddy Ravula</div>
          </div>
        </div>

        <div className={styles.formSec}>
          <div className={styles.formSecTitle}><span>💬</span> Send a Message</div>
          <div className="g2">
            <div className="ff">
              <label>Your Name</label>
              <input type="text" placeholder="Full name" />
            </div>
            <div className="ff">
              <label>Mobile / Email</label>
              <input type="text" placeholder="Contact details" />
            </div>
          </div>
          <div className="ff">
            <label>Message</label>
            <textarea rows={4} placeholder="Your query or message…" style={{ resize: 'vertical', fontFamily: 'var(--font-eb), serif', fontSize: '1rem', padding: '0.75rem', border: '1.5px solid rgba(184,137,42,0.25)', borderRadius: '10px', width: '100%', background: '#fffdf7', color: 'var(--text)', lineHeight: '1.6' }} />
          </div>
          <button
            className="btn-prim"
            style={{ width: 'auto', padding: '0.85rem 2.5rem' }}
            onClick={() => showToast('Your message has been sent. We will respond shortly.')}
          >
            Send Message
          </button>
        </div>
      </div>

      <SiteFooter />
    </div>
  );
}
