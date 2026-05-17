import { SiteFooter } from '@/components/layout/SiteFooter';
import styles from '../privacy/privacy.module.css';

export const metadata = { title: 'Terms & Conditions | Reddy Elite Matrimony' };

export default function TermsPage() {
  return (
    <div className={styles.page}>
      <div className="signup-hero">
        <div className="sh-text">
          <div className="sh-title">Terms &amp; Conditions</div>
          <div className="sh-bc">Home | Terms</div>
        </div>
      </div>
      <div className={styles.content}>
        <div className={styles.doc}>
          <p className={styles.updated}>Last updated: January 2024</p>

          <h2>1. Eligibility</h2>
          <p>Membership is exclusively for individuals of the Reddy community practicing Hindu religion. Minimum age is 18 years for female and 21 years for male applicants. All information provided must be accurate and truthful.</p>

          <h2>2. Registration &amp; Fees</h2>
          <p>Registration fees are non-refundable once a profile is created and approved. Annual membership must be renewed to maintain an active profile. A post-engagement fee is applicable when a match is confirmed through the bureau.</p>

          <h2>3. Profile Accuracy</h2>
          <p>Members are responsible for providing accurate and current information. Misrepresentation of personal details, qualifications, or family information will result in immediate cancellation without refund. The bureau reserves the right to verify any information provided.</p>

          <h2>4. Contact Disclosure</h2>
          <p>Contact details are shared only after mutual interest is confirmed and bureau approval is given. Members must not solicit contact information through any other means. Direct contact without bureau mediation is discouraged during the initial stages.</p>

          <h2>5. Photographs</h2>
          <p>Uploading photographs of other individuals without their consent is strictly prohibited. Photographs must be recent and clearly show the member&apos;s face. The bureau may remove inappropriate photographs at its discretion.</p>

          <h2>6. Code of Conduct</h2>
          <p>Members must treat all interactions with respect and dignity. Harassment, inappropriate communication, or misuse of the platform will result in immediate account termination. The bureau promotes respectful matrimonial connections within the community.</p>

          <h2>7. Bureau&apos;s Role</h2>
          <p>The bureau acts as a facilitator for matrimonial connections. We do not guarantee any specific matches or outcomes. Final decisions regarding marriage rest entirely with the families involved. The bureau does not take responsibility for any disputes arising post-match.</p>

          <h2>8. Termination</h2>
          <p>The bureau reserves the right to terminate any membership for violation of these terms. Members may request account deletion by contacting us in writing.</p>

          <h2>9. Governing Law</h2>
          <p>These terms are governed by the laws of India. Any disputes will be subject to the jurisdiction of courts in Hyderabad, Telangana.</p>

          <h2>10. Contact</h2>
          <p>For any queries regarding these terms, contact us at <a href="mailto:naveenreddy0033@yahoo.com">naveenreddy0033@yahoo.com</a>.</p>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
}
