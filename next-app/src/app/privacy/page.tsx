import { SiteFooter } from '@/components/layout/SiteFooter';
import styles from './privacy.module.css';

export const metadata = { title: 'Privacy Policy | Reddy Elite Matrimony' };

export default function PrivacyPage() {
  return (
    <div className={styles.page}>
      <div className="signup-hero">
        <div className="sh-text">
          <div className="sh-title">Privacy Policy</div>
          <div className="sh-bc">Home | Privacy</div>
        </div>
      </div>
      <div className={styles.content}>
        <div className={styles.doc}>
          <p className={styles.updated}>Last updated: January 2024</p>

          <h2>1. Information We Collect</h2>
          <p>We collect personal information you provide when registering: name, date of birth, contact details, educational qualifications, family information, and photographs. This information is used solely for matrimonial matchmaking within the Reddy community.</p>

          <h2>2. How We Use Your Information</h2>
          <p>Your profile information is used to match you with compatible profiles within our member database. Contact details (phone, email) are never shared with other members without your explicit consent and bureau approval after mutual interest is established.</p>

          <h2>3. Profile Visibility</h2>
          <p>Registered and approved members can view your profile details excluding contact information. Contact details are disclosed only after both parties express mutual interest and the bureau verifies the match is appropriate.</p>

          <h2>4. Data Security</h2>
          <p>We use industry-standard encryption and security measures to protect your personal data. All data is stored securely on Firebase (Google Cloud). We do not sell, rent, or share your personal data with third parties for marketing purposes.</p>

          <h2>5. Photographs</h2>
          <p>Profile photographs are visible to registered members only. We do not use your photographs for any marketing or promotional material without explicit written consent.</p>

          <h2>6. Data Retention</h2>
          <p>Your data is retained as long as you maintain an active membership. Upon written request, we can remove your profile from our database. Some data may be retained for legal compliance for a period of 3 years.</p>

          <h2>7. Cookies</h2>
          <p>We use essential cookies for authentication and session management. We do not use tracking or advertising cookies.</p>

          <h2>8. Your Rights</h2>
          <p>You have the right to access, correct, or delete your personal data. Contact us at <a href="mailto:naveenreddy0033@yahoo.com">naveenreddy0033@yahoo.com</a> to exercise these rights.</p>

          <h2>9. Contact</h2>
          <p>For privacy-related queries, contact us at <a href="mailto:naveenreddy0033@yahoo.com">naveenreddy0033@yahoo.com</a> or call <a href="tel:+919848012345">+91 98480 12345</a>.</p>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
}
