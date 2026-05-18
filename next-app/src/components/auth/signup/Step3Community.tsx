'use client';
import { FormData, Patch } from './types';
import { TextF, SelectF } from './fields';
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
        <TextF data={data} update={update} k="gotra" label="Sub-Caste / Gotra *" ph="Type or search gotra…" list="gotraList" listItems={GOTRAS} />
        <TextF data={data} update={update} k="fatherGotra" label="Father's Gotra" ph="Type gotra…" list="fGotraList" listItems={FATHER_GOTRAS} />
        <SelectF data={data} update={update} k="nakshatra" label="Nakshatra *" opts={NAKSHATRAS} />
        <SelectF data={data} update={update} k="rashi" label="Rashi (Moon Sign) *" opts={RASHIS} />
      </div>
    </div>
  );
}
