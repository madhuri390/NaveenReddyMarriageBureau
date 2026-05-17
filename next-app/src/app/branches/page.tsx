'use client';
import { useState } from 'react';
import { bookAppointment } from '@/lib/firestore';
import { useStore } from '@/store/useStore';
import { SiteFooter } from '@/components/layout/SiteFooter';
import styles from './branches.module.css';

const SVG_HYD = (
  <svg viewBox="0 0 220 130" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMax meet">
    <defs><linearGradient id="sky1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FDF3E0" /><stop offset="100%" stopColor="#FAF0E6" /></linearGradient></defs>
    <rect width="220" height="130" fill="url(#sky1)" />
    <ellipse cx="110" cy="122" rx="95" ry="10" fill="rgba(184,137,42,0.12)" />
    <ellipse cx="110" cy="119" rx="80" ry="5" fill="rgba(184,137,42,0.08)" />
    <ellipse cx="110" cy="112" rx="22" ry="8" fill="#7B1F2E" opacity="0.85" />
    <rect x="95" y="94" width="30" height="20" rx="3" fill="#7B1F2E" opacity="0.85" />
    <ellipse cx="110" cy="94" rx="20" ry="5" fill="#9B2F40" opacity="0.7" />
    <ellipse cx="110" cy="90" rx="18" ry="6" fill="#7B1F2E" />
    <path d="M96,89 Q102,55 118,89 Z" fill="#7B1F2E" />
    <path d="M117,75 Q126,78 122,86" stroke="#7B1F2E" strokeWidth="5" fill="none" strokeLinecap="round" />
    <path d="M103,75 Q94,78 98,86" stroke="#7B1F2E" strokeWidth="5" fill="none" strokeLinecap="round" />
    <ellipse cx="110" cy="84" rx="11" ry="4" fill="#7B1F2E" />
    <circle cx="110" cy="56" r="13" fill="#7B1F2E" />
    <ellipse cx="110" cy="44" rx="6" ry="9" fill="#7B1F2E" />
    <ellipse cx="97" cy="57" rx="3" ry="5" fill="#7B1F2E" />
    <ellipse cx="123" cy="57" rx="3" ry="5" fill="#7B1F2E" />
    <circle cx="110" cy="56" r="18" fill="none" stroke="rgba(184,137,42,0.35)" strokeWidth="1.5" strokeDasharray="3 3" />
    <circle cx="40" cy="22" r="1.2" fill="rgba(184,137,42,0.5)" />
    <circle cx="178" cy="18" r="1" fill="rgba(184,137,42,0.4)" />
  </svg>
);

const SVG_KTP = (
  <svg viewBox="0 0 220 130" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMax meet">
    <defs><linearGradient id="sky2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FDF8EC" /><stop offset="100%" stopColor="#FAF0E6" /></linearGradient></defs>
    <rect width="220" height="130" fill="url(#sky2)" />
    <rect x="0" y="118" width="220" height="12" fill="rgba(184,137,42,0.1)" />
    <rect x="88" y="68" width="44" height="52" fill="#7B1F2E" opacity="0.85" />
    <path d="M96,118 L96,85 Q110,72 124,85 L124,118 Z" fill="url(#sky2)" />
    <rect x="85" y="66" width="50" height="5" fill="#9B2F40" opacity="0.7" />
    <rect x="60" y="80" width="14" height="40" fill="#7B1F2E" opacity="0.8" rx="2" /><ellipse cx="67" cy="80" rx="7" ry="4" fill="#9B2F40" opacity="0.9" /><ellipse cx="67" cy="76" rx="5" ry="5" fill="#7B1F2E" opacity="0.9" /><path d="M64,72 L67,62 L70,72Z" fill="#B8892A" />
    <rect x="78" y="84" width="12" height="36" fill="#7B1F2E" opacity="0.8" rx="2" /><ellipse cx="84" cy="84" rx="6" ry="3.5" fill="#9B2F40" opacity="0.9" /><ellipse cx="84" cy="80.5" rx="4.5" ry="4.5" fill="#7B1F2E" opacity="0.9" /><path d="M81.5,77 L84,68 L86.5,77Z" fill="#B8892A" />
    <rect x="130" y="84" width="12" height="36" fill="#7B1F2E" opacity="0.8" rx="2" /><ellipse cx="136" cy="84" rx="6" ry="3.5" fill="#9B2F40" opacity="0.9" /><ellipse cx="136" cy="80.5" rx="4.5" ry="4.5" fill="#7B1F2E" opacity="0.9" /><path d="M133.5,77 L136,68 L138.5,77Z" fill="#B8892A" />
    <rect x="146" y="80" width="14" height="40" fill="#7B1F2E" opacity="0.8" rx="2" /><ellipse cx="153" cy="80" rx="7" ry="4" fill="#9B2F40" opacity="0.9" /><ellipse cx="153" cy="76" rx="5" ry="5" fill="#7B1F2E" opacity="0.9" /><path d="M150,72 L153,62 L156,72Z" fill="#B8892A" />
    <circle cx="110" cy="52" r="8" fill="none" stroke="rgba(184,137,42,0.5)" strokeWidth="1.5" />
    <circle cx="110" cy="52" r="2" fill="rgba(184,137,42,0.5)" />
  </svg>
);

