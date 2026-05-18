'use client';
import { ReactNode } from 'react';
import { FormData } from './types';
import { formatIncomeDisplay, TIER_NAMES } from './options';

export function Step9Review({
  data, onSubmit, onBack, submitting,
}: {
  data: FormData;
  onSubmit: () => void;
  onBack: () => void;
  submitting: boolean;
}) {
  const tob = data.tobH && data.tobM && data.tobAp ? `${data.tobH}:${data.tobM} ${data.tobAp}` : '';
  const workLoc = [data.workCountry, data.workState, data.workCity].filter(Boolean).join(', ');

  const sections: { title: string; rows: [string, string][] }[] = [
    { title: 'Basic Information', rows: [
      ['Profile For', `${data.profileFor ? data.profileFor + ' · ' : ''}${data.gender}`],
      ['Full Name', data.name], ['Date of Birth', data.dob], ['Time of Birth', tob],
      ['Place of Birth', data.pob], ['Mother Tongue', data.motherTongue],
      ['Marital Status', data.maritalStatus], ['Sub-Caste / Gotra', data.gotra],
      ['Nakshatra', data.nakshatra], ['Rashi', data.rashi],
    ] },
    { title: 'Contact & Location', rows: [
      ['Mobile', data.mobile], ['Email', data.email], ['City', data.city],
      ['State', data.state], ['Country', data.country], ['Residential Status', data.residence],
      ['Username', data.username],
    ] },
    { title: 'Physical Attributes', rows: [
      ['Height', data.height], ['Complexion', data.complexion], ['Body Type', data.bodyType],
      ['Blood Group', data.bloodGroup], ['Differently Abled', data.differentlyAbled],
    ] },
    { title: 'Education & Career', rows: [
      ['Highest Qualification', data.education], ['School', data.school],
      ['Intermediate College', data.inter], ['Degree College', data.engCollege],
      ['PG / Higher Education', data.pgCollege], ['Employed In', data.employedIn],
      ['Occupation', data.occupation], ['Company', data.company],
      ['Work Location', workLoc], ['Annual Income', data.income ? formatIncomeDisplay(data.income) : ''],
      ['Visa Status', data.visa],
    ] },
    { title: 'Lifestyle & About', rows: [
      ['Diet', data.diet], ['Smoking', data.smoke], ['Drinking', data.drink], ['About Me', data.about],
    ] },
    { title: 'Family Background', rows: [
      ['Native Place', data.native], ['Family Type', data.familyType],
      ['Family Values', data.familyValues], ['Family Status', data.familyStatus],
    ] },
    { title: 'Parents', rows: [
      ["Father's Name", data.fatherName], ["Father's Status", data.fatherStatus],
      ["Father's Occupation", data.fatherOcc], ["Father's Gotra", data.fatherGotra],
      ["Mother's Name", data.motherName], ["Mother's Status", data.motherStatus],
      ["Mother's Occupation", data.motherOcc],
      ['Guardian Mobile 1', data.parentMob1], ['Guardian Mobile 2', data.parentMob2],
    ] },
    { title: 'Siblings & Property', rows: [
      ['Brothers', data.brothers || '0'], ['Brothers Married', data.brothersMarried || '0'],
      ['Sisters', data.sisters || '0'], ['Sisters Married', data.sistersMarried || '0'],
      ['Property Value', data.propertyValue],
    ] },
    { title: 'Partner Preferences', rows: [
      ['Preferred Age', data.ppAgeFrom && data.ppAgeTo ? `${data.ppAgeFrom} – ${data.ppAgeTo} years` : ''],
      ['Min Height', data.ppHeight || 'Any'], ['Expected Education', data.ppEdu || 'Any'],
      ['Expected Profession', data.ppOcc], ['Expected Income', data.ppInc || 'Any'],
      ['Preferred Location', data.ppLoc], ['NRI Acceptable', data.ppNri],
      ['Other Expectations', data.ppNote],
    ] },
  ];

  const rv = (v: string): ReactNode =>
    v && v.trim() ? v : <span className="rev-val empty">— not filled —</span>;

  return (
    <>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: '1.5rem', fontWeight: 300, fontStyle: 'italic', color: 'var(--crimson)', marginBottom: '0.3rem' }}>Review Your Details</div>
        <div style={{ fontFamily: "'EB Garamond',serif", fontSize: '0.9rem', color: 'var(--muted)' }}>Please review everything carefully before submitting. Click any step in the bar above to go back and edit.</div>
      </div>

      <div>
        {sections.map((sec) => (
          <div className="rev-section" key={sec.title}>
            <div className="rev-sec-title">{sec.title}</div>
            <div className="rev-grid">
              {sec.rows.map(([l, v]) => (
                <div className="rev-item" key={l}>
                  <div className="rev-lbl">{l}</div>
                  <div className="rev-val">{rv(v)}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div style={{ background: 'rgba(253,246,216,0.5)', border: '1px solid rgba(184,137,42,0.2)', borderRadius: 10, padding: '1rem 1.2rem', marginBottom: '1.4rem' }}>
        <div style={{ fontFamily: "'Cinzel',serif", fontSize: '0.6rem', fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--crimson)', marginBottom: '0.4rem' }}>Selected Membership</div>
        <div style={{ fontFamily: "'Cinzel',serif", fontSize: '0.85rem', color: 'var(--crimson)', fontWeight: 700 }}>
          {TIER_NAMES[data.tier] || data.tier || '—'}
        </div>
      </div>

      <button className="btn-prim" onClick={onSubmit} disabled={submitting} aria-busy={submitting}>
        {submitting ? 'Registering…' : 'Confirm & Complete Registration'}
      </button>
      <div className="step-nav" style={{ marginTop: '0.8rem' }}>
        <button className="btn-step back" onClick={onBack}>← Back to Plan</button>
      </div>
    </>
  );
}
