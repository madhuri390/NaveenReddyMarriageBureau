'use client';
import { FormData } from './SignupForm';
import styles from './Step5Review.module.css';
import sharedStyles from './StepShared.module.css';

interface Props {
  data: FormData;
  update: (p: Partial<FormData>) => void;
  onSubmit: () => void;
  onBack: () => void;
  submitting: boolean;
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className={styles.item}>
      <div className={styles.lbl}>{label}</div>
      <div className={`${styles.val} ${!value ? styles.empty : ''}`}>{value || '—'}</div>
    </div>
  );
}

export function Step5Review({ data, onSubmit, onBack, submitting }: Props) {
  return (
    <div>
      <div className={styles.heading}>
        <div className={styles.headTitle}>Review Your Profile</div>
        <div className={styles.headSub}>Please verify all details before submitting</div>
      </div>

      <div className="form-sec">
        <div className="form-sec-title"><span>📋</span> Basic &amp; Personal</div>
        <div className={styles.grid}>
          <Row label="Profile For" value={data.profileFor} />
          <Row label="Gender" value={data.gender} />
          <Row label="Marital Status" value={data.maritalStatus} />
          <Row label="First Name" value={data.firstName} />
          <Row label="Last Name" value={data.lastName} />
          <Row label="Date of Birth" value={data.dob} />
          <Row label="Gotra" value={data.gotra} />
          <Row label="Manglik" value={data.manglik} />
          <Row label="Phone" value={data.phone} />
          <Row label="Email" value={data.email} />
        </div>
      </div>

      <div className="form-sec">
        <div className="form-sec-title"><span>🌍</span> Location</div>
        <div className={styles.grid}>
          <Row label="City" value={data.city} />
          <Row label="State" value={data.state} />
          <Row label="Country" value={data.country} />
        </div>
      </div>

      <div className="form-sec">
        <div className="form-sec-title"><span>🎓</span> Education &amp; Career</div>
        <div className={styles.grid}>
          <Row label="Education" value={data.education} />
          <Row label="Profession" value={data.profession} />
          <Row label="Income" value={data.income} />
          <Row label="Company" value={data.company} />
        </div>
      </div>

      <div className="form-sec">
        <div className="form-sec-title"><span>👨‍👩‍👧</span> Family &amp; Lifestyle</div>
        <div className={styles.grid}>
          <Row label="Father's Name" value={data.fatherName} />
          <Row label="Mother's Name" value={data.motherName} />
          <Row label="Siblings" value={data.siblings} />
          <Row label="Property" value={data.property} />
          <Row label="Diet" value={data.diet} />
          <Row label="Smoking" value={data.smoke} />
          <Row label="Drinking" value={data.drink} />
          <Row label="Membership" value={data.tier} />
        </div>
        {data.bio && (
          <div className={styles.bioWrap}>
            <div className={styles.bioLbl}>About</div>
            <div className={styles.bioVal}>{data.bio}</div>
          </div>
        )}
      </div>

      {(data.partnerPrefAge || data.partnerPrefCity || data.partnerPrefEducation || data.partnerPrefHeight) && (
        <div className="form-sec">
          <div className="form-sec-title"><span>💑</span> Partner Preferences</div>
          <div className={styles.grid}>
            <Row label="Age Range" value={data.partnerPrefAge} />
            <Row label="Height" value={data.partnerPrefHeight} />
            <Row label="Education" value={data.partnerPrefEducation} />
            <Row label="City" value={data.partnerPrefCity} />
          </div>
        </div>
      )}

      <div className={sharedStyles.nav}>
        <button className="btn-step back" onClick={onBack} type="button" disabled={submitting}>
          ← Back
        </button>
        <button
          className="btn-prim"
          style={{ minWidth: '160px' }}
          onClick={onSubmit}
          type="button"
          disabled={submitting}
        >
          {submitting ? 'Creating Profile…' : 'Submit Profile →'}
        </button>
      </div>
    </div>
  );
}
