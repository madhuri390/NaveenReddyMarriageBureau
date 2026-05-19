'use client';
import { FormData, Patch } from './types';
import { SelectF } from './fields';
import { CustomSelect } from './CustomSelect';
import { GOTRAS, FATHER_GOTRAS, NAKSHATRAS, RASHIS } from './options';

export function Step3Community({ data, update }: { data: FormData; update: (p: Patch) => void }) {
  return (
    <div className="form-sec">
      <div className="form-sec-title"><span>🕉</span> Religion &amp; Community</div>
      <div className="g1">
        <div className="info-pill-row">
          <span className="info-pill">Hindu</span>
          <span className="info-pill">Reddy</span>
        </div>
        <div style={{ fontFamily: "'EB Garamond',serif", fontSize: '0.82rem', color: 'var(--muted)', fontStyle: 'italic', marginBottom: '1.2rem' }}>
          This bureau is exclusively for Reddy community members of Hindu religion.
        </div>
      </div>
      <div className="g2">
        <div className="ff">
          <label>Sub-Caste / Gotra *</label>
          <CustomSelect
            value={data.gotra}
            options={GOTRAS}
            placeholder="Type or search gotra…"
            header="Sub-Caste / Gotra"
            allowCustom
            onChange={(v) => update({ gotra: v })}
          />
        </div>
        <div className="ff">
          <label>Father&apos;s Gotra</label>
          <CustomSelect
            value={data.fatherGotra}
            options={FATHER_GOTRAS}
            placeholder="Type gotra…"
            header="Father's Gotra"
            allowCustom
            onChange={(v) => update({ fatherGotra: v })}
          />
        </div>
        <SelectF data={data} update={update} k="nakshatra" label="Nakshatra *" opts={NAKSHATRAS} />
        <SelectF data={data} update={update} k="rashi" label="Rashi (Moon Sign) *" opts={RASHIS} />
      </div>
    </div>
  );
}
