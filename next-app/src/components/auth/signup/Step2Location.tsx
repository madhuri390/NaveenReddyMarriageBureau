'use client';
import { FormData, Patch } from './types';
import { TextF } from './fields';
import { COUNTRIES, getStateList, CITY_EX, RESIDENCE } from './options';

export function Step2Location({ data, update }: { data: FormData; update: (p: Patch) => void }) {
  const states = getStateList(data.country);
  const cityPh = 'e.g. ' + (CITY_EX[data.country] || 'Your city');

  function onCountry(c: string) {
    update({ country: c, state: c === 'India' ? 'Telangana' : '', city: '' });
  }

  return (
    <div className="form-sec">
      <div className="form-sec-title"><span>🌍</span> Location Details</div>
      <div className="g2">
        <div className="ff" style={{ gridColumn: '1 / -1' }}>
          <label>Country *</label>
          <select value={data.country} onChange={(e) => onCountry(e.target.value)}>
            <option value="">Select Country</option>
            {COUNTRIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        {states.length > 0 && (
          <div className="ff">
            <label>State / Province</label>
            <select value={data.state} onChange={(e) => update({ state: e.target.value, city: '' })}>
              <option value="">Select State</option>
              {states.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
        )}
        <TextF data={data} update={update} k="city" label="City *" ph={cityPh} />
        <TextF data={data} update={update} k="native" label="Native Place / District *" ph="e.g. Nalgonda, Warangal" />
        <div className="ff">
          <label>Residential Status</label>
          <select value={data.residence} onChange={(e) => update({ residence: e.target.value })}>
            {RESIDENCE.map((r) => <option key={r}>{r}</option>)}
          </select>
        </div>
      </div>
    </div>
  );
}