const SVG_WGL = (
  <svg viewBox="0 0 220 130" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMax meet">
    <defs><linearGradient id="sky3" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FFF5F5" /><stop offset="100%" stopColor="#FAEAE6" /></linearGradient></defs>
    <rect width="220" height="130" fill="url(#sky3)" />
    <rect x="0" y="116" width="220" height="14" fill="rgba(184,137,42,0.1)" />
    <rect x="32" y="70" width="22" height="48" rx="2" fill="#7B1F2E" opacity="0.85" />
    <path d="M32,85 Q43,58 54,85" fill="none" stroke="#7B1F2E" strokeWidth="8" strokeLinecap="round" opacity="0.85" />
    <ellipse cx="43" cy="70" rx="13" ry="5" fill="#9B2F40" opacity="0.8" />
    <path d="M40,66 L43,54 L46,66Z" fill="#B8892A" /><circle cx="43" cy="53" r="3" fill="#D4AF37" />
    <rect x="88" y="60" width="22" height="58" rx="2" fill="#7B1F2E" opacity="0.9" />
    <path d="M88,80 Q99,44 110,80" fill="none" stroke="#7B1F2E" strokeWidth="10" strokeLinecap="round" opacity="0.9" />
    <ellipse cx="99" cy="60" rx="14" ry="5.5" fill="#9B2F40" opacity="0.85" />
    <path d="M96,55 L99,40 L102,55Z" fill="#B8892A" /><circle cx="99" cy="39" r="4" fill="#D4AF37" />
    <ellipse cx="99" cy="35" rx="6" ry="3" fill="rgba(184,137,42,0.5)" />
    <rect x="110" y="60" width="22" height="58" rx="2" fill="#7B1F2E" opacity="0.9" />
    <path d="M110,80 Q121,44 132,80" fill="none" stroke="#7B1F2E" strokeWidth="10" strokeLinecap="round" opacity="0.9" />
    <ellipse cx="121" cy="60" rx="14" ry="5.5" fill="#9B2F40" opacity="0.85" />
    <path d="M118,55 L121,40 L124,55Z" fill="#B8892A" /><circle cx="121" cy="39" r="4" fill="#D4AF37" />
    <rect x="166" y="70" width="22" height="48" rx="2" fill="#7B1F2E" opacity="0.85" />
    <path d="M166,85 Q177,58 188,85" fill="none" stroke="#7B1F2E" strokeWidth="8" strokeLinecap="round" opacity="0.85" />
    <ellipse cx="177" cy="70" rx="13" ry="5" fill="#9B2F40" opacity="0.8" />
    <path d="M174,66 L177,54 L180,66Z" fill="#B8892A" /><circle cx="177" cy="53" r="3" fill="#D4AF37" />
    <rect x="32" y="96" width="156" height="4" rx="2" fill="rgba(123,31,46,0.3)" />
    <rect x="32" y="104" width="156" height="2" rx="1" fill="rgba(184,137,42,0.3)" />
  </svg>
);

