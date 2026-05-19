'use client';
import { FormData, Patch } from './types';
import { DateWheelPicker } from '../DateWheelPicker';
import { SelectF, TextF } from './fields';
import { CustomSelect } from './CustomSelect';
import {
  MS_CARDS, HEIGHTS, MOTHER_TONGUES, COMPLEXIONS, BODY_TYPES, BLOOD_GROUPS,
  TOB_HOURS, TOB_MINS,
} from './options';

export function Step1About({ data, update }: { data: FormData; update: (p: Patch) => void }) {
  const now = new Date();
  const maxYear = now.getFullYear() - (data.gender === 'Female' ? 18 : 21);

  return (
    <>
      <div className="form-sec">
        <div className="form-sec-title"><span>💍</span> Marital Status</div>
        <div className="ms-cards">
          {MS_CARDS.map(({ value, icon }) => (
            <div
              key={value}
              className={`ms-card${data.maritalStatus === value ? ' sel' : ''}`}
              onClick={() => update({ maritalStatus: value })}
            >
              <div className="ms-card-icon">{icon}</div>
              <div className="ms-card-lbl">{value}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="form-sec">
        <div className="form-sec-title"><span>📋</span> Basic Details</div>
        <div className="g2">
          <div className="ff">
            <label>Date of Birth *</label>
            <DateWheelPicker value={data.dob} onChange={(dob) => update({ dob })} maxYear={maxYear} minYear={1955} />
            <small style={{ color: 'var(--muted)', fontStyle: 'italic', fontSize: '0.8rem' }}>Min age: 21 for Male, 18 for Female</small>
          </div>
          <SelectF data={data} update={update} k="height" label="Height *" opts={HEIGHTS} />
          <SelectF data={data} update={update} k="motherTongue" label="Mother Tongue *" opts={MOTHER_TONGUES} />
          <SelectF data={data} update={update} k="complexion" label="Complexion" opts={COMPLEXIONS} />
          <SelectF data={data} update={update} k="bodyType" label="Body Type" opts={BODY_TYPES} />
          <SelectF data={data} update={update} k="bloodGroup" label="Blood Group" opts={BLOOD_GROUPS} />
          <SelectF data={data} update={update} k="differentlyAbled" label="Differently Abled" opts={['No', 'Yes']} placeholderOpt={null} />
        </div>
      </div>

      <div className="form-sec">
        <div className="form-sec-title">
          <span>🔭</span> Astrology
          <small style={{ fontFamily: "'EB Garamond',serif", fontSize: '0.82rem', fontWeight: 'normal', color: 'rgba(255,248,236,0.8)', fontStyle: 'italic' }}>(for Kundali matching)</small>
        </div>
        <div className="g2">
          <div className="ff">
            <label>Time of Birth <span style={{ fontSize: '0.72rem', fontFamily: "'EB Garamond',serif", fontStyle: 'italic', fontWeight: 'normal', color: 'var(--muted)' }}>(optional)</span></label>
            <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'center' }}>
              <div style={{ flex: 1 }}>
                <CustomSelect value={data.tobH} options={TOB_HOURS} placeholder="HH" header="Hour" searchable={false} onChange={(v) => update({ tobH: v })} />
              </div>
              <span style={{ fontSize: '1.3rem', color: 'var(--muted)', fontWeight: 700, lineHeight: 1 }}>:</span>
              <div style={{ flex: 1 }}>
                <CustomSelect value={data.tobM} options={TOB_MINS} placeholder="MM" header="Minute" searchable={false} onChange={(v) => update({ tobM: v })} />
              </div>
              <div style={{ flex: 1 }}>
                <CustomSelect value={data.tobAp} options={['AM', 'PM']} placeholder="AM/PM" header="AM / PM" searchable={false} onChange={(v) => update({ tobAp: v })} />
              </div>
            </div>
          </div>
          <TextF data={data} update={update} k="pob" label="Place of Birth" ph="e.g. Hyderabad" />
        </div>
      </div>
    </>
  );
}
