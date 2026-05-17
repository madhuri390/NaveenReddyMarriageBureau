'use client';
import { FormData } from './SignupForm';
import styles from './StepShared.module.css';

interface Props {
  data: FormData;
  update: (p: Partial<FormData>) => void;
  onNext: () => void;
  onBack: () => void;
}

const EDUCATIONS = [
  '10th / SSC','Intermediate / 12th','Diploma','B.Tech / B.E.','B.Sc / B.Com / B.A.',
  'MBBS','LLB','CA / CMA / CS','M.Tech / M.E.','M.Sc / M.Com / M.A.','M.B.A.',
  'MD / MS','MS (USA/UK)','LLM','Ph.D.','Other',
];

const PROFESSIONS = [
  'Government / PSU','Private Sector','Business / Self-Employed','Defence',
  'Civil Services','IT / Software','Teaching / Professor','Agriculture',
  'Not Working','Other',
];

const INCOMES = [
  'Below ₹3 LPA','₹3–5 LPA','₹5–8 LPA','₹8–12 LPA','₹12–20 LPA',
  '₹20–35 LPA','₹35–50 LPA','₹50 LPA+','Not Disclosed',
];

export function Step3Education({ data, update, onNext, onBack }: Props) {
  function validate() {
    return data.education && data.profession;
  }

  return (
    <div>
      <div className="form-sec">
        <div className="form-sec-title"><span>🎓</span> Education &amp; Career</div>
        <div className="g2">
          <div className="ff">
            <label>Highest Qualification *</label>
            <select value={data.education} onChange={e => update({ education: e.target.value })}>
              <option value="">Select</option>
              {EDUCATIONS.map(e => <option key={e}>{e}</option>)}
            </select>
          </div>
          <div className="ff">
            <label>Employed In *</label>
            <select value={data.profession} onChange={e => update({ profession: e.target.value })}>
              <option value="">Select</option>
              {PROFESSIONS.map(p => <option key={p}>{p}</option>)}
            </select>
          </div>
          <div className="ff">
            <label>Annual Income</label>
            <select value={data.income} onChange={e => update({ income: e.target.value })}>
              <option value="">Select</option>
              {INCOMES.map(i => <option key={i}>{i}</option>)}
            </select>
          </div>
          <div className="ff">
            <label>Company / Organisation</label>
            <input type="text" value={data.company} placeholder="e.g. TCS, HCL"
              onChange={e => update({ company: e.target.value })} />
          </div>
        </div>
      </div>

      <div className="form-sec">
        <div className="form-sec-title"><span>💑</span> Partner Preferences</div>
        <div className="g2">
          <div className="ff">
            <label>Preferred Age Range</label>
            <input type="text" value={data.partnerPrefAge} placeholder="e.g. 22–28"
              onChange={e => update({ partnerPrefAge: e.target.value })} />
          </div>
          <div className="ff">
            <label>Preferred Height</label>
            <input type="text" value={data.partnerPrefHeight} placeholder="e.g. 5&apos;4&quot;–5&apos;8&quot;"
              onChange={e => update({ partnerPrefHeight: e.target.value })} />
          </div>
          <div className="ff">
            <label>Preferred Education</label>
            <input type="text" value={data.partnerPrefEducation} placeholder="e.g. B.Tech, MBA"
              onChange={e => update({ partnerPrefEducation: e.target.value })} />
          </div>
          <div className="ff">
            <label>Preferred City</label>
            <input type="text" value={data.partnerPrefCity} placeholder="e.g. Hyderabad, Bangalore"
              onChange={e => update({ partnerPrefCity: e.target.value })} />
          </div>
        </div>
      </div>

      <div className={styles.nav}>
        <button className="btn-step back" onClick={onBack} type="button">← Back</button>
        <button className="btn-step next" onClick={onNext} type="button" disabled={!validate()}>
          Next: Family →
        </button>
      </div>
    </div>
  );
}