const SVG_KRM = (
  <svg viewBox="0 0 220 130" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMax meet">
    <defs><linearGradient id="sky4" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FEF9EC" /><stop offset="100%" stopColor="#FAF0E0" /></linearGradient></defs>
    <rect width="220" height="130" fill="url(#sky4)" />
    <ellipse cx="110" cy="125" rx="105" ry="10" fill="rgba(184,137,42,0.1)" />
    <path d="M0,118 Q55,112 110,116 Q165,120 220,118 L220,130 L0,130Z" fill="rgba(184,137,42,0.12)" />
    <path d="M30,118 Q50,95 70,88 Q85,82 95,68 Q105,56 110,52 Q115,56 125,68 Q135,82 150,88 Q170,95 190,118Z" fill="rgba(184,137,42,0.15)" />
    <path d="M85,72 L85,58 L90,58 L90,62 L96,62 L96,58 L102,58 L102,62 L108,62 L108,58 L112,58 L112,62 L118,62 L118,58 L124,58 L124,62 L130,62 L130,58 L135,58 L135,72Z" fill="#7B1F2E" opacity="0.88" />
    <rect x="82" y="72" width="56" height="8" rx="1" fill="#7B1F2E" opacity="0.85" />
    <rect x="78" y="54" width="14" height="26" rx="2" fill="#9B2F40" opacity="0.85" />
    <rect x="76" y="52" width="18" height="5" rx="1" fill="#7B1F2E" opacity="0.9" />
    <rect x="78" y="47" width="4" height="6" fill="#7B1F2E" opacity="0.9" />
    <rect x="84" y="47" width="4" height="6" fill="#7B1F2E" opacity="0.9" />
    <rect x="90" y="47" width="4" height="6" fill="#7B1F2E" opacity="0.9" />
    <rect x="128" y="54" width="14" height="26" rx="2" fill="#9B2F40" opacity="0.85" />
    <rect x="126" y="52" width="18" height="5" rx="1" fill="#7B1F2E" opacity="0.9" />
    <rect x="128" y="47" width="4" height="6" fill="#7B1F2E" opacity="0.9" />
    <rect x="134" y="47" width="4" height="6" fill="#7B1F2E" opacity="0.9" />
    <rect x="140" y="47" width="4" height="6" fill="#7B1F2E" opacity="0.9" />
    <rect x="100" y="64" width="20" height="16" rx="1" fill="url(#sky4)" />
    <line x1="110" y1="47" x2="110" y2="28" stroke="#B8892A" strokeWidth="1.5" />
    <path d="M110,28 L122,33 L110,38Z" fill="#D4AF37" />
    <path d="M60,118 Q68,110 76,100 Q82,92 86,82" stroke="rgba(184,137,42,0.3)" strokeWidth="2" fill="none" strokeDasharray="3 3" />
  </svg>
);

const BRANCHES = [
  {
    key: 'hyd', icon: '🏛', svg: SVG_HYD, city: 'Somajiguda', type: 'Hyderabad — Head Office', state: 'Hyderabad, Telangana',
    address: 'G-6 Amruthaville, Opp. Yashoda Hospital, Somajiguda, Hyderabad — 500 082',
    landmark: 'Opposite Yashoda Hospital, Somajiguda',
    phone: '+91 72079 99985', mobile: '+91 98482 21166', email: 'naveenreddy0033@yahoo.com',
    hours: 'Mon–Sun: 10:00 AM – 6:30 PM (Tuesday: Weekly Off)',
    manager: 'Mr. Naveen Reddy Ravula',
    maps: 'https://maps.app.goo.gl/GBsdFySAJ2pNANFw9',
    note: 'Head Office. All membership tiers available. Please call before visiting.',
  },
  {
    key: 'ktp', icon: '🏙', svg: SVG_KTP, city: 'Kothapet', type: 'Dilsukhnagar, Hyderabad', state: 'Dilsukhnagar, Hyderabad',
    address: 'Flat No. 501, PVT Market, Kothapet, Dilsukhnagar, Hyderabad',
    landmark: 'PVT Market, Kothapet',
    phone: '+91 88855 59579', mobile: '+91 98482 21166', email: 'naveenreddy0033@yahoo.com',
    hours: 'Mon–Sun: 10:00 AM – 6:30 PM (Tuesday: Weekly Off)',
    manager: 'Mr. Naveen Reddy Ravula',
    maps: 'https://maps.app.goo.gl/6C4dPXwkttzKMNBz6',
    note: 'All profiles from all branches accessible here. Please call before visiting.',
  },
  {
    key: 'wgl', icon: '🌿', svg: SVG_WGL, city: 'Warangal', type: 'Hanamkonda, Telangana', state: 'Hanamkonda, Telangana',
    address: 'Beside Petrol Pump, Subedari Main Road, Hanamkonda, Warangal',
    landmark: 'Beside Petrol Pump, Subedari Main Road',
    phone: '+91 95055 51788', mobile: '+91 98482 21166', email: 'naveenreddy0033@yahoo.com',
    hours: 'Mon–Sun: 10:00 AM – 6:30 PM (Tuesday: Weekly Off)',
    manager: 'Mr. Naveen Reddy Ravula',
    maps: 'https://maps.app.goo.gl/bj8mt4JVapUFrNM59',
    note: 'All profiles from all branches accessible here. Please call before visiting.',
  },
  {
    key: 'krm', icon: '🏺', svg: SVG_KRM, city: 'Karimnagar', type: 'Telangana', state: 'Telangana',
    address: 'Near Kaman Chowrastha, Bus Stand Road, Karimnagar',
    landmark: 'Near Kaman Chowrastha, Bus Stand Road',
    phone: '+91 78933 33726', mobile: '+91 98482 21166', email: 'naveenreddy0033@yahoo.com',
    hours: 'Mon–Sun: 10:00 AM – 6:30 PM (Tuesday: Weekly Off)',
    manager: 'Mr. Naveen Reddy Ravula',
    maps: 'https://maps.app.goo.gl/WbRFfUuturMsxWxJ8',
    note: 'All profiles from all branches accessible here. Please call before visiting.',
  },
];

