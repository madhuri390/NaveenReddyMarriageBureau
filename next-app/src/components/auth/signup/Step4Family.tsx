'use client';
import { FormData } from './SignupForm';
import styles from './Step4Family.module.css';
import sharedStyles from './StepShared.module.css';

interface Props {
  data: FormData;
  update: (p: Partial<FormData>) => void;
  onNext: () => void;
  onBack: () => void;
}

const TIERS: { value: 'VIP' | 'ELITE' | 'VVIP'; label: string; price: string; desc: string }[] = [
  { value: 'VIP', label: 'VIP', price: '₹5,000', desc: 'Basic matching & verified profile' },
  { value: 'ELITE', label: 'Elite', price: '₹15,000', desc: 'Priority listing, contact sharing, counselling' },
  { value: 'VVIP', label: 'VVIP', price: '₹30,000', desc: 'Exclusive concierge, dedicated matchmaker' },
];

export function Step4Family({ data, update, onNext, onBack }: Props) {
  function validate() {
    return data.fatherName && data.motherName && data.tcAccepted;
  }

  return (
    <div>
      <div className="form-sec">
        <div className="form-sec-title"><span>👨‍👩‍👧</span> Family Details</div>
        <div className="g2">
          <div className="ff">
            <label>Father&apos;s Name *</label>
            <input type="text" value={data.fatherName} placeholder="Father's full name"
              onChange={e => update({ fatherName: e.target.value })} />
          </div>
          <div className="ff">
            <label>Mother&apos;s Name *</label>
            <input type="text" value={data.motherName} placeholder="Mother's full name"
              onChange={e => update({ motherName: e.target.value })} />
          </div>
          <div className="ff">
            <label>Siblings</label>
            <input type="text" value={data.siblings} placeholder="e.g. 1 brother, 2 sisters"
              onChange={e => update({ siblings: e.target.value })} />
          </div>
          <div className="ff">
            <label>Property / Assets</label>
            <input type="text" value={data.property} placeholder="e.g. Own house, agricultural land"
              onChange={e => update({ property: e.target.value })} />
          </div>
        </div>
      </div>

      <div className="form-sec">
        <div className="form-sec-title"><span>🌿</span> Lifestyle</div>
        <div className="g2">
          <div className="ff">
            <label>Diet</label>
            <select value={data.diet} onChange={e => update({ diet: e.target.value })}>
              <option>Vegetarian</option>
              <option>Non-Vegetarian</option>
              <option>Eggetarian</option>
              <option>Jain</option>
            </select>
          </div>
          <div className="ff">
            <label>Smoking</label>
            <select value={data.smoke} onChange={e => update({ smoke: e.target.value })}>
              <option>No</option>
              <option>Yes</option>
              <option>Occasionally</option>
            </select>
          </div>
          <div className="ff">
            <label>Drinking</label>
            <select value={data.drink} onChange={e => update({ drink: e.target.value })}>
              <option>No</option>
              <option>Yes</option>
              <option>Occasionally</option>
            </select>
          </div>
        </div>
        <div className="ff" style={{ marginTop: '0.8rem' }}>
          <label>About Yourself</label>
          <textarea
            value={data.bio}
            placeholder="Write a few lines about yourself, your family, interests…"
            rows={4}
            onChange={e => update({ bio: e.target.value })}
            style={{ resize: 'vertical', fontFamily: 'var(--font-eb), serif', fontSize: '1rem', padding: '0.75rem', border: '1.5px solid rgba(184,137,42,0.25)', borderRadius: '10px', width: '100%', background: '#fffdf7', color: 'var(--text)', lineHeight: '1.6' }}
          />
        </div>
      </div>

      <div className="form-sec">
        <div className="form-sec-title"><span>💎</span> Membership Plan</div>
        <div className={styles.tiers}>
          {TIERS.map(({ value, label, price, desc }) => (
            <button
              key={value}
              type="button"
              className={`${styles.tierCard} ${data.tier === value ? styles.tierSel : ''} ${value === 'ELITE' ? styles.tierFeatured : ''}`}
              onClick={() => update({ tier: value })}
            >
              {value === 'ELITE' && <div className={styles.tierBadge}>Recommended</div>}
              <div className={styles.tierName}>{label}</div>
              <div className={styles.tierPrice}>{price}</div>
              <div className={styles.tierDesc}>{desc}</div>
            </button>
          ))}
        </div>
      </div>

      <div className={styles.tcWrap}>
        <label className={styles.tcLabel}>
          <input
            type="checkbox"
            checked={data.tcAccepted}
            onChange={e => update({ tcAccepted: e.target.checked })}
          />
          <span>
            I agree to the{' '}
            <a href="/terms" target="_blank" rel="noopener">Terms &amp; Conditions</a>
            {' '}and{' '}
            <a href="/privacy" target="_blank" rel="noopener">Privacy Policy</a>
          </span>
        </label>
      </div>

      <div className={sharedStyles.nav}>
        <button className="btn-step back" onClick={onBack} type="button">← Back</button>
        <button className="btn-step next" onClick={onNext} type="button" disabled={!validate()}>
          Review Profile →
        </button>
      </div>
    </div>
  );
}
