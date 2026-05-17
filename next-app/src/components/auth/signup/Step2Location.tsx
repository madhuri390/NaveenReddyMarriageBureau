'use client';
import { FormData } from './SignupForm';
import styles from './StepShared.module.css';

interface Props {
  data: FormData;
  update: (p: Partial<FormData>) => void;
  onNext: () => void;
  onBack: () => void;
}

const INDIA_STATES = [
  'Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh','Goa','Gujarat',
  'Haryana','Himachal Pradesh','Jharkhand','Karnataka','Kerala','Madhya Pradesh',
  'Maharashtra','Manipur','Meghalaya','Mizoram','Nagaland','Odisha','Punjab',
  'Rajasthan','Sikkim','Tamil Nadu','Telangana','Tripura','Uttar Pradesh',
  'Uttarakhand','West Bengal','Delhi','Jammu & Kashmir','Ladakh',
  'Andaman & Nicobar Islands','Chandigarh','Dadra & Nagar Haveli',
  'Daman & Diu','Lakshadweep','Puducherry',
];

const COUNTRIES = [
  'India','United States','United Kingdom','Australia','Canada','Germany',
  'Singapore','UAE','Saudi Arabia','Qatar','Kuwait','Bahrain','New Zealand',
  'Netherlands','France','Sweden','Switzerland','Japan','Malaysia','Other',
];

export function Step2Location({ data, update, onNext, onBack }: Props) {
  function validate() {
    return data.city && data.state && data.country;
  }

  return (
    <div>
      <div className="form-sec">
        <div className="form-sec-title"><span>🌍</span> Location Details</div>
        <div className="g2">
          <div className="ff" style={{ gridColumn: '1 / -1' }}>
            <label>Country *</label>
            <select value={data.country} onChange={e => update({ country: e.target.value })}>
              <option value="">Select Country</option>
              {COUNTRIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>

          {data.country === 'India' ? (
            <div className="ff">
              <label>State *</label>
              <select value={data.state} onChange={e => update({ state: e.target.value })}>
                <option value="">Select State</option>
                {INDIA_STATES.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
          ) : (
            <div className="ff">
              <label>State / Province *</label>
              <input type="text" value={data.state} placeholder="State or Province"
                onChange={e => update({ state: e.target.value })} />
            </div>
          )}

          <div className="ff">
            <label>City *</label>
            <input type="text" value={data.city} placeholder="e.g. Hyderabad"
              onChange={e => update({ city: e.target.value })} />
          </div>
        </div>
      </div>

      <div className={styles.nav}>
        <button className="btn-step back" onClick={onBack} type="button">← Back</button>
        <button className="btn-step next" onClick={onNext} type="button" disabled={!validate()}>
          Next: Career →
        </button>
      </div>
    </div>
  );
}