const TIME_SLOTS = [
  '10:00 AM – 11:00 AM',
  '11:00 AM – 12:00 PM',
  '12:00 PM – 1:00 PM',
  '2:00 PM – 3:00 PM',
  '3:00 PM – 4:00 PM',
  '4:00 PM – 5:00 PM',
];

const PURPOSES = [
  'New Registration',
  'Profile Review',
  'Membership Upgrade',
  'Profile Edit / Update',
  'Other',
];

function getTodayStr() {
  return new Date().toISOString().split('T')[0];
}

function isTuesday(dateStr: string) {
  return new Date(dateStr).getDay() === 2;
}

export default function BranchesPage() {
  const { showToast } = useStore();
  const [selected, setSelected] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: '', phone: '', branch: '', date: '',
    time: TIME_SLOTS[0], purpose: PURPOSES[0], message: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const selectedBranch = BRANCHES.find(b => b.key === selected);

  async function handleBook(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.phone || !form.branch || !form.date) { showToast('Please fill all required fields'); return; }
    if (isTuesday(form.date)) { showToast('We are closed on Tuesdays. Please choose another day.'); return; }
    setSubmitting(true);
    try {
      await bookAppointment(form);
      showToast('Appointment booked! We will confirm shortly.');
      setForm({ name: '', phone: '', branch: '', date: '', time: TIME_SLOTS[0], purpose: PURPOSES[0], message: '' });
    } catch {
      showToast('Could not book appointment. Please call us directly.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className={styles.page}>
      <div className="signup-hero">
        <div className="sh-text">
          <h1 className="sh-title">Our Branches</h1>
          <div className="sh-bc">Home | Our Branches</div>
        </div>
      </div>

      <div className={styles.content}>
        <div className="sec-hd">
          <div className="sec-tag">Serving You Throughout Telangana</div>
          <h2 className="sec-title">Our Branch Offices</h2>
          <div className="sec-sub" style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic', maxWidth: '660px', marginLeft: 'auto', marginRight: 'auto', lineHeight: 1.9 }}>
            All profiles registered at <em>any branch</em> are accessible through every branch — you can visit{' '}
            <strong style={{ color: 'var(--crimson)' }}>any office</strong> regardless of where your profile was registered.
            <br />
            <strong style={{ color: 'var(--crimson)' }}>Please call the branch before visiting.</strong>
          </div>
        </div>

        <div className={styles.branchGrid}>
          {BRANCHES.map(b => (
            <div
              key={b.key}
              className={`${styles.branchCard} ${selected === b.key ? styles.selected : ''}`}
              onClick={() => setSelected(selected === b.key ? null : b.key)}
            >
              <div className={styles.landmark}>{b.svg}</div>
              <div className={styles.branchCity}>{b.city}</div>
              <div className={styles.branchState}>{b.type}</div>
              <div className={styles.branchSub}>Tap to view details →</div>
            </div>
          ))}
        </div>

        {selectedBranch && (
          <div className={styles.branchDetail}>
            <div className={styles.detailHeader}>
              <div className={styles.detailIcon}>{selectedBranch.icon}</div>
              <div>
                <div className={styles.detailCity}>{selectedBranch.city}</div>
                <div className={styles.detailType}>{selectedBranch.type}</div>
              </div>
            </div>
            <div className={styles.detailGrid}>
              {[
                ['📍 Address', selectedBranch.address],
                ['🗺 Landmark', selectedBranch.landmark],
                ['📞 Phone', selectedBranch.phone],
                ['📱 Mobile', selectedBranch.mobile],
                ['📧 Email', selectedBranch.email],
                ['🕐 Hours', selectedBranch.hours],
                ['👤 Manager', selectedBranch.manager],
              ].map(([l, v]) => (
                <div key={l} className={styles.detailRow}>
                  <div className={styles.detailLbl}>{l}</div>
                  <div className={styles.detailVal}>{v}</div>
                </div>
              ))}
            </div>
            {selectedBranch.note && <div className={styles.detailNote}>{selectedBranch.note}</div>}
            <a href={selectedBranch.maps} target="_blank" rel="noopener noreferrer" className={`btn-prim ${styles.mapsBtn}`}>
              Open in Google Maps →
            </a>
          </div>
        )}

        <div className={styles.apptWrap}>
          <div className="sec-hd" style={{ paddingBottom: '1rem' }}>
            <div className="sec-tag">Visit Us</div>
            <h2 className="sec-title">Book an Appointment</h2>
            <div className="sec-sub">Call ahead or book a slot below — we&apos;ll confirm within 24 hours</div>
          </div>
          <form className={styles.apptForm} onSubmit={handleBook}>
            <div className="g2">
              <div className="ff">
                <label>Your Name *</label>
                <input type="text" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} placeholder="Full name" />
              </div>
              <div className="ff">
                <label>Mobile Number *</label>
                <input type="tel" value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} placeholder="+91 98765 43210" />
              </div>
              <div className="ff">
                <label>Branch *</label>
                <select value={form.branch} onChange={e => setForm(p => ({ ...p, branch: e.target.value }))}>
                  <option value="">Select branch…</option>
                  {BRANCHES.map(b => <option key={b.key} value={b.city}>{b.city} ({b.type})</option>)}
                </select>
              </div>
              <div className="ff">
                <label>Preferred Date * <small style={{ fontWeight: 'normal', color: 'var(--muted)', fontStyle: 'italic', textTransform: 'none', letterSpacing: 0 }}>(Closed on Tuesdays)</small></label>
                <input
                  type="date"
                  value={form.date}
                  min={getTodayStr()}
                  onChange={e => {
                    if (isTuesday(e.target.value)) { showToast('We are closed on Tuesdays. Please choose another day.'); return; }
                    setForm(p => ({ ...p, date: e.target.value }));
                  }}
                />
              </div>
              <div className="ff">
                <label>Preferred Time</label>
                <select value={form.time} onChange={e => setForm(p => ({ ...p, time: e.target.value }))}>
                  {TIME_SLOTS.map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div className="ff">
                <label>Purpose</label>
                <select value={form.purpose} onChange={e => setForm(p => ({ ...p, purpose: e.target.value }))}>
                  {PURPOSES.map(p => <option key={p}>{p}</option>)}
                </select>
              </div>
              <div className="ff" style={{ gridColumn: '1 / -1' }}>
                <label>Message (Optional)</label>
                <textarea rows={3} value={form.message} onChange={e => setForm(p => ({ ...p, message: e.target.value }))} placeholder="Any specific queries or information…" style={{ resize: 'vertical', fontFamily: 'var(--font-eb), serif', fontSize: '1rem', padding: '0.75rem', border: '1.5px solid rgba(184,137,42,0.25)', borderRadius: '10px', width: '100%', background: '#fffdf7', color: 'var(--text)', lineHeight: '1.6' }} />
              </div>
            </div>
            <button className="btn-prim" type="submit" disabled={submitting} style={{ marginTop: '0.8rem' }}>
              {submitting ? 'Booking…' : 'Request Appointment →'}
            </button>
            <p style={{ fontFamily: 'var(--font-eb), serif', fontSize: '0.82rem', color: 'var(--muted)', textAlign: 'center', marginTop: '0.8rem', fontStyle: 'italic' }}>
              We will call you to confirm the slot. Please arrive 10 minutes early.
            </p>
          </form>
        </div>
      </div>

      <SiteFooter />
    </div>
  );
}
