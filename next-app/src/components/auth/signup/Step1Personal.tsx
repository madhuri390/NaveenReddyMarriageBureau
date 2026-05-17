'use client';
import { DateWheelPicker } from '../DateWheelPicker';
import { FormData } from './SignupForm';
import styles from './StepShared.module.css';

interface Props {
  data: FormData;
  update: (p: Partial<FormData>) => void;
  onNext: () => void;
  onBack: () => void;
}

const GOTRAS = ['Motati','Gudati','Pakanati','Gone','Chittepu','Bhumanchi','Pedakanti','Velama','Gajula','Konukanula','Cherukunutla','Chegolla','Other'];

export function Step1Personal({ data, update, onNext, onBack }: Props) {
  const now = new Date();
  const maxYear = now.getFullYear() - (data.gender === 'Female' ? 18 : 21);

  function validate() {
    return data.firstName && data.lastName && data.dob && data.gotra && data.phone && data.email && data.password;
  }

  return (
    <div>
      <div className="form-sec">
        <div className="form-sec-title"><span>📋</span> Basic Information</div>
        <div className="g2">
          <div className="ff">
            <label>First Name *</label>
            <input type="text" value={data.firstName} placeholder="First name"
              onChange={e => update({ firstName: e.target.value })} />
          </div>
          <div className="ff">
            <label>Last Name *</label>
            <input type="text" value={data.lastName} placeholder="Last name"
              onChange={e => update({ lastName: e.target.value })} />
          </div>
        </div>
      </div>

      <div className="form-sec">
        <div className="form-sec-title"><span>📅</span> Date of Birth</div>
        <div className="ff">
          <label>Date of Birth *</label>
          <DateWheelPicker
            value={data.dob}
            onChange={dob => update({ dob })}
            maxYear={maxYear}
            minYear={1955}
          />
          <small style={{ color: 'var(--muted)', fontStyle: 'italic', fontSize: '0.8rem', marginTop: '0.4rem', display: 'block' }}>
            Min age: 21 for Male, 18 for Female
          </small>
        </div>
      </div>

      <div className="form-sec">
        <div className="form-sec-title"><span>🕉</span> Community</div>
        <div className="g2">
          <div className="ff">
            <label>Religion</label>
            <input type="text" value="Hindu" readOnly style={{ background: 'rgba(184,137,42,0.05)', color: 'var(--muted)' }} />
          </div>
          <div className="ff">
            <label>Caste</label>
            <input type="text" value="Reddy" readOnly style={{ background: 'rgba(184,137,42,0.05)', color: 'var(--muted)' }} />
          </div>
          <div className="ff">
            <label>Gotra *</label>
            <input list="gotraList" value={data.gotra} placeholder="Type or select gotra"
              onChange={e => update({ gotra: e.target.value })} />
            <datalist id="gotraList">
              {GOTRAS.map(g => <option key={g} value={g} />)}
            </datalist>
          </div>
          <div className="ff">
            <label>Manglik</label>
            <select value={data.manglik} onChange={e => update({ manglik: e.target.value })}>
              <option>No</option>
              <option>Yes</option>
              <option>Partial</option>
              <option>Don&apos;t Know</option>
            </select>
          </div>
        </div>
      </div>

      <div className="form-sec">
        <div className="form-sec-title"><span>🔐</span> Account Details</div>
        <div className="g2">
          <div className="ff">
            <label>Phone Number *</label>
            <input type="tel" value={data.phone} placeholder="+91 98765 43210"
              onChange={e => update({ phone: e.target.value })} />
          </div>
          <div className="ff">
            <label>Email Address *</label>
            <input type="email" value={data.email} placeholder="your@email.com"
              onChange={e => update({ email: e.target.value })} />
          </div>
          <div className="ff" style={{ gridColumn: '1 / -1' }}>
            <label>Password *</label>
            <input type="password" value={data.password} placeholder="Min 6 characters"
              onChange={e => update({ password: e.target.value })} />
          </div>
        </div>
      </div>

      <div className={styles.nav}>
        <button className="btn-step back" onClick={onBack} type="button">← Back</button>
        <button className="btn-step next" onClick={onNext} type="button" disabled={!validate()}>
          Next: Location →
        </button>
      </div>
    </div>
  );
}
