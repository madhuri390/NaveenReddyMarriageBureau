'use client';
import { FormData } from './SignupForm';
import styles from './PreStep.module.css';

interface PreStepProps {
  data: FormData;
  update: (patch: Partial<FormData>) => void;
  onNext: () => void;
}

const PROFILE_OPTIONS = [
  { label: 'Myself', gender: '', icon: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/>
    </svg>
  )},
  { label: 'My Son', gender: 'Male', icon: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M16 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="10" cy="7" r="4"/>
      <line x1="18" y1="8" x2="23" y2="3"/><polyline points="21 3 23 3 23 5"/>
    </svg>
  )},
  { label: 'My Daughter', gender: 'Female', icon: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M16 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="10" cy="7" r="4"/>
      <circle cx="19" cy="5" r="2"/><line x1="19" y1="7" x2="19" y2="11"/><line x1="17" y1="9" x2="21" y2="9"/>
    </svg>
  )},
  { label: 'My Brother', gender: 'Male', icon: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/>
      <path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/>
    </svg>
  )},
  { label: 'My Sister', gender: 'Female', icon: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/>
      <path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/>
    </svg>
  )},
  { label: 'My Relative', gender: '', icon: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="9" cy="7" r="4"/><path d="M3 21v-2a4 4 0 014-4h4a4 4 0 014 4v2"/>
      <circle cx="18" cy="8" r="3"/><path d="M21 21v-1.5a3 3 0 00-2-2.83"/>
    </svg>
  )},
];

const MS_OPTIONS = [
  { value: 'Never Married', icon: '💍', label: 'Never Married' },
  { value: 'Divorced', icon: '📄', label: 'Divorced' },
  { value: 'Widowed', icon: '🕊️', label: 'Widowed' },
  { value: 'Awaiting Divorce', icon: '⚖️', label: 'Awaiting Divorce' },
];

export function PreStep({ data, update, onNext }: PreStepProps) {
  function selectProfile(label: string, gender: string) {
    update({ profileFor: label, gender: gender || data.gender });
  }

  function canProceed() {
    return data.profileFor && data.gender && data.maritalStatus;
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.icon}>
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--crimson)" strokeWidth="1.5">
          <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/>
          <path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/>
        </svg>
      </div>
      <h2 className={styles.title}>Create a Profile For</h2>
      <p className={styles.sub}>Tell us who you are registering today</p>

      <div className={styles.grid}>
        {PROFILE_OPTIONS.map(({ label, gender, icon }) => (
          <button
            key={label}
            className={`${styles.card} ${data.profileFor === label ? styles.selected : ''}`}
            onClick={() => selectProfile(label, gender)}
            type="button"
          >
            <div className={styles.cardIcon}>{icon}</div>
            <div className={styles.cardLbl}>{label}</div>
          </button>
        ))}
      </div>

      {data.profileFor && !['My Son', 'My Daughter', 'My Brother', 'My Sister'].includes(data.profileFor) && (
        <div className={styles.genderRow}>
          <div className={styles.fieldLabel}>Gender *</div>
          <div className={styles.genderBtns}>
            <button
              type="button"
              className={`${styles.genderBtn} ${data.gender === 'Male' ? styles.genderSel : ''}`}
              onClick={() => update({ gender: 'Male' })}
            >
              ♂ Male
            </button>
            <button
              type="button"
              className={`${styles.genderBtn} ${data.gender === 'Female' ? styles.genderSel : ''}`}
              onClick={() => update({ gender: 'Female' })}
            >
              ♀ Female
            </button>
          </div>
        </div>
      )}

      {data.profileFor && (
        <>
          <div className={styles.sectionTitle}>Marital Status *</div>
          <div className={styles.msCards}>
            {MS_OPTIONS.map(({ value, icon, label }) => (
              <button
                key={value}
                type="button"
                className={`${styles.msCard} ${data.maritalStatus === value ? styles.msSelected : ''}`}
                onClick={() => update({ maritalStatus: value })}
              >
                <div className={styles.msIcon}>{icon}</div>
                <div className={styles.msLbl}>{label}</div>
              </button>
            ))}
          </div>
        </>
      )}

      <div className={styles.exclusiveNote}>
        Exclusively for Reddy Community · Hindu Religion
      </div>

      {canProceed() && (
        <button className="btn-prim" style={{ marginTop: '1.5rem', width: '100%' }} onClick={onNext} type="button">
          Continue →
        </button>
      )}
    </div>
  );
}
