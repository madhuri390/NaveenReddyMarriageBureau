'use client';
import { FormData, Patch } from './types';
import { TextF } from './fields';
import { CustomSelect } from './CustomSelect';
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
          <CustomSelect
            value={data.country}
            options={COUNTRIES}
            placeholder="Select Country"
            header="Select Country"
            onChange={onCountry}
          />
        </div>
        {states.length > 0 && (
          <div className="ff">
            <label>State / Province</label>
            <CustomSelect
              value={data.state}
              options={states}
              placeholder="Select State"
              header="Select State"
              onChange={(v) => update({ state: v, city: '' })}
            />
          </div>
        )}
        <TextF data={data} update={update} k="city" label="City *" ph={cityPh} />
        <TextF data={data} update={update} k="native" label="Native Place / District *" ph="e.g. Nalgonda, Warangal" />
        <div className="ff">
          <label>Residential Status</label>
          <CustomSelect
            value={data.residence}
            options={RESIDENCE}
            placeholder="Select"
            header="Residential Status"
            onChange={(v) => update({ residence: v })}
          />
        </div>
      </div>
    </div>
  );
}
